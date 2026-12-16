# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Vitest + Playwright のアプリ。`src/csv` と `src/receipts` はサンプル入力データ(下記)。

## Commands

- `npm run dev`: 開発サーバー (http://localhost:3000)
- `npm run build` / `npm start`: 本番ビルドと起動
- `npm run lint`: ESLint (git commit 前に hook が実行する)
- `npm test`: Vitest (jsdom, `src/**/*.test.{ts,tsx}`)
- `npm run test:e2e`: Playwright E2E (`e2e/`, 既定ポート 3100。`E2E_PORT` で変更)

## Directory layout

- `src/app/`: ルート。`/` ダッシュボード, `/upload`, `/expenses`, `/reports`, `/settings`。月は URL の `?month=YYYY-MM`(未指定はデータが存在する最新月)。
- `src/app/globals.css`: Tailwind と デザイントークン(`@theme`: navy / blue / bg / ink / sub / success など、フォント sans/serif)。
- `src/components/layout/`: `AppShell`(サイドバー + ヘッダー + 本文), `Sidebar`, `MonthSwitcher`。各画面は `<AppShell title=... showMonth actions=...>` で包む。
- `src/components/ui/`: `Button`/`buttonClass`, `StatusBadge`/`Tag`/`KindLabel`, `Card`/`SectionCard`/`StatCard`, `Table`/`TableHeader`/`TableRow`, `FileDropZone`, `Logo`。`@/components/ui` から import。
- `src/lib/format.ts`: `formatYen`(¥184,320), `formatMonthDay`(6/24), `formatMonthLabel`(2026年6月), `formatSignedPercent`。
- `src/lib/month.ts`: `?month=` の検証・前後月計算。`src/lib/latest-month.ts`: サンプル CSV から最新月を決める(サーバー専用)。
- UI リファレンス: `Paper Magic UI.html`(1a ダッシュボード, 1c アップロード, 1d レシート確認, 1e 経費明細, 1f レポート, 2c ロゴ)。

## Data layout (`src/`)

- `src/csv/YYYY-MM-expense.csv` has 12 monthly files for 2024 (`2024-01` to `2024-12`), each with about 45 rows.
  - Header: `date,description,category,amount_jpy`.
  - The files start with a UTF-8 BOM, so use `utf-8-sig` when parsing or the first column name will be corrupted.
  - Descriptions and categories are in Japanese, for example `通信/公共料金`, `SaaS/ソフトウェア`, `クラウド/インフラ`, `交通/レジャー`. Merchant names look fictional (e.g. `NEXUS AI Pro`, `SKYCOMPUTE CLOUD`).
  - Amounts are integer JPY.
- `src/receipts/receipt_NN_<type>.jpg` has 10 receipt images (cafe, conveni, taxi, book, hotel, denki, drug, izakaya, gas, super). They are likely inputs for OCR or vision extraction, and a natural thing to reconcile against the CSV expense data.

Treat these files as sample inputs. Don't modify them in place; write derived output elsewhere.
