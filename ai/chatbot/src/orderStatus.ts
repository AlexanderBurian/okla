import type { AppConfig } from "./config.js";
import { parseDelimitedCsv } from "./knowledge.js";

/* Verified order status for the /stav-objednavky/ page.
   The customer enters their order number and the ZIP from the delivery address;
   we look the order up in the Shoptet Admin API, check the ZIP matches, and
   return only a coarse status + tracking link. We never reveal whether an order
   exists when the ZIP does not match, so the number alone leaks nothing. */

export interface OrderStatusResult {
  ok: boolean;
  configured?: boolean;
  unavailable?: boolean; // the shop could not be asked, so the post code was neither right nor wrong
  number?: string;
  statusLabel?: string;
  step?: number; // 0..4, -1 = cancelled, missing = the status says no step
  cancelled?: boolean;
  dateLabel?: string;
  trackingUrl?: string;
  carrier?: string;
}

const STEP_LABELS = ["Objednáno", "Zpracování", "Expedováno", "V přepravě", "Doručeno"];

interface StatusRule {
  m: RegExp;
  step?: number;
  cancelled?: boolean;
}

/* Whole words, first match wins: "Nevyřízená" is a new order and "Nedoručeno" is not delivered. "Vyřízena" only means
   paid and handled by the shop, so it claims no step (the same rules as public/v91/core/okla_parcel_status.js). */
const STATUS_RULES: StatusRule[] = [
  { m: /\b(storno\w*|zrusen\w*|zamitnut\w*)/, cancelled: true },
  { m: /\b(nevyrizen\w*|nezaplacen\w*|nov[aey]|ceka\w*|prijat[ao]? objednavka|objednavka prijata|objednan\w*)\b/, step: 0 },
  { m: /\b(dorucen[aoy]|vyzvednut[aoy])\b/, step: 4 },
  { m: /\b(pripraven\w* k vyzvednuti|v preprave|na ceste|prepravuje|dorucuje|dorucovan\w*|predan\w* doprav\w*)\b/, step: 3 },
  { m: /\b(expedovan\w*|odeslan[aoy])\b/, step: 2 },
  { m: /\b(vyrizuje|zpracov\w*|potvrzen\w*|bali\w*|kompletuje|pripravuje\w*|zaplacen\w*|platba prijata|prijata platba)\b/, step: 1 }
];

