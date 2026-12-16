import { MONTH_PATTERN } from "./month";

/** 金額を `¥184,320` 形式にする。負数は `-¥1,000`。 */
export function formatYen(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("en-US");
  return `${amount < 0 ? "-" : ""}¥${abs}`;
}

function parseYmd(date: string | Date): { m: number; d: number } {
  if (date instanceof Date) return { m: date.getMonth() + 1, d: date.getDate() };
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!match || !MONTH_PATTERN.test(`${match[1]}-${match[2]}`)) throw new Error(`Invalid date: ${date}`);
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (d < 1 || d > new Date(y, m, 0).getDate()) throw new Error(`Invalid date: ${date}`);
  return { m, d };
}

/** 日付を `6/24` 形式にする。`YYYY-MM-DD` 文字列または Date を受け付ける。 */
export function formatMonthDay(date: string | Date): string {
  const { m, d } = parseYmd(date);
  return `${m}/${d}`;
}

/** `YYYY-MM` を `2026年6月` にする。 */
export function formatMonthLabel(month: string): string {
  if (!MONTH_PATTERN.test(month)) throw new Error(`Invalid month: ${month}`);
  return `${month.slice(0, 4)}年${Number(month.slice(5, 7))}月`;
}

/** 前月比などを `＋12.4%` / `−3.0%` 形式にする(デザインの全角記号に合わせる)。 */
export function formatSignedPercent(ratio: number, digits = 1): string {
  const value = (Math.abs(ratio) * 100).toFixed(digits);
  return `${ratio < 0 ? "−" : "＋"}${value}%`;
}
