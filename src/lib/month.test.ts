import { describe, expect, it } from "vitest";
import { isValidMonth, resolveMonth, shiftMonth } from "./month";
import { getLatestDataMonth } from "./latest-month";

describe("month", () => {
  it("shiftMonth", () => {
    expect(shiftMonth("2026-06", 1)).toBe("2026-07");
    expect(shiftMonth("2026-01", -1)).toBe("2025-12");
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
  });
  it("isValidMonth / resolveMonth", () => {
    expect(isValidMonth("2026-13")).toBe(false);
    expect(isValidMonth(null)).toBe(false);
    expect(resolveMonth("2026-03", "2024-12")).toBe("2026-03");
    expect(resolveMonth("xx", "2024-12")).toBe("2024-12");
  });
  it("getLatestDataMonth はサンプル CSV の最新月", () => {
    expect(getLatestDataMonth()).toBe("2024-12");
  });
});