export function normalize(value: string): string {
  return (value || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function stepLabel(index: number): string {
  return STEP_LABELS[index] ?? STEP_LABELS[0] ?? "Objednáno";
}

export function mapStatus(name: string): { step?: number; cancelled: boolean; label: string } {
  const n = normalize(name);
  for (const rule of STATUS_RULES) {
    if (rule.m.test(n)) {
      if (rule.cancelled) return { step: -1, cancelled: true, label: "Zrušeno" };
      const step = rule.step as number;
      return { step, cancelled: false, label: stepLabel(step) };
    }
  }
  return { cancelled: false, label: (name || "").trim() };
}

function zipDigits(value: string): string {
  return (value || "").replace(/\D+/g, "");
}

/* an order number as the shop writes it (letters, digits, dashes) - anything else never reaches the Shoptet API (no
   "." or ".." that would turn the address into another endpoint) */
export const ORDER_ID = /^[A-Za-z0-9-]{4,20}$/;
/* a post code of the countries the shop delivers to: 5 digits (CZ, SK) or 4 (HU), spaces allowed */
export function validZip(value: string): boolean {
  return /^\d{4,5}$/.test(zipDigits(value)) && /^[\d\s-]{4,8}$/.test(value.trim());
}

/* a tracking address shown to the customer: an https address only */
function safeTracking(value: string): string {
  try {
    const u = new URL(value);
    return u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

/* Reads the first present value among several candidate dot-paths, so small
   differences in the Shoptet order payload do not break the lookup. */
function pick(source: unknown, paths: string[]): unknown {
  for (const path of paths) {
    const value = path.split(".").reduce<unknown>(
      (acc, key) => (acc && typeof acc === "object" ? (acc as Record<string, unknown>)[key] : undefined),
      source
    );
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return undefined;
}

/* The shop's own orders export (SHOPTET_ORDERS_EXPORT_URL): only the order number, its post codes and the status name are
   kept, in memory, for a few minutes. */
interface ExportedOrder {
  zips: string[];
  status: string;
}
export function parseOrdersExport(csv: string): Map<string, ExportedOrder> {
  const rows = parseDelimitedCsv(csv);
  const header = rows.shift()?.map((column) => column.trim()) ?? [];
  const at = (name: string) => header.indexOf(name);
  const [code, bill, delivery, status] = [at("code"), at("billZip"), at("deliveryZip"), at("statusName")];
  if (code < 0 || (bill < 0 && delivery < 0)) throw new Error("The orders export has no code / post code columns");
  const orders = new Map<string, ExportedOrder>();
  for (const row of rows) {
    const id = (row[code] ?? "").trim().toUpperCase();
    if (!id) continue;
    const zips = [row[delivery], row[bill]].map((value) => zipDigits(value ?? "")).filter((value) => value.length >= 4);
    orders.set(id, { zips, status: (status < 0 ? "" : row[status] ?? "").trim() });
  }
  return orders;
}

const EXPORT_FRESH_MS = 10 * 60_000;
const EXPORT_RETRY_MS = 60_000;
let exported: { url: string; at: number; orders: Map<string, ExportedOrder> } | undefined;

/* a new order is not in a copy from a while ago: one that is missing is looked for in a newer copy, once a minute */
async function exportedOrder(id: string, config: AppConfig, fetchImpl: typeof fetch): Promise<ExportedOrder | undefined> {
  const url = config.shoptetOrdersExportUrl as string;
  const age = exported?.url === url ? Date.now() - exported.at : Infinity;
  const hit = age < EXPORT_FRESH_MS ? exported?.orders.get(id) : undefined;
  if (hit || age < EXPORT_RETRY_MS) return hit;
  if (new URL(url).protocol !== "https:") throw new Error("The orders export must be https");
  const res = await fetchImpl(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error("The orders export is not available");
  exported = { url, at: Date.now(), orders: parseOrdersExport(await res.text()) };
  return exported.orders.get(id);
}

async function lookupInExport(id: string, zip: string, config: AppConfig, fetchImpl: typeof fetch): Promise<OrderStatusResult> {
  let order: ExportedOrder | undefined;
  try {
    order = await exportedOrder(id.toUpperCase(), config, fetchImpl);
  } catch {
    return { ok: false, configured: true, unavailable: true };
  }
  if (!order || !order.zips.includes(zipDigits(zip))) return { ok: false, configured: true };
  const mapped = mapStatus(order.status);
  return {
    ok: true, configured: true, number: id, cancelled: mapped.cancelled,
    ...(mapped.label ? { statusLabel: mapped.label } : {}),
    ...(mapped.step === undefined ? {} : { step: mapped.step })
  };
}

export async function lookupOrder(
  input: { identifier: string; zip: string },
  config: AppConfig,
  fetchImpl: typeof fetch = fetch
): Promise<OrderStatusResult> {
  if (!config.shoptetApiToken && !config.shoptetOrdersExportUrl) return { ok: false, configured: false };
  const id = input.identifier.trim();
  if (!ORDER_ID.test(id) || !validZip(input.zip)) return { ok: false, configured: true };
  if (!config.shoptetApiToken) return lookupInExport(id, input.zip, config, fetchImpl);

  const code = encodeURIComponent(id);
  let payload: unknown;
  try {
    const res = await fetchImpl(`${config.shoptetApiBase}/api/orders/${code}`, {
      headers: { "Shoptet-Access-Token": config.shoptetApiToken, Accept: "application/json" },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return { ok: false, configured: true, ...(res.status === 404 ? {} : { unavailable: true }) };
    payload = await res.json();
  } catch {
    return { ok: false, configured: true, unavailable: true };
  }

  const order = pick(payload, ["data.order", "data", "order"]) ?? payload;

  const zip = pick(order, [
    "deliveryAddress.zip", "delivery.zip", "shippingAddress.zip", "deliveryZip", "billingAddress.zip"
  ]);
  const orderZip = zip ? zipDigits(String(zip)) : "";
  if (orderZip.length < 4 || orderZip !== zipDigits(input.zip)) {
    // ZIP missing or does not match -> do not reveal whether the order exists.
    return { ok: false, configured: true };
  }

  const statusName = String(pick(order, ["status.name", "statusName", "status"]) ?? "");
  const mapped = mapStatus(statusName);
  const number = String(pick(order, ["code", "orderCode", "number"]) ?? input.identifier);
  const creation = pick(order, ["creationTime", "creationDate", "created"]);
  const trackingUrl = safeTracking(String(
    pick(order, ["shipping.trackingUrl", "shipment.trackingUrl", "trackingUrl", "trackingLink"]) ?? ""
  ));

  return {
    ok: true,
    configured: true,
    number,
    statusLabel: mapped.label,
    step: mapped.step,
    cancelled: mapped.cancelled,
    dateLabel: creation ? `Vytvořeno ${String(creation).slice(0, 10)}` : "",
    trackingUrl,
    carrier: "Zásilkovna"
  };
}
