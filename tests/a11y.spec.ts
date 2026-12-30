import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/',
  '/work/onboarding-a-new-hiring-platform',
  '/work/consolidating-ciscos-benefits-experience',
  '/work/rebuilding-flux-marketing-site', // tabled, unlisted; must keep rendering
  '/presentation-design', // legacy, unlisted
];

// Reduced motion: reveals land instantly, so axe never samples a block mid-fade
// (a half-transparent block reads as a false color-contrast failure).
test.use({ reducedMotion: 'reduce' });

for (const route of routes) {
  test(`a11y: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
  });
}
