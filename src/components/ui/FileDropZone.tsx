"use client";

import { useRef, useState, type DragEvent } from "react";
import { Button } from "./Button";

/** ドロップ領域(破線枠)。ファイルは onFiles で受け取る。 */
/** accept(`.csv,image/*,image/png` 形式)に合うか。accept 未指定なら常に true。 */
export function matchesAccept(file: Pick<File, "name" | "type">, accept?: string): boolean {
  const rules = (accept ?? "")
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (!rules.length) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return rules.some((r) => {
    if (r.startsWith(".")) return name.endsWith(r);
    if (r.endsWith("/*")) return type.startsWith(r.slice(0, -1));
    return type === r;
  });
}

export function FileDropZone({
  icon,
  title,
  description,
  buttonLabel,
  buttonVariant = "outline",
  hint,
  accept,
  multiple = false,
  onFiles,
}: {
  icon: string;
  title: string;
  description: string[];
  buttonLabel: string;
  buttonVariant?: "primary" | "outline";
  hint: string;
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  const handle = (files: FileList | null) => {
    if (!files || !files.length) return;
    const accepted = Array.from(files).filter((file) => matchesAccept(file, accept));
    if (accepted.length) onFiles?.(multiple ? accepted : accepted.slice(0, 1));
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    handle(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center border-[1.5px] border-dashed border-blue-soft px-8 pt-11 pb-[38px] text-center ${
        over ? "bg-blue-tint" : "bg-white"
      }`}
    >
      <span className="mb-[18px] inline-flex h-[52px] w-[52px] items-center justify-center border border-blue font-serif text-[24px] font-bold text-blue">
        {icon}
      </span>
      <p className="m-0 mb-1.5 font-serif text-[17px] font-bold tracking-[0.08em]">{title}</p>
      <p className="m-0 mb-[22px] text-[12.5px] leading-[1.9] text-sub">
        {description.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
      <Button variant={buttonVariant} className="px-[26px] py-2.5" onClick={() => input.current?.click()}>
        {buttonLabel}
      </Button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        aria-label={buttonLabel}
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
      <p className="m-0 mt-3.5 text-[11px] tracking-[0.06em] text-sub">{hint}</p>
    </div>
  );
}
