import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/about',
  '/work/onboarding-a-new-hiring-platform',
  '/work/consolidating-ciscos-benefits-experience',
  '/work/rebuilding-flux-marketing-site', // tabled, unlisted; must keep rendering
  '/presentation-design', // legacy, unlisted
];

for (const route of routes) {
  test(`smoke: ${route} loads with no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const res = await page.goto(route);
    expect(res?.ok()).toBeTruthy();
    await page.waitForLoadState('networkidle');
    expect(errors, errors.join('\n')).toEqual([]);
  });
}
