import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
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
  it("getLatestDataMonth は dir 内の最新月を返す", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "latest-month-"));
    try {
      for (const f of ["2025-02-expense.csv", "2025-11-expense.csv", "2025-13-expense.csv", "memo.txt"]) {
        writeFileSync(path.join(dir, f), "");
      }
      expect(getLatestDataMonth(dir)).toBe("2025-11");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it("getLatestDataMonth は存在しないディレクトリでは当月", () => {
    const now = new Date();
    const expected = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    expect(getLatestDataMonth(path.join(tmpdir(), "no-such-dir-paper-magic"))).toBe(expected);
  });
});
