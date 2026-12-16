"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Logo } from "../ui/Logo";

export const NAV_ITEMS = [
  { href: "/", label: "ダッシュボード", glyph: "計" },
  { href: "/upload", label: "アップロード", glyph: "紙" },
  { href: "/expenses", label: "経費明細", glyph: "簿" },
  { href: "/reports", label: "レポート", glyph: "析" },
  { href: "/settings", label: "設定", glyph: "設" },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

type SidebarProps = { userName?: string; plan?: string };

/**
 * 表示本体。month を props で受け取り、useSearchParams に依存しない。
 * Suspense の fallback にも使い、初回 HTML にナビを出す(リンクは month なし)。
 */
export function SidebarView({ month = null, userName = "山田 太郎", plan = "個人事業主プラン" }: SidebarProps & { month?: string | null }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 flex-none flex-col bg-navy pt-[22px] pb-[18px] text-[#e8edf3]">
      <Link href="/" className="mb-3.5 block no-underline border-b border-navy-line px-[22px] pb-5" aria-label="Paper Magic">
        <Logo />
      </Link>
      <nav className="flex flex-col" aria-label="メインメニュー">
        {NAV_ITEMS.map(({ href, label, glyph }) => {
          const active = isActivePath(pathname, href);
          const to = month && href !== "/settings" ? `${href}?month=${month}` : href;
          return (
            <Link
              key={href}
              href={to}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 no-underline border-l-[3px] px-[19px] py-[11px] text-[13px] tracking-[0.06em] ${
                active
                  ? "border-blue bg-blue/[0.18] text-white"
                  : "border-transparent text-side-text hover:text-white"
              }`}
            >
              <span aria-hidden="true" className={`font-serif text-xs ${active ? "text-blue-soft" : ""}`}>{glyph}</span>
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex items-center gap-2.5 border-t border-navy-line px-[22px] pt-4">
        <span className="inline-flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-navy-avatar font-serif text-xs text-[#e8edf3]">
          {userName.charAt(0)}
        </span>
        <span className="flex flex-col leading-[1.4]">
          <span className="text-[12.5px] text-[#e8edf3]">{userName}</span>
          <span className="text-[10.5px] tracking-[0.08em] text-side-text">{plan}</span>
        </span>
      </div>
    </aside>
  );
}

/** URL の ?month= を引き継ぐサイドバー。useSearchParams を使うため Suspense 配下で使う。 */
export function Sidebar(props: SidebarProps) {
  const month = useSearchParams().get("month");
  return <SidebarView month={month} {...props} />;
}
