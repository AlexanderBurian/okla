import { afterEach, describe, expect, it } from "vitest";
import { buildApp } from "./app.js";
import { loadConfig } from "./config.js";
import { buildLinkTable, resolveLinks } from "./links.js";
import { lookupOrder } from "./orderStatus.js";
import type { ChatEngine } from "./types.js";

const apps: Awaited<ReturnType<typeof buildApp>>[] = [];
const engine: ChatEngine = { async *stream() { yield "Odpověď."; } };
afterEach(async () => { await Promise.all(apps.splice(0).map((app) => app.close())); });

describe("security hardening", () => {
  /* behind the service's three proxies the header reads "<whatever the client sent>, <the client's real address>,
     <proxy>, <proxy>": the client's own entries before the real address never count */
  it("a forged X-Forwarded-For does not get round the rate limit", async () => {
    const app = await buildApp({ config: loadConfig({ MOCK_MODE: "true", RATE_LIMIT_MAX: "2", KNOWLEDGE_FILE: "./data/knowledge.json" }), engine });
    apps.push(app);
    const codes: number[] = [];
    for (let i = 0; i < 5; i++) {
      const res = await app.inject({ method: "POST", url: "/api/chat", headers: { "x-forwarded-for": `10.0.0.${i}, 203.0.113.5, 10.1.1.1, 10.1.1.2` }, payload: { message: "Ahoj" } });
      codes.push(res.statusCode);
    }
    expect(codes.filter((c) => c === 429).length).toBeGreaterThanOrEqual(3);
  });

  it("different real visitors behind the proxies keep their own limits", async () => {
    const app = await buildApp({ config: loadConfig({ MOCK_MODE: "true", RATE_LIMIT_MAX: "2", KNOWLEDGE_FILE: "./data/knowledge.json" }), engine });
    apps.push(app);
    const codes: number[] = [];
    for (let i = 0; i < 5; i++) {
      const res = await app.inject({ method: "POST", url: "/api/chat", headers: { "x-forwarded-for": `203.0.113.${i + 10}, 10.1.1.1, 10.1.1.2` }, payload: { message: "Ahoj" } });
      codes.push(res.statusCode);
    }
    expect(codes.every((c) => c === 200)).toBe(true);
  });

  it("refuses odd order numbers and post codes before asking Shoptet", async () => {
    const app = await buildApp({ config: loadConfig({ MOCK_MODE: "true", SHOPTET_API_TOKEN: "t", KNOWLEDGE_FILE: "./data/knowledge.json" }), engine });
    apps.push(app);
    for (const payload of [{ identifier: "..", zip: "11000" }, { identifier: "250042", zip: "x" }, { identifier: "250042", zip: "12" }]) {
      const res = await app.inject({ method: "POST", url: "/api/order-status", payload });
      expect(res.statusCode).toBe(400);
    }
  });

  it("never calls the API for a '.' identifier and never matches an order without a post code", async () => {
    const config = loadConfig({ MOCK_MODE: "true", SHOPTET_API_TOKEN: "t" });
    let called = 0;
    const fakeFetch = (async () => { called++; return { ok: true, json: async () => ({ data: { order: { code: "250042", deliveryAddress: { zip: "x" } } } }) }; }) as unknown as typeof fetch;
    expect((await lookupOrder({ identifier: ".", zip: "11000" }, config, fakeFetch)).ok).toBe(false);
    expect(called).toBe(0);
    expect((await lookupOrder({ identifier: "250042", zip: "11000" }, config, fakeFetch)).ok).toBe(false);
  });

  it("returns only an https tracking address", async () => {
    const config = loadConfig({ MOCK_MODE: "true", SHOPTET_API_TOKEN: "t" });
    const fakeFetch = (async () => ({ ok: true, json: async () => ({ data: { order: { code: "250042", deliveryAddress: { zip: "11000" }, trackingUrl: "javascript:alert(1)" } } }) })) as unknown as typeof fetch;
    const res = await lookupOrder({ identifier: "250042", zip: "110 00" }, config, fakeFetch);
    expect(res.ok).toBe(true);
    expect(res.trackingUrl).toBe("");
  });

  it("drops links outside the shop even with spaces or long targets", () => {
    const table = buildLinkTable([], []);
    expect(resolveLinks("[a](https://evil.example/x y)", table)).toBe("a");
    expect(resolveLinks(`[a](https://evil.example/${"x".repeat(400)})`, table)).toBe("a");
    expect(resolveLinks("[a](mailto:x@evil.com )", table)).toBe("a");
    expect(resolveLinks("[podpora](mailto:podpora@okla.cz)", table)).toBe("[podpora](mailto:podpora@okla.cz)");
  });

  it("health shows no provider error texts and every answer carries nosniff", async () => {
    const app = await buildApp({ config: loadConfig({ MOCK_MODE: "true", KNOWLEDGE_FILE: "./data/knowledge.json" }), engine });
    apps.push(app);
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    for (const e of res.json().providerErrors) expect(e.message).toBeUndefined();
  });
});
