import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "outline";

const base =
  "cursor-pointer text-[13px] font-semibold tracking-[0.05em] border transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue disabled:cursor-not-allowed disabled:opacity-50";
const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-blue text-white hover:bg-blue-dark disabled:hover:bg-blue",
  outline: "border-ink bg-transparent text-ink hover:bg-ink hover:text-surface disabled:hover:bg-transparent disabled:hover:text-ink",
};

/** className で余白(padding)を調整する。既定は px-[22px] py-[9px]。 */
export function buttonClass(variant: ButtonVariant = "primary", className = "px-[22px] py-[9px]") {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
