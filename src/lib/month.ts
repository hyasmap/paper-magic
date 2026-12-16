export const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export function isValidMonth(value: string | null | undefined): value is string {
  return !!value && MONTH_PATTERN.test(value);
}

/** `YYYY-MM` を delta か月ずらす。 */
export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split("-").map(Number);
  const idx = y * 12 + (m - 1) + delta;
  const ny = Math.floor(idx / 12);
  const nm = (idx % 12) + 1;
  return `${ny}-${String(nm).padStart(2, "0")}`;
}

/** ?month= の値が妥当ならそれを、そうでなければ fallback(データが存在する最新月)を返す。 */
export function resolveMonth(param: string | null | undefined, fallback: string): string {
  return isValidMonth(param) ? param : fallback;
}
