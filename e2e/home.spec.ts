import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: "ダッシュボード" },
  { path: "/upload", title: "アップロード" },
  { path: "/expenses", title: "経費明細" },
  { path: "/reports", title: "レポート" },
  { path: "/settings", title: "設定" },
];

test.describe("共通レイアウト", () => {
  for (const { path, title } of pages) {
    test(`${path} はサイドバーと見出しが表示される`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle("Paper Magic");
      await expect(page.locator("html")).toHaveAttribute("lang", "ja");
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      const nav = page.getByRole("navigation", { name: "メインメニュー" });
      for (const p of pages) await expect(nav.getByRole("link", { name: p.title })).toBeVisible();
      await expect(nav.getByRole("link", { name: title })).toHaveAttribute("aria-current", "page");
    });
  }

  test("サイドバーから画面遷移できる", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "メインメニュー" }).getByRole("link", { name: "経費明細" }).click();
    await expect(page).toHaveURL(/\/expenses/);
    await expect(page.getByRole("heading", { level: 1, name: "経費明細" })).toBeVisible();
  });

  test("色とフォントがデザイントークンと一致する", async ({ page }) => {
    await page.goto("/");
    const aside = page.locator("aside");
    await expect(aside).toHaveCSS("background-color", "rgb(16, 35, 60)");
    await expect(page.locator("body")).toHaveCSS("color", "rgb(26, 37, 55)");
    expect(await page.locator("body").evaluate((el) => getComputedStyle(el).fontFamily)).toContain("Hiragino Sans");
  });

  test("月切り替えは ?month= で動き、最新データ月が初期値になる", async ({ page }) => {
    await page.goto("/expenses");
    const label = page.getByTestId("month-label");
    await expect(label).toHaveText("2024年12月");
    await page.getByRole("link", { name: "前の月" }).click();
    await expect(page).toHaveURL(/month=2024-11/);
    await expect(label).toHaveText("2024年11月");
    await page.goto("/expenses?month=2026-06");
    await expect(label).toHaveText("2026年6月");
  });
});
