import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/money";

describe("formatPrice", () => {
  it("formats whole rupees with a comma", () => {
    expect(formatPrice(145000)).toBe("Rs 1,450");
  });

  it("formats small and large amounts", () => {
    expect(formatPrice(0)).toBe("Rs 0");
    expect(formatPrice(29000)).toBe("Rs 290");
    expect(formatPrice(1290000)).toBe("Rs 12,900");
  });

  it("shows two decimals only when there are cents", () => {
    expect(formatPrice(145050)).toBe("Rs 1,450.50");
    expect(formatPrice(1)).toBe("Rs 0.01");
  });

  it("rejects non-integer cents, since money is stored as integers", () => {
    expect(() => formatPrice(10.5)).toThrow(RangeError);
  });
});
