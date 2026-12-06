import { describe, it, expect, vi, beforeEach } from "vitest";

describe("GST disabled (default for Namaank)", () => {
  beforeEach(() => { vi.resetModules(); });

  it("charges the plain amount with no tax split", async () => {
    vi.stubEnv("GST_ENABLED", "");
    const { calculateGst, GST_ENABLED } = await import("../../server/lib/gst");
    expect(GST_ENABLED).toBe(false);
    const r = calculateGst({ amount: 373, isGstInclusive: true, gstRate: 18 });
    expect(r.subtotal).toBe(373);
    expect(r.grandTotal).toBe(373);
    expect(r.gstTotal).toBe(0);
    expect(r.cgst + r.sgst + r.igst).toBe(0);
  });

  it("still splits GST when explicitly enabled", async () => {
    vi.stubEnv("GST_ENABLED", "true");
    const { calculateGst } = await import("../../server/lib/gst");
    const r = calculateGst({ amount: 118, isGstInclusive: true, gstRate: 18 });
    expect(r.subtotal).toBe(100);
    expect(r.gstTotal).toBe(18);
  });
});
