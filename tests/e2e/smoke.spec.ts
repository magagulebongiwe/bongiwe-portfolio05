import { expect, test } from "@playwright/test";

test("home and missing pages render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Bongiwe Magagule" })).toBeVisible();
  await page.goto("/missing");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
