import type { HTMLAttributes, ReactNode } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`border border-line bg-white ${className}`} {...props} />;
}

/** セクション見出し付きカード。右側に actions を置ける。 */
export function SectionCard({
  title,
  note,
  actions,
  children,
  className = "px-6 pt-[22px] pb-5",
}: {
  title: string;
  note?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <div className="mb-3.5 flex items-baseline gap-3">
        <h2 className="m-0 font-serif text-[15.5px] font-bold tracking-[0.08em]">{title}</h2>
        {note && <span className="text-[11px] tracking-[0.06em] text-sub">{note}</span>}
        {actions && <span className="ml-auto">{actions}</span>}
      </div>
      {children}
    </Card>
  );
}

/** KPI カード(ラベル・大きな数値・補足)。 */
export function StatCard({
  label,
  value,
  unit,
  footer,
  className = "",
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`px-6 pt-5 pb-[18px] ${className}`}>
      <p className="m-0 mb-2 text-[11.5px] font-semibold tracking-[0.18em] text-sub">{label}</p>
      <p className="m-0 font-serif text-[34px] font-bold tabular-nums">
        {value}
        {unit && <span className="ml-1 font-sans text-[15px] font-normal text-sub">{unit}</span>}
      </p>
      {footer && <div className="mt-2 text-xs text-sub">{footer}</div>}
    </Card>
  );
}
