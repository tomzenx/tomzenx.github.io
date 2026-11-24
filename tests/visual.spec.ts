import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/about',
  '/work/onboarding-a-new-hiring-platform',
  '/work/consolidating-ciscos-benefits-experience',
  '/work/rebuilding-flux-marketing-site', // tabled, unlisted; must keep rendering
  '/presentation-design', // legacy, unlisted
];

// Long case-study pages need time for the chunked scroll on mobile/firefox.
test.describe.configure({ timeout: 120_000 });

for (const route of routes) {
  test(`visual: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    // whileInView reveals don't fire in fullPage captures: scroll in chunks first.
    await page.evaluate(async () => {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.6) {
        window.scrollTo(0, y);
        await wait(250);
      }
      window.scrollTo(0, 0);
      await wait(400);
    });
    await expect(page).toHaveScreenshot(
      `${route.replace(/\//g, '_') || 'home'}.png`,
      { fullPage: true, animations: 'disabled' },
    );
  });
}
