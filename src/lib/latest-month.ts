import { readdirSync } from "node:fs";
import path from "node:path";
import { MONTH_PATTERN } from "./month";

function scanLatestMonth(dir: string): string {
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

let cachedDefault: string | undefined;

/**
 * データが存在する最新月(YYYY-MM)。
 *
 * 暫定実装: サンプルデータ(`src/csv/YYYY-MM-expense.csv`)のファイル名から決める。
 * データ層が入ったら差し替えること。`src/csv` が無い環境(本番など)や該当ファイルが
 * 無い場合のフォールバックは「当月」で、サンプルデータ前提の値とは挙動が変わる。
 *
 * 既定ディレクトリの結果はプロセス内でメモ化する(描画のたびに同期 readdir しない)。
 * `dir` を渡した場合は毎回走査する(テスト用)。
 */
export function getLatestDataMonth(dir?: string): string {
  if (dir !== undefined) return scanLatestMonth(dir);
  cachedDefault ??= scanLatestMonth(path.join(process.cwd(), "src", "csv"));
  return cachedDefault;
}
