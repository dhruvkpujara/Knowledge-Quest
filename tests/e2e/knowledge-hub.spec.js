import { expect, test } from "@playwright/test";

test("Knowledge Hub renders its canvas and four learning portals", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Knowledge Quest" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Four worlds. One quest." })).toBeVisible();

  for (const portal of ["mathematics", "science", "reasoning", "coding"]) {
    await expect(page.getByTestId(`portal-${portal}`)).toBeVisible();
  }

  await expect(page.getByTestId("knowledge-quest-canvas")).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("Knowledge Hub interface remains usable at a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Knowledge Quest" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Learning portals" })).toBeVisible();
  await expect(page.getByTestId("portal-mathematics")).toBeVisible();
  await expect(page.getByTestId("portal-coding")).toBeVisible();
  await expect(page.getByTestId("knowledge-quest-canvas")).toBeVisible();
});
