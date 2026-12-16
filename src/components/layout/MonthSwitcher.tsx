"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { formatMonthLabel } from "@/lib/format";
import { resolveMonth, shiftMonth } from "@/lib/month";

/**
 * 月切り替え(‹ 2026年6月 ›)。現在月は URL の ?month=YYYY-MM。
 * 未指定・不正のときは defaultMonth(データが存在する最新月)を使う。
 * size=lg はヘッダー用、sm はフィルタバー用。
 */
export function MonthSwitcher({ defaultMonth, size = "lg" }: { defaultMonth: string; size?: "lg" | "sm" }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const month = resolveMonth(params.get("month"), defaultMonth);

  const href = (delta: number) => {
    const next = new URLSearchParams(params.toString());
    next.set("month", shiftMonth(month, delta));
    return `${pathname}?${next.toString()}`;
  };
  const btn =
    size === "lg"
      ? "w-8 h-[34px] text-[13px]"
      : "w-[30px] h-8 text-xs";
  const arrow = `inline-flex items-center justify-center no-underline text-sub ${btn}`;

  return (
    <div className="flex items-center border border-line bg-surface">
      <Link href={href(-1)} aria-label="前の月" className={arrow}>
        ‹
      </Link>
      <span
        data-testid="month-label"
        className={`font-serif font-bold tabular-nums ${
          size === "lg" ? "px-2.5 text-sm tracking-[0.08em]" : "px-2 text-[13.5px] tracking-[0.06em]"
        }`}
      >
        {formatMonthLabel(month)}
      </span>
      <Link href={href(1)} aria-label="次の月" className={arrow}>
        ›
      </Link>
    </div>
  );
}
