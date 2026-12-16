import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StatusBadge, Button, FileDropZone, StatCard } from ".";
import { matchesAccept } from "./FileDropZone";

describe("ui", () => {
  it("StatusBadge のラベル", () => {
    render(
      <>
        <StatusBadge status="pending" />
        <StatusBadge status="confirmed" />
        <StatusBadge status="imported" />
      </>,
    );
    expect(screen.getByText("確認待ち")).toBeInTheDocument();
    expect(screen.getByText("確定")).toBeInTheDocument();
    expect(screen.getByText("取込完了")).toBeInTheDocument();
  });
  it("Button は既定で type=button", () => {
    render(<Button>送信</Button>);
    expect(screen.getByRole("button", { name: "送信" })).toHaveAttribute("type", "button");
  });
  it("StatCard", () => {
    render(<StatCard label="未確認レシート" value="3" unit="件" />);
    expect(screen.getByText("未確認レシート")).toBeInTheDocument();
    expect(screen.getByText("件")).toBeInTheDocument();
  });
  it("FileDropZone", () => {
    render(
      <FileDropZone icon="表" title="CSVファイル" description={["a", "b"]} buttonLabel="ファイルを選択" hint=".csv" />,
    );
    expect(screen.getByText("CSVファイル")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ファイルを選択" })).toBeInTheDocument();
  });
  it("matchesAccept は拡張子と MIME で絞る", () => {
    expect(matchesAccept({ name: "a.CSV", type: "" }, ".csv")).toBe(true);
    expect(matchesAccept({ name: "a.txt", type: "text/plain" }, ".csv")).toBe(false);
    expect(matchesAccept({ name: "a.jpg", type: "image/jpeg" }, "image/*")).toBe(true);
    expect(matchesAccept({ name: "a.pdf", type: "application/pdf" }, "image/*,.csv")).toBe(false);
    expect(matchesAccept({ name: "a.pdf", type: "application/pdf" })).toBe(true);
  });
  it("FileDropZone はドロップ時も accept で絞り、はじいたファイルを渡さない", () => {
    const onFiles = vi.fn();
    render(
      <FileDropZone icon="表" title="CSV" description={["a"]} buttonLabel="選択" hint="" accept=".csv" multiple onFiles={onFiles} />,
    );
    const zone = screen.getByText("CSV").closest("div")!;
    const csv = new File(["x"], "a.csv", { type: "text/csv" });
    const txt = new File(["x"], "b.txt", { type: "text/plain" });
    fireEvent.drop(zone, { dataTransfer: { files: [txt] } });
    expect(onFiles).not.toHaveBeenCalled();
    fireEvent.drop(zone, { dataTransfer: { files: [csv, txt] } });
    expect(onFiles).toHaveBeenCalledWith([csv]);
  });
});
