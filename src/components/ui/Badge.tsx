import type { ReactNode } from "react";

export type StatusKind = "pending" | "confirmed" | "imported";

const STATUS: Record<StatusKind, { label: string; cls: string }> = {
  pending: { label: "確認待ち", cls: "text-blue-text border-blue-soft" },
  confirmed: { label: "確定", cls: "text-success border-success-line" },
  imported: { label: "取込完了", cls: "text-success border-success-line" },
};

/** 状態バッジ(確認待ち / 確定 / 取込完了)。size=md は履歴用、sm は明細テーブル用。 */
export function StatusBadge({
  status,
  size = "md",
  className = "",
}: {
  status: StatusKind;
  size?: "sm" | "md";
  className?: string;
}) {
  const { label, cls } = STATUS[status];
  const sizing =
    size === "sm"
      ? "w-[88px] text-[11px] tracking-[0.06em]"
      : "w-[96px] text-[11.5px] tracking-[0.08em]";
  return (
    <span className={`inline-block flex-none border py-[3px] text-center font-semibold ${sizing} ${cls} ${className}`}>
      {label}
    </span>
  );
}

/** 青い薄背景のタグ(カテゴリ名など)。 */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="bg-blue-tint px-2.5 py-[3px] text-[11.5px] tracking-[0.06em] text-blue-text">{children}</span>
  );
}

/** 種別ラベル(CSV / 画像)。 */
export function KindLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block w-11 flex-none bg-blue-tint py-[3px] text-center text-[11px] font-semibold tracking-[0.1em] text-blue-text">
      {children}
    </span>
  );
}
