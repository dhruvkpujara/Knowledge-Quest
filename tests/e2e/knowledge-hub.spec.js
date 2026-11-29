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

test("player can approach a portal and enter it with E", async ({ page }) => {
  await page.goto("/");
  const gameCanvas = page.getByTestId("knowledge-quest-canvas");
  await gameCanvas.focus();
  await page.keyboard.down("w");
  await page.keyboard.down("d");
  await expect(page.getByRole("status")).toContainText("Movement controls active.");

  const sciencePortal = page.getByTestId("portal-science");
  await expect(sciencePortal.getByText("PRESS E")).toBeVisible({ timeout: 4_500 });
  await page.keyboard.up("w");
  await page.keyboard.up("d");
  await page.keyboard.press("e");
  await expect(page.getByRole("dialog")).toContainText("Science");
});



test("Mathematics portal launches Number Foundations and completes its first challenge once", async ({
  page
}) => {
  await page.goto("/");
  const canvas = page.getByTestId("knowledge-quest-canvas");
  await canvas.focus();
  await page.keyboard.down("w");
  await page.keyboard.down("a");

  const mathematicsPortal = page.getByTestId("portal-mathematics");
  await expect(mathematicsPortal.getByText("PRESS E")).toBeVisible({ timeout: 6_000 });
  await page.keyboard.up("w");
  await page.keyboard.up("a");
  await page.keyboard.press("e");

  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Number Foundations" })).toBeVisible();
  await dialog.getByRole("button", { name: "−8" }).click();
  await dialog.getByRole("button", { name: "Check answer" }).click();
  await dialog.getByRole("button", { name: "Continue" }).click();

  await dialog.getByRole("button", { name: "−3" }).click();
  await dialog.getByRole("button", { name: "Check answer" }).click();
  await dialog.getByRole("button", { name: "Continue" }).click();

  await dialog.getByRole("button", { name: "5°C" }).click();
  await dialog.getByRole("button", { name: "Check answer" }).click();
  await dialog.getByRole("button", { name: "Continue" }).click();

  await dialog.getByRole("button", { name: "24", exact: true }).click();
  await dialog.getByRole("button", { name: "Check answer" }).click();
  await dialog.getByRole("button", { name: "Continue" }).click();

  await dialog.getByRole("button", { name: "−7", exact: true }).click();
  await dialog.getByRole("button", { name: "Check answer" }).click();
  await expect(dialog.getByTestId("math-challenge-complete")).toContainText(
    "earned 10 Knowledge Coins"
  );
  await expect(dialog.getByTestId("math-challenge-complete")).toContainText(
    "Four more successful challenges"
  );
});
