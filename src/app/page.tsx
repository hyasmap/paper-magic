import Link from "next/link";
import { AppShell } from "@/components/layout";
import { Placeholder } from "@/components/layout/Placeholder";
import { buttonClass } from "@/components/ui";

export default function DashboardPage() {
  return (
    <AppShell
      title="ダッシュボード"
      showMonth
      actions={
        <Link href="/upload" className={buttonClass("primary")}>
          ＋ アップロード
        </Link>
      }
    >
      <Placeholder text="ダッシュボードは準備中です" />
    </AppShell>
  );
}
