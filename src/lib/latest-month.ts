import { readdirSync } from "node:fs";
import path from "node:path";
import { MONTH_PATTERN } from "./month";

/**
 * データが存在する最新月(YYYY-MM)。現状はサンプル CSV のファイル名から決める。
 * データ層が入ったら差し替える。見つからなければ当月。
 */
export function getLatestDataMonth(dir = path.join(process.cwd(), "src", "csv")): string {
  try {
    const months = readdirSync(dir)
      .map((f) => /^(\d{4}-\d{2})-expense\.csv$/.exec(f)?.[1])
      .filter((m): m is string => !!m && MONTH_PATTERN.test(m))
      .sort();
    if (months.length) return months[months.length - 1];
  } catch {
    // フォールバックへ
  }
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}
