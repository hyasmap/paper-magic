import { expect, test } from "@playwright/test";

test.describe("トップページ", () => {
  test("タイトルと見出しが表示される", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Paper Magic");
    await expect(page.getByRole("heading", { level: 1, name: "Paper Magic" })).toBeVisible();
    await expect(page.getByText("個人事業主向け経費管理")).toBeVisible();
  });

  test("html の lang が ja である", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  });
});
