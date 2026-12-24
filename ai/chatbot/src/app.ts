import { readFile } from "node:fs/promises";
import path from "node:path";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import Fastify, { type FastifyError, type FastifyInstance } from "fastify";
import type { AppConfig } from "./config.js";
import { availableModels, GroqEngine, MockEngine, providerErrors } from "./engine.js";
import { normalize } from "./knowledge.js";
import { KnowledgeStore } from "./knowledge.js";
import { lookupOrder, ORDER_ID, validZip } from "./orderStatus.js";
import type { ChatEngine } from "./types.js";
import { isPersonalOrderRequest, validateChatBody, ValidationError } from "./validation.js";
import { buildLinkTable, linkStream } from "./links.js";
import { declineNaturally, declineStats, guardStream, TopicGate } from "./topicGate.js";

interface BuildOptions {
  config: AppConfig;
  engine?: ChatEngine;
  knowledge?: KnowledgeStore;
}

/* answers to the first question of a conversation (the widget's suggested questions come again and again), kept
   for 20 minutes: they come back at once and leave the provider's per-minute limit for new questions */
const ANSWER_TTL = 20 * 60_000;
const answerCache = new Map<string, { text: string; at: number }>();
function cacheKey(message: string, page: string | undefined, lang: string | undefined): string {
  return `${lang ?? ""}|${page ?? ""}|${normalize(message)}`;
}
function cachedAnswer(key: string): string | undefined {
  const hit = answerCache.get(key);
  if (!hit) return undefined;
  if (Date.now() - hit.at > ANSWER_TTL) { answerCache.delete(key); return undefined; }
  return hit.text;
}
function rememberAnswer(key: string, text: string): void {
  answerCache.set(key, { text, at: Date.now() });
  while (answerCache.size > 300) answerCache.delete(answerCache.keys().next().value as string);
}

/* a fixed-window counter for the whole service (not per visitor): the ceiling of language-model questions and of
   Shoptet look-ups, so no number of visitors or spoofed addresses can run up the bill or the API quota */
function windowCounter(limit: number, windowMs: number) {
  let start = Date.now();
  let used = 0;
  return {
    take(): boolean {
      const now = Date.now();
      if (now - start >= windowMs) { start = now; used = 0; }
      if (used >= limit) return false;
      used++;
      return true;
    }
  };
}

/* order look-ups: after 5 wrong post codes for one order number, that number answers "not found" for a day (guessing a
   post code takes thousands of tries; the customer who knows theirs gets it right at once) */
const LOOKUP_FAILS = 5;
const LOOKUP_LOCK_MS = 24 * 60 * 60_000;
const lookupFails = new Map<string, { fails: number; until: number }>();
function lookupLocked(id: string): boolean {
  const hit = lookupFails.get(id);
  if (!hit) return false;
  if (hit.until && Date.now() > hit.until) { lookupFails.delete(id); return false; }
  return hit.fails >= LOOKUP_FAILS;
}
function lookupFailed(id: string): void {
  const hit = lookupFails.get(id) ?? { fails: 0, until: 0 };
  hit.fails++;
  if (hit.fails >= LOOKUP_FAILS) hit.until = Date.now() + LOOKUP_LOCK_MS;
  lookupFails.set(id, hit);
  while (lookupFails.size > 5000) lookupFails.delete(lookupFails.keys().next().value as string);
}
/* every order answer takes about the same time, found or not (no "this order exists" from the timing) */
async function padTo(startedAt: number, ms: number): Promise<void> {
  const wait = ms - (Date.now() - startedAt) + Math.floor(Math.random() * 120);
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
}

