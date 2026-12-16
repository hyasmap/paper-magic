import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge, Button, FileDropZone, StatCard } from ".";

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
});
