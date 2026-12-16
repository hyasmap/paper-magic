import { AppShell } from "@/components/layout";
import { Placeholder } from "@/components/layout/Placeholder";

export default function ExpensesPage() {
  return (
    <AppShell title="経費明細" showMonth>
      <Placeholder text="経費明細は準備中です" />
    </AppShell>
  );
}
