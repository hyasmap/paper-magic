import { Suspense, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MonthSwitcher } from "./MonthSwitcher";
import { getLatestDataMonth } from "@/lib/latest-month";

/**
 * 全画面共通の枠(紺サイドバー + 白ヘッダー + 本文)。
 * - title: ヘッダー見出し
 * - subtitle: 見出し横の補足テキスト
 * - showMonth: ヘッダー右に月切り替えを出す
 * - actions: ヘッダー右端のボタン群(月切り替えの右)
 * - children: 本文。余白(padding)はシェル側で付与済み
 */
export function AppShell({
  title,
  subtitle,
  showMonth = false,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  showMonth?: boolean;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-surface text-ink">
      <Suspense fallback={<aside className="w-56 flex-none bg-navy" />}>
        <Sidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[65px] flex-none items-center gap-[18px] border-b border-line bg-white px-7">
          <h1 className="m-0 font-serif text-[19px] font-bold tracking-[0.06em]">{title}</h1>
          {subtitle && <span className="text-xs tracking-[0.04em] text-sub">{subtitle}</span>}
          {(showMonth || actions) && (
            <div className="ml-auto flex items-center gap-3">
              {showMonth && (
                <Suspense fallback={null}>
                  <MonthSwitcher defaultMonth={getLatestDataMonth()} />
                </Suspense>
              )}
              {actions}
            </div>
          )}
        </header>
        <main className="flex flex-col gap-5 px-7 pt-[26px] pb-[30px]">{children}</main>
      </div>
    </div>
  );
}
