import type { HTMLAttributes, ReactNode } from "react";

/**
 * flex ベースの行テーブル(デザインに合わせた構造)。
 * 列幅は各セルに `flex-none w-[..]` / `flex-1` を指定する。
 */
export function Table({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="table" className={className} {...props} />;
}

export function TableHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="row"
      className={`flex gap-3.5 border-b border-line py-2.5 text-[11px] font-semibold tracking-[0.12em] text-sub ${className}`}
    >
      {children}
    </div>
  );
}

export type RowVariant = "solid" | "dashed" | "none";

export function TableRow({
  children,
  border = "dashed",
  className = "py-[13px]",
}: {
  children: ReactNode;
  border?: RowVariant;
  className?: string;
}) {
  const b = border === "dashed" ? "border-b border-dashed border-line" : border === "solid" ? "border-b border-[#edf1f5]" : "";
  return (
    <div role="row" className={`flex items-center gap-3.5 text-[13px] ${b} ${className}`}>
      {children}
    </div>
  );
}

/** ヘッダー行のセル(role=columnheader)。列幅は className で指定する。 */
export function TableHeadCell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="columnheader" className={className}>
      {children}
    </div>
  );
}

/** 本文行のセル(role=cell)。列幅は className で指定する。 */
export function TableCell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="cell" className={className}>
      {children}
    </div>
  );
}
