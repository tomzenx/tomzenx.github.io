import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const route = "/work/onboarding-a-new-hiring-platform/";
const ids = ["scattered", "tracks", "states"] as const;

test("process figures render with captions and list semantics", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route);
  for (const id of ids) {
    const figure = page.locator(`figure[aria-labelledby='${id}-caption']`);
    await expect(figure).toBeVisible();
    await expect(figure.locator("figcaption")).not.toBeEmpty();
  }
  await expect(page.locator("figure[aria-labelledby='scattered-caption']")).toContainText("SharePoint sites");
  await expect(page.locator("figure[aria-labelledby='tracks-caption']")).toContainText("Platform migration");
  await expect(page.locator("figure[aria-labelledby='states-caption']")).toContainText("A missing field");
});

test("figures fit the viewport on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("figures have no automated accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route);
  for (const id of ids) {
    const results = await new AxeBuilder({ page }).include(`figure[aria-labelledby='${id}-caption']`).analyze();
    expect(results.violations).toEqual([]);
  }
});
