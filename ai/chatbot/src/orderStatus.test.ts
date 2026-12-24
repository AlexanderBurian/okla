import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";
import { lookupOrder, mapStatus, parseOrdersExport } from "./orderStatus.js";

describe("mapStatus", () => {
  it("maps a dispatched order to the shipped step", () => {
    expect(mapStatus("Expedováno").step).toBe(2);
  });
  it("never calls an order delivered unless the status says so", () => {
    expect(mapStatus("Doručeno").step).toBe(4);
    expect(mapStatus("Vyřízena")).toEqual({ cancelled: false, label: "Vyřízena" });
    expect(mapStatus("Nevyřízená").step).toBe(0);
    expect(mapStatus("Vyřizuje se").step).toBe(1);
    expect(mapStatus("Nedoručeno").step).toBeUndefined();
    expect(mapStatus("Připraveno k vyzvednutí").step).toBe(3);
  });
  it("maps a cancelled order", () => {
    const r = mapStatus("Stornováno");
    expect(r.cancelled).toBe(true);
    expect(r.step).toBe(-1);
  });
  it("claims no step for an unknown status", () => {
    expect(mapStatus("Něco nového")).toEqual({ cancelled: false, label: "Něco nového" });
  });
  it("is diacritics-insensitive", () => {
    expect(mapStatus("expedovano").label).toBe("Expedováno");
  });
});

describe("lookupOrder", () => {
  const config = loadConfig({ MOCK_MODE: "true", SHOPTET_API_TOKEN: "test-token" });

  it("reports unconfigured when no token is set", async () => {
    const noToken = loadConfig({ MOCK_MODE: "true" });
    const res = await lookupOrder({ identifier: "250042", zip: "11000" }, noToken);
    expect(res).toEqual({ ok: false, configured: false });
  });

  it("returns the status when the ZIP matches", async () => {
    const fakeFetch = (async () => ({
      ok: true,
      json: async () => ({ data: { order: { code: "250042", status: { name: "Expedováno" }, deliveryAddress: { zip: "110 00" }, creationTime: "2025-11-02T10:00:00" } } })
    })) as unknown as typeof fetch;
    const res = await lookupOrder({ identifier: "250042", zip: "11000" }, config, fakeFetch);
    expect(res.ok).toBe(true);
    expect(res.step).toBe(2);
    expect(res.number).toBe("250042");
  });

  it("refuses when the ZIP does not match (without leaking existence)", async () => {
    const fakeFetch = (async () => ({
      ok: true,
      json: async () => ({ data: { order: { code: "250042", status: { name: "Expedováno" }, deliveryAddress: { zip: "11000" } } } })
    })) as unknown as typeof fetch;
    const res = await lookupOrder({ identifier: "250042", zip: "60200" }, config, fakeFetch);
    expect(res.ok).toBe(false);
    expect(res.number).toBeUndefined();
  });
});

describe("lookupOrder with the shop's orders export", () => {
  const csv = 'code;statusName;billZip;deliveryZip\n"250042";"Vyřízena";"110 00";""\n"250043";"Nevyřízená";"11000";"602 00"\n';
  const answer = (text: string, ok = true) => (async () => ({ ok, text: async () => text })) as unknown as typeof fetch;
  const config = (name: string) => loadConfig({ MOCK_MODE: "true", SHOPTET_ORDERS_EXPORT_URL: `https://shop.example/${name}.csv` });

  it("checks the post code against the order", async () => {
    const cfg = config("match");
    expect(await lookupOrder({ identifier: "250042", zip: "11000" }, cfg, answer(csv))).toEqual({
      ok: true, configured: true, number: "250042", cancelled: false, statusLabel: "Vyřízena"
    });
    expect((await lookupOrder({ identifier: "250043", zip: "60200" }, cfg, answer(csv))).ok).toBe(true);
    expect(await lookupOrder({ identifier: "250042", zip: "60200" }, cfg, answer(csv))).toEqual({ ok: false, configured: true });
    expect(await lookupOrder({ identifier: "250099", zip: "11000" }, cfg, answer(csv))).toEqual({ ok: false, configured: true });
  });
  it("says that the shop could not be asked", async () => {
    const res = await lookupOrder({ identifier: "250042", zip: "11000" }, config("down"), answer("", false));
    expect(res).toEqual({ ok: false, configured: true, unavailable: true });
  });
  it("refuses an export without post codes", () => {
    expect(() => parseOrdersExport("code;email\n1;x\n")).toThrow();
  });
});
