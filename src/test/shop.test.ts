import { describe, expect, it } from "vitest";
import { bundleTotal, products, shippingRemaining, scentMatch } from "@/lib/shop";

describe("Studio shopping rules", () => {
  it("saves 15% on two candles and a £26 room spray", () => {
    expect(bundleTotal([products[0]!, products[1]!])).toEqual({ original: 86, discounted: 73.1, saving: 12.9 });
  });
  it("unlocks free shipping at £50", () => {
    expect(shippingRemaining(28)).toBe(22);
    expect(shippingRemaining(50)).toBe(0);
    expect(shippingRemaining(73.1)).toBe(0);
  });
  it("matches a cozy mood with the warm vanilla candle", () => {
    expect(scentMatch(["Cozy & Warm", "Bedroom", "Floral"]).id).toBe("totem");
  });
});