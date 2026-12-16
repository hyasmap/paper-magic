import { describe, expect, it } from "vitest";
import { formatMonthDay, formatMonthLabel, formatSignedPercent, formatYen } from "./format";

describe("format", () => {
  it("formatYen", () => {
    expect(formatYen(184320)).toBe("¥184,320");
    expect(formatYen(0)).toBe("¥0");
    expect(formatYen(-1000)).toBe("-¥1,000");
  });
  it("formatMonthDay", () => {
    expect(formatMonthDay("2026-06-24")).toBe("6/24");
    expect(formatMonthDay("2024-01-05")).toBe("1/5");
    expect(formatMonthDay(new Date(2026, 5, 4))).toBe("6/4");
    expect(() => formatMonthDay("bad")).toThrow();
    expect(() => formatMonthDay("2026-13-01")).toThrow();
    expect(() => formatMonthDay("2026-06-32")).toThrow();
    expect(() => formatMonthDay("2026-06-00")).toThrow();
    expect(() => formatMonthDay("2026-02-30")).toThrow();
    expect(formatMonthDay("2024-02-29")).toBe("2/29");
  });
  it("formatMonthLabel", () => {
    expect(formatMonthLabel("2026-06")).toBe("2026年6月");
    expect(formatMonthLabel("2024-12")).toBe("2024年12月");
    expect(() => formatMonthLabel("2026-13")).toThrow();
    expect(() => formatMonthLabel("2026-00")).toThrow();
  });
  it("formatSignedPercent", () => {
    expect(formatSignedPercent(0.124)).toBe("＋12.4%");
    expect(formatSignedPercent(-0.03)).toBe("−3.0%");
  });
});