function sse(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

function safeRetryAfter(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const headers = (error as { headers?: Headers | Record<string, string> }).headers;
  if (headers instanceof Headers) return headers.get("retry-after") ?? undefined;
  if (headers && typeof headers === "object") return headers["retry-after"];
  return undefined;
}

function errorStatus(error: unknown): number | undefined {
  return error && typeof error === "object" && "status" in error ? Number((error as { status: unknown }).status) : undefined;
}

export async function buildApp(options: BuildOptions): Promise<FastifyInstance> {
  const { config } = options;
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || "info",
      redact: ["req.headers.authorization", "req.headers.cookie", "res.headers.set-cookie"]
    },
    bodyLimit: 32 * 1024,
    /* only the proxies in front of the service are trusted (Render: one), so the address the rate limits count is the
       visitor's own and cannot be chosen with a forged X-Forwarded-For */
    trustProxy: (_address: string, hop: number) => hop < config.trustProxyHops
  });

  /* plain hardening for every answer; the demo page also gets a strict content policy */
  app.addHook("onSend", async (request, reply, payload) => {
    reply.header("x-content-type-options", "nosniff");
    reply.header("referrer-policy", "strict-origin-when-cross-origin");
    if (request.url === "/" || request.url.startsWith("/?")) {
      reply.header("content-security-policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none'");
      reply.header("x-frame-options", "DENY");
    }
    return payload;
  });

  await app.register(cors, {
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["content-type"],
    maxAge: 600,
    origin(origin, callback) {
      if (!origin || config.allowedOrigins.includes(origin.replace(/\/$/, ""))) return callback(null, true);
      return callback(null, false);
    }
  });
  await app.register(rateLimit, { global: false, max: config.rateLimitMax, timeWindow: config.rateLimitWindow });

  const knowledge = options.knowledge ?? new KnowledgeStore(
    config.knowledgeFile,
    config.shoptetFeedUrl,
    config.shoptetCsvFile,
    config.shopBaseUrl,
    config.shopCrawl,
    config.shopCrawlMinutes
  );
  if (!options.knowledge) await knowledge.initialize(config.shoptetFeedRefreshMinutes);
  const engine = options.engine ?? (config.mockMode
    ? new MockEngine()
    : new GroqEngine(config.groqApiKey as string, config.groqModel, config.groqFallbackModels));

  /* the hard topic block (topicGate.ts): with the language model's classifier when the shop runs on Groq */
  const gate = new TopicGate(config.mockMode ? undefined : config.groqApiKey);
  const gateStats = { allowed: 0, blocked: 0, byReason: {} as Record<string, number> };

  app.addHook("onClose", async () => knowledge.close());

  app.get("/health", async (request) => ({
    /* how many addresses the proxies wrote in X-Forwarded-For for this request (no addresses shown): with one forged
       entry sent along it tells how many proxies stand in front, for TRUST_PROXY_HOPS */
    forwardedEntries: String(request.headers["x-forwarded-for"] ?? "").split(",").filter((x) => x.trim()).length,
    version: (process.env.RENDER_GIT_COMMIT || "").slice(0, 7) || undefined,
    ok: true,
    mode: config.mockMode ? "mock" : "groq",
    knowledge: knowledge.counts(),
    models: availableModels,
    topicGate: gateStats,
    declines: declineStats,
    cachedAnswers: answerCache.size,
    /* the provider's own error texts stay in the log (they carry account details) */
    providerErrors: providerErrors.map(({ model, status, at }) => ({ model, status, at }))
  }));

  const llmBudget = windowCounter(config.llmRequestsPerMinute, 60_000);
  const lookupBudget = windowCounter(config.orderLookupsPerHour, 60 * 60_000);

  /* the storefront's product index (okla_live_catalog.js): every product with its listing picture, price, stock and
     cart ids, from the service's regular crawl - one small JSON instead of every category page read by each visitor */
  app.get("/api/catalog", async (_request, reply) => {
    const index = knowledge.index();
    if (!index.items.length) return reply.code(503).header("cache-control", "no-store").send({ error: "not ready" });
    return reply.header("cache-control", "public, max-age=600").send({ t: index.t, items: index.items });
  });

  app.get("/widget.js", async (_request, reply) => {
    const widgetPath = path.resolve(process.cwd(), "public/widget.js");
    const source = await readFile(widgetPath, "utf8");
    return reply
      .header("content-type", "text/javascript; charset=utf-8")
      .header("cache-control", "public, max-age=300")
      .send(source);
  });

  app.get("/assets/okla-robot-launcher.png", async (_request, reply) => {
    const assetPath = path.resolve(process.cwd(), "public/assets/okla-robot-launcher.png");
    const asset = await readFile(assetPath);
    return reply
      .header("content-type", "image/png")
      .header("cache-control", "public, max-age=86400, immutable")
      .send(asset);
  });

