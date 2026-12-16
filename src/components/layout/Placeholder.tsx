/** 各画面が実装されるまでの空ページ表示。画面実装時に置き換える。 */
export function Placeholder({ text }: { text: string }) {
  return (
    <div className="border border-dashed border-line bg-white px-6 py-16 text-center text-[13px] text-sub">{text}</div>
  );
}
