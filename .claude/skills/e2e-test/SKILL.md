---
name: e2e-test
description: Playwright で Next.js の画面を E2E テストする。画面の動作確認、E2E テストの実行・追加・失敗調査を頼まれたとき、または UI を変更した後に実際の画面で動くことを確かめたいときに使う。
---

# E2E テスト(Playwright)

Next.js の画面を Playwright で実際にブラウザ操作して検証する。

## 構成

- 設定: `playwright.config.ts`(`next dev` をポート 3100 で自動起動。既定では既存サーバーを再利用しない)
- テスト: `e2e/*.spec.ts`
- 成果物: `playwright-report/`, `test-results/`(git 管理外)

## 実行手順

1. 初回のみブラウザを入れる: `npx playwright install chromium`
2. 全件実行: `npm run test:e2e`
3. 一部だけ実行:
   - ファイル: `npx playwright test e2e/home.spec.ts`
   - テスト名: `npx playwright test -g "見出し"`
4. 結果を報告する。通過件数と失敗件数、失敗したテスト名とエラーを実際の出力から書く。実行していないものを「通った」と書かない。

ポートが埋まっている場合は `E2E_PORT=3200 npm run test:e2e` で変更する。別 worktree や他の Claude のサーバーを誤って使わないため、既存サーバーの再利用は `E2E_REUSE_SERVER=1` を付けたときだけ行う。
同じディレクトリで `npm run dev` を起動したまま実行すると `.next` のロックで失敗することがある。その場合は先に dev サーバーを止める。

## 失敗したとき

1. エラーメッセージと該当行を読む。`test-results/` のスクリーンショットも見る。
2. 原因が画面側かテスト側かを切り分ける。実際の画面は `npm run dev` で起動して確認する。
3. テストを通すためだけに期待値を緩めたり `skip` にしたりしない。画面のバグなら画面を直す。
4. 修正後に再実行し、通ったことを確認する。

## テストを書くときの方針

- 要素の取得は `getByRole` / `getByLabel` / `getByText` を優先し、CSS セレクタは最後の手段にする。
- `waitForTimeout` で待たない。`expect(...).toBeVisible()` など自動待機する assertion を使う。
- テストは互いに独立させ、実行順に依存させない。
- `src/csv` と `src/receipts` のサンプルデータは入力として読むだけで、書き換えない。
- 新しい画面を追加したら、同じ変更の中で `e2e/<画面名>.spec.ts` を追加する。

## 完了の確認

- `npm run test:e2e` がすべて通る
- `npm run lint` が通る