app.get("/assets/okla-mobile-assistant-glyph-v1.png", async (_request, reply) => {
  const assetPath = path.resolve(process.cwd(), "public/assets/okla-mobile-assistant-glyph-v1.png");
    const asset = await readFile(assetPath);
    return reply
      .header("content-type", "image/png")
      .header("cache-control", "public, max-age=86400, immutable")
      .send(asset);
  });

  app.get("/", async (_request, reply) => {
    const demoPath = path.resolve(process.cwd(), "public/index.html");
    const html = (await readFile(demoPath, "utf8")).replaceAll("__PUBLIC_BASE_URL__", config.publicBaseUrl);
    return reply.header("content-type", "text/html; charset=utf-8").send(html);
  });

  app.post("/api/chat", {
    config: { rateLimit: { max: config.rateLimitMax, timeWindow: config.rateLimitWindow } }
  }, async (request, reply) => {
    let input;
    try {
      input = validateChatBody(request.body, config);
    } catch (error) {
      if (error instanceof ValidationError) return reply.code(400).send({ error: error.message });
      throw error;
    }

    reply.hijack();
    const requestOrigin = typeof request.headers.origin === "string" ? request.headers.origin.replace(/\/$/, "") : undefined;
    const corsHeaders = requestOrigin && config.allowedOrigins.includes(requestOrigin)
      ? { "access-control-allow-origin": request.headers.origin as string, vary: "Origin" }
      : {};
    reply.raw.writeHead(200, {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no",
      ...corsHeaders
    });
    reply.raw.flushHeaders();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(new Error("timeout")), config.chatTimeoutMs);
    reply.raw.on("close", () => {
      if (!reply.raw.writableEnded) controller.abort(new Error("client_closed"));
    });

    const key = input.history.length === 0 && !(engine instanceof MockEngine) ? cacheKey(input.message, input.page, input.lang) : undefined;
    try {
      if (key && cachedAnswer(key)) {
        /* the same first question asked a moment ago (it passed the topic check then): the same answer, streamed in
           pieces like a fresh one, with no call to the language model */
        const text = cachedAnswer(key) as string;
        for (let i = 0; i < text.length; i += 48) reply.raw.write(sse("token", { text: text.slice(i, i + 48) }));
      } else if (isPersonalOrderRequest(input.message)) {
        reply.raw.write(sse("token", { text: "Ke konkrétní objednávce nemám přístup. Kvůli ochraně soukromí sem neposílejte číslo objednávky ani osobní údaje. Napište prosím na [info@okla.cz](mailto:info@okla.cz)." }));
      } else if (!(engine instanceof MockEngine) && !llmBudget.take()) {
        reply.raw.write(sse("error", { code: "rate_limited", message: "AI služba je dočasně vytížená. Zkuste to prosím za chvíli." }));
      } else if (!(await (async () => {
        /* the hard topic block: anything not about Okla, its products or buying is refused with a fixed text */
        const verdict = await gate.check(input.message, input.history, knowledge.products(), controller.signal, knowledge.byUrl(input.page)?.title);
        gateStats.byReason[`${verdict.allowed ? "allow" : "block"}:${verdict.reason}`] = (gateStats.byReason[`${verdict.allowed ? "allow" : "block"}:${verdict.reason}`] ?? 0) + 1;
        if (verdict.allowed) { gateStats.allowed++; return true; }
        gateStats.blocked++;
        reply.raw.write(sse("token", { text: await declineNaturally(input.message, input.lang, verdict.reason, gate, controller.signal) }));
        return false;
      })())) {
        /* refused above */
      } else {
        /* the question alone, and together with the last exchange (so "a ten druhý?" still finds the products) */
        const lastUser = [...input.history].reverse().find((entry) => entry.role === "user")?.content ?? "";
        const pageItem = knowledge.byUrl(input.page);
        const found = knowledge.search(input.message, 6);
        const followUp = lastUser ? knowledge.search(`${lastUser} ${input.message}`, 4) : [];
        const relevant = [...new Map([...(pageItem ? [pageItem] : []), ...found, ...followUp].map((item) => [item.id, item])).values()].slice(0, 6);
        /* the whole range goes to the model (each product with a short key and one line about it, see prompt.ts); the
           keys in the answer become the products' addresses here, and links to pages the shop does not have are dropped */
        const catalog = knowledge.products();
        const links = buildLinkTable(catalog, knowledge.faqs());
        /* the products the question (and the one before) is about get a line about them in the catalogue */
        const focus = [...new Set([...knowledge.search(input.message, 12), ...(lastUser ? knowledge.search(`${lastUser} ${input.message}`, 8) : [])]
          .filter((item) => item.type === "product").map((item) => item.id))].slice(0, 14);
        const stream = engine.stream({
          message: input.message,
          history: input.history,
          lang: input.lang,
          pageItem,
          catalog,
          focus,
          faqs: knowledge.faqs(),
          knowledge: relevant,
          signal: controller.signal
        });
        let answer = "";
        for await (const token of linkStream(guardStream(stream, input.lang), links)) {
          answer += token;
          reply.raw.write(sse("token", { text: token }));
        }
        /* only full model answers of a fresh conversation are kept (not the quick answers from the pages) */
        if (key && !controller.signal.aborted && answer.length > 40 && !answer.includes("AI poradce je teď vytížený")) rememberAnswer(key, answer);
      }
      if (!controller.signal.aborted) reply.raw.write(sse("done", { ok: true }));
    } catch (error) {
      if (controller.signal.aborted) {
        if (!reply.raw.destroyed) reply.raw.write(sse("error", { code: "timeout", message: "Odpověď trvala příliš dlouho. Zkuste to prosím znovu." }));
      } else if (errorStatus(error) === 429) {
        reply.raw.write(sse("error", { code: "rate_limited", message: "AI služba je dočasně vytížená. Zkuste to prosím za chvíli.", retryAfter: safeRetryAfter(error) }));
      } else {
        request.log.error({ providerStatus: errorStatus(error), errorType: error instanceof Error ? error.name : "UnknownError" }, "Chat provider failed");
        reply.raw.write(sse("error", { code: "provider_error", message: "Odpověď se nepodařilo načíst. Zkuste to prosím znovu." }));
      }
    } finally {
      clearTimeout(timeout);
      if (!reply.raw.destroyed) reply.raw.end();
    }
  });

  /* Verified order status for /stav-objednavky/: order number + delivery ZIP.
     The ZIP is checked against the order, so a number alone reveals nothing. */
  app.post("/api/order-status", {
    /* stricter than the chat: a customer looks up an order a few times, guessing needs thousands */
    config: { rateLimit: { max: 5, timeWindow: "15 minutes" } }
  }, async (request, reply) => {
    const startedAt = Date.now();
    const body = (request.body ?? {}) as Record<string, unknown>;
    const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";
    const zip = typeof body.zip === "string" ? body.zip.trim() : "";
    if (!ORDER_ID.test(identifier) || !validZip(zip)) {
      return reply.code(400).send({ ok: false, error: "invalid_input" });
    }
    if (!config.shoptetApiToken && !config.shoptetOrdersExportUrl) return reply.send({ ok: false, configured: false });
    const id = identifier.toUpperCase();
    let result: Awaited<ReturnType<typeof lookupOrder>> = { ok: false, configured: true };
    if (!lookupLocked(id) && lookupBudget.take()) {
      result = await lookupOrder({ identifier, zip }, config);
      if (!result.ok && !result.unavailable) lookupFailed(id);
    }
    await padTo(startedAt, 900);
    return reply.send(result);
  });

  app.setErrorHandler((error: FastifyError, request, reply) => {
    const status = error.statusCode && error.statusCode >= 400 && error.statusCode < 500 ? error.statusCode : 500;
    if (status >= 500) request.log.error({ err: error }, "Request failed");
    const message = status === 429
      ? "Limit požadavků byl překročen. Zkuste to prosím za chvíli."
      : status >= 500 ? "Nastala interní chyba." : "Požadavek nelze zpracovat.";
    return reply.code(status).send({ error: message });
  });

  return app;
}
