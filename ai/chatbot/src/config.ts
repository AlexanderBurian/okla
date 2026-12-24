import path from "node:path";

function integer(value: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
}

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === "") return fallback;
  return ["1", "true", "yes", "on"].includes(value.toLowerCase());
}

export interface AppConfig {
  host: string;
  port: number;
  publicBaseUrl: string;
  allowedOrigins: string[];
  mockMode: boolean;
  groqApiKey?: string;
  groqModel: string;
  /* tried in order when the main model is over its per-minute limit (each Groq model has its own limit) */
  groqFallbackModels: string[];
  maxMessageLength: number;
  maxHistoryMessages: number;
  chatTimeoutMs: number;
  rateLimitMax: number;
  rateLimitWindow: string;
  knowledgeFile: string;
  shoptetCsvFile: string;
  shopBaseUrl?: string;
  shoptetFeedUrl?: string;
  shoptetFeedRefreshMinutes: number;
  shopCrawl: boolean;
  shopCrawlMinutes: number;
  shoptetApiBase: string;
  shoptetApiToken?: string;
  /* the shop's permanent link to its own orders export (columns code, billZip, deliveryZip, optionally statusName): the
     post code is checked against it when there is no API token. A secret: it lives only in the service's environment */
  shoptetOrdersExportUrl?: string;
  /* how many proxies stand in front of the service; only their X-Forwarded-For entries are trusted, so a client
     cannot pick its own address for the rate limits. Measured on okla-chatpot.onrender.com (/health forwardedEntries):
     3 - Cloudflare and two of Render's own layers */
  trustProxyHops: number;
  /* the whole service's ceiling of chat questions that reach the language model, per minute (a cap on spend that no
     per-visitor limit can get round) */
  llmRequestsPerMinute: number;
  /* the whole service's ceiling of order look-ups in the Shoptet API, per hour */
  orderLookupsPerHour: number;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const mockMode = bool(env.MOCK_MODE, !env.GROQ_API_KEY);
  if (!mockMode && !env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY je povinný, pokud MOCK_MODE není true.");
  }

  return {
    host: env.HOST || "127.0.0.1",
    port: integer(env.PORT, 8787, 1, 65535),
    publicBaseUrl: (env.PUBLIC_BASE_URL || "http://localhost:8787").replace(/\/$/, ""),
    allowedOrigins: (env.ALLOWED_ORIGINS || "http://localhost:8787,http://127.0.0.1:8787")
      .split(",")
      .map((origin) => origin.trim().replace(/\/$/, ""))
      .filter(Boolean),
    mockMode,
    groqApiKey: env.GROQ_API_KEY || undefined,
    groqModel: env.GROQ_MODEL || "openai/gpt-oss-120b",
    groqFallbackModels: (env.GROQ_FALLBACK_MODELS ?? "qwen/qwen3.8-27b,openai/gpt-oss-20b,moonshotai/kimi-k2-instruct-0905,moonshotai/kimi-k2-instruct,qwen/qwen3-32b,meta-llama/llama-4-scout-17b-16e-instruct,meta-llama/llama-4-maverick-17b-128e-instruct,llama-3.3-70b-versatile").split(",").map((m) => m.trim()).filter(Boolean),
    maxMessageLength: integer(env.MAX_MESSAGE_LENGTH, 1200, 100, 4000),
    maxHistoryMessages: integer(env.MAX_HISTORY_MESSAGES, 12, 0, 30),
    chatTimeoutMs: integer(env.CHAT_TIMEOUT_MS, 30_000, 5_000, 120_000),
    rateLimitMax: integer(env.RATE_LIMIT_MAX, 20, 1, 500),
    rateLimitWindow: env.RATE_LIMIT_WINDOW || "1 minute",
    knowledgeFile: path.resolve(process.cwd(), env.KNOWLEDGE_FILE || "./data/knowledge.json"),
    shoptetCsvFile: path.resolve(process.cwd(), env.SHOPTET_CSV_FILE || "./data/shoptet-products.csv"),
    shopBaseUrl: env.SHOP_BASE_URL || "https://www.okla.cz",
    shoptetFeedUrl: env.SHOPTET_FEED_URL || undefined,
    /* the live catalogue read from the shop's own pages (sitemap + product microdata); off in tests */
    shopCrawl: bool(env.SHOP_CRAWL, !env.VITEST),
    shopCrawlMinutes: integer(env.SHOP_CRAWL_MINUTES, 360, 15, 7 * 24 * 60),
    shoptetFeedRefreshMinutes: integer(env.SHOPTET_FEED_REFRESH_MINUTES, 60, 5, 1440),
    shoptetApiBase: (env.SHOPTET_API_BASE || "https://api.myshoptet.com").replace(/\/$/, ""),
    shoptetApiToken: env.SHOPTET_API_TOKEN || undefined,
    shoptetOrdersExportUrl: env.SHOPTET_ORDERS_EXPORT_URL || undefined,
    trustProxyHops: integer(env.TRUST_PROXY_HOPS, 3, 0, 6),
    llmRequestsPerMinute: integer(env.LLM_REQUESTS_PER_MINUTE, 60, 1, 2000),
    orderLookupsPerHour: integer(env.ORDER_LOOKUPS_PER_HOUR, 120, 1, 5000)
  };
}
