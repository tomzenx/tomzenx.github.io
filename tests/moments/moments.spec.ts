import { test, expect, type Page } from '@playwright/test';
import { MOTION } from '../../src/lib/motion';

/**
 * Iteration 2 product moments (project-spec § 8 items 9–16; DD § 1.8.1).
 * CSS scroll-driven only, so every check reads computed styles at scroll
 * positions derived from element rects. Hook checks skip on routes that
 * don't render them yet (cs-*-i2 adds them).
 *
 * Run against a production server, never HMR:
 *   BASE_URL=http://localhost:<port> SKIP_WEB_SERVER=1 npx playwright test tests/moments
 */

const HIRING = '/work/onboarding-a-new-hiring-platform';
const BENEFITS = '/work/consolidating-ciscos-benefits-experience';
const STUDIES = [HIRING, BENEFITS];
const { pinMinWidth, pinMinHeight, hookScrub, pinScrub } = MOTION.scroll;
/** `"50svh"` → 0.5 (the scrub as a fraction of the viewport height). */
const svh = (v: string) => parseFloat(v) / 100;

const ROUTES = ['/', ...STUDIES];

const frames = (page: Page) =>
  page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

/** `--quiet-hook-complete` (e.g. "75%") as a fraction, read from the CSS. */
const hookComplete = (page: Page) =>
  page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--quiet-hook-complete')) / 100);

const supportsTimelines = (page: Page) => page.evaluate(() => CSS.supports('animation-timeline: view()'));

/** Added height of the first hook runway over its stage (0 when not pinned). */
const hookRunway = (page: Page) =>
  page.evaluate(() => {
    const hook = document.querySelector('[data-moment^="hook-"]') as HTMLElement;
    const stage = hook.querySelector('.quiet-hook-stage') as HTMLElement;
    return { extra: hook.offsetHeight - stage.offsetHeight, vh: innerHeight };
  });

async function scrollToY(page: Page, y: number) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(y));
  await frames(page);
}

/** Visible fraction of an element under its computed `clip-path: inset(…)`. */
function visibleFraction(page: Page, selector: string) {
  return page.evaluate((selector) => {
    const el = document.querySelector(selector) as HTMLElement;
    const r = el.getBoundingClientRect();
    const m = getComputedStyle(el).clipPath.match(/inset\(([^)]*?)(?: round|\))/);
    if (!m) return 1;
    const v = m[1].trim().split(/\s+/);
    const px = (s: string, base: number) => (s.endsWith('%') ? (parseFloat(s) / 100) * base : parseFloat(s));
    const [t, rr = t, b = t, l = rr] = v;
    const w = r.width - px(rr, r.width) - px(l, r.width);
    const h = r.height - px(t, r.height) - px(b, r.height);
    return (w * h) / (r.width * r.height);
  }, selector);
}

test.describe('reduced motion: static final frame, same tree', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const route of ROUTES) {
    test(`${route}: no moment animations, no runways, no hydration warnings`, async ({ page }) => {
      const warnings: string[] = [];
      page.on('console', (m) => {
        if (/hydrat|did not match|server rendered/i.test(m.text())) warnings.push(m.text());
      });
      page.on('pageerror', (e) => warnings.push(e.message));
      await page.goto(route, { waitUntil: 'networkidle' });

      const state = await page.evaluate(() => {
        const runways = [...document.querySelectorAll('.quiet-hook, .quiet-pin')].map((r) => {
          const stage = r.querySelector('.quiet-hook-stage, .quiet-pin-stage') as HTMLElement;
          return (r as HTMLElement).offsetHeight - stage.offsetHeight;
        });
        // Moment / scroll-driven animations only: a Framer Reveal or a CSS
        // transition finishing on the document timeline isn't a moment.
        const animations = document
          .getAnimations()
          .filter(
            (a) =>
              a.timeline !== document.timeline ||
              !!(a.effect as KeyframeEffect | null)?.target?.closest('[data-moment]'),
          ).length;
        return { animations, runways };
      });
      expect(state.animations).toBe(0);
      for (const extra of state.runways) expect(extra).toBe(0);
      expect(warnings, warnings.join('\n')).toEqual([]);
    });
  }
});

test.describe('M1 InsetToBleed on /', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('tiles: one link, scoped, no reveal, image unchanged', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const tiles = page.locator('#work article');
    await expect(tiles).toHaveCount(3);
    for (const i of [0, 1, 2]) {
      const tile = tiles.nth(i);
      await expect(tile.locator('a')).toHaveCount(1);
      expect(await tile.getAttribute('data-reveal')).toBeNull();
      await expect(tile).toHaveAttribute('data-study', /^(hiring|benefits|brain)$/);
      await expect(tile.locator('[data-moment="inset-to-bleed"]')).toHaveCount(1);
    }
    await expect(tiles.nth(0).locator('img')).toHaveAttribute('fetchpriority', 'high');
  });

  test('scrubs from ≥75% visible to the full frame; body clips x', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    test.skip(!(await supportsTimelines(page)), 'engine without scroll timelines gets the static frame');

    expect(await visibleFraction(page, '#work article:nth-of-type(1) [data-moment]')).toBeGreaterThanOrEqual(0.75);

    const sel = '#work article:nth-of-type(2) [data-moment]';
    const { top, h, vh } = await page.evaluate((sel) => {
      const r = document.querySelector(sel)!.getBoundingClientRect();
      return { top: r.top + scrollY, h: r.height, vh: innerHeight };
    }, sel);
    await scrollToY(page, top - vh + 0.1 * h); // entry 10%
    expect(await visibleFraction(page, sel)).toBeLessThan(0.9);
    await scrollToY(page, top - vh + 0.55 * (vh + h)); // cover 55%
    expect(await visibleFraction(page, sel)).toBeGreaterThan(0.999);

    const body = await page.evaluate(() => ({
      overflowX: getComputedStyle(document.body).overflowX,
      fits: document.documentElement.scrollWidth === window.innerWidth,
    }));
    expect(body).toEqual({ overflowX: 'clip', fits: true });
  });

});

test.describe('CLS', () => {
  test.use({ reducedMotion: 'no-preference' });

  for (const route of ROUTES) {
    test(`${route}: CLS is 0 over load + a full chunked scroll`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'networkidle' });
      const cls = await page.evaluate(async () => {
        let total = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
            if (!e.hadRecentInput) total += e.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
        const step = innerHeight * 0.6;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
        return total;
      });
      expect(cls).toBe(0);
    });
  }
});

test.describe('M2 NumberHook count (when present)', () => {
  test.use({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });

  test('filled dots always equal the digit shown, while pinned', async ({ page }) => {
    await page.goto(BENEFITS, { waitUntil: 'networkidle' });
    test.skip((await page.locator('[data-moment="hook-count"]').count()) === 0, 'no count hook yet');
    test.skip(!(await supportsTimelines(page)), 'static frame only');
    const complete = await hookComplete(page);
    const { extra, vh } = await hookRunway(page);
    expect(Math.abs(extra - svh(hookScrub) * vh), `${hookScrub} runway`).toBeLessThanOrEqual(1);

    const r = await page.evaluate(() => {
      const el = document.querySelector('[data-moment="hook-count"]')!.getBoundingClientRect();
      return { top: el.top + scrollY, span: el.height - innerHeight };
    });
    const steps = await page
      .locator('[data-moment="hook-count"]')
      .evaluate((el) => Number(getComputedStyle(el).getPropertyValue('--q-steps')));
    for (let k = 0; k < steps; k++) {
      await scrollToY(page, r.top + ((complete * (k + 0.5)) / steps) * r.span);
      const s = await page.evaluate(() => {
        const strips = [...document.querySelectorAll('.quiet-hook-strip')];
        const ones = strips[strips.length - 1];
        const fs = parseFloat(getComputedStyle(ones).fontSize);
        // The strip moves up (m42 ≤ 0); abs() also avoids -0, which toBe() rejects.
        const index = Math.abs(Math.round(new DOMMatrix(getComputedStyle(ones).transform).m42 / fs));
        const filled = [...document.querySelectorAll('.quiet-dot[data-scrub]')].filter(
          (d) => Number(getComputedStyle(d, '::after').opacity) > 0.999,
        ).length;
        const stageTop = document
          .querySelector('[data-moment="hook-count"] .quiet-hook-stage')!
          .getBoundingClientRect().top;
        return { index, filled, stageTop };
      });
      // Strip index k shows `from + k`; scrubbed dots filled so far = k.
      expect(s.filled).toBe(s.index);
      expect(Math.abs(s.stageTop)).toBeLessThanOrEqual(1);
    }
  });
});

test.describe('M3 NumberHook timeline (when present)', () => {
  test.use({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });

  test('one ordered start → middle → end, rule fills by its range, stage holds', async ({ page }) => {
    await page.goto(HIRING, { waitUntil: 'networkidle' });
    const hook = page.locator('[data-moment="hook-timeline"]');
    test.skip((await hook.count()) === 0, 'no timeline hook yet');
    await expect(hook).toHaveCount(1);
    await expect(hook.locator('ol > li')).toHaveCount(3);
    await expect(hook.locator('.quiet-hook-rule')).toHaveCount(1);
    await expect(hook.locator('.quiet-hook-line-b')).toHaveCount(1);
    expect(await page.locator('[data-moment^="hook-"]').count()).toBe(1); // ≤1 hook per page
    test.skip(!(await supportsTimelines(page)), 'static frame only');

    const complete = await hookComplete(page);
    const { extra, vh } = await hookRunway(page);
    expect(Math.abs(extra - svh(hookScrub) * vh), `${hookScrub} runway`).toBeLessThanOrEqual(1);
    const r = await hook.evaluate((el) => {
      const b = el.getBoundingClientRect();
      return { top: b.top + scrollY, span: b.height - innerHeight };
    });
    const read = () =>
      page.evaluate(() => {
        const h = document.querySelector('[data-moment="hook-timeline"]')!;
        const rule = h.querySelector('.quiet-hook-rule')!;
        return {
          scaleX: new DOMMatrix(getComputedStyle(rule).transform).a,
          stageTop: h.querySelector('.quiet-hook-stage')!.getBoundingClientRect().top,
        };
      });
    await scrollToY(page, r.top + 0.02 * r.span);
    const early = await read();
    expect(early.scaleX).toBeLessThan(0.2);
    expect(Math.abs(early.stageTop)).toBeLessThanOrEqual(1);
    await scrollToY(page, r.top + ((complete + 1) / 2) * r.span); // inside the hold
    const held = await read();
    expect(held.scaleX).toBeGreaterThan(0.999);
    expect(Math.abs(held.stageTop)).toBeLessThanOrEqual(1);
  });
});

test.describe('NumberHook gate (35em tall, scales with the user font size)', () => {
  test.use({ reducedMotion: 'no-preference' });

  for (const route of STUDIES) {
    test(`${route}: no hook runway below 35em; content clear of the nav at 2× text`, async ({ page, browserName }) => {
      await page.setViewportSize({ width: 1440, height: 559 });
      await page.goto(route, { waitUntil: 'networkidle' });
      test.skip((await page.locator('[data-moment^="hook-"]').count()) === 0, 'no hook yet');
      expect((await hookRunway(page)).extra, '1440×559').toBe(0);

      // 1.4.4: a 32px default font size (the browser setting, which media-query
      // em follows) at 390×844 raises the gate to 1120px, so the hook doesn't pin.
      test.skip(browserName !== 'chromium', 'default font size is set through CDP');
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32 } });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route, { waitUntil: 'networkidle' });
      expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))).toBe(32);
      expect((await hookRunway(page)).extra, '390×844 @ 32px').toBe(0);

      // Scrolled so the hook sits just under the nav: its first line is below the 52px bar.
      const top = await page
        .locator('[data-moment^="hook-"]')
        .evaluate((el) => el.getBoundingClientRect().top + scrollY);
      await scrollToY(page, top - 52);
      const firstTop = await page
        .locator('[data-moment^="hook-"] .quiet-hook-stage p')
        .first()
        .evaluate((el) => el.getBoundingClientRect().top);
      expect(firstTop).toBeGreaterThanOrEqual(52);
    });
  }
});

test.describe('M4 / M5 PinnedFigure (when present)', () => {
  test.use({ reducedMotion: 'no-preference' });

  const runway = (page: Page) =>
    page.evaluate(() => {
      const pin = document.querySelector('.quiet-pin') as HTMLElement;
      const stage = pin.querySelector('.quiet-pin-stage') as HTMLElement;
      return { extra: pin.offsetHeight - stage.offsetHeight, vh: innerHeight };
    });

  for (const route of STUDIES) {
    test.describe(route, () => {
      test(`no runway below ${pinMinWidth}×${pinMinHeight}`, async ({ page }) => {
        for (const viewport of [
          { width: pinMinWidth - 1, height: 900 },
          { width: 1440, height: pinMinHeight - 1 },
        ]) {
          await page.setViewportSize(viewport);
          await page.goto(route, { waitUntil: 'networkidle' });
          test.skip((await page.locator('.quiet-pin').count()) === 0, 'no PinnedFigure yet');
          expect((await runway(page)).extra, `${viewport.width}×${viewport.height}`).toBe(0);
        }
      });

      test(`pinned at 1440×900: ${pinScrub} runway, stage holds, transform-only`, async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(route, { waitUntil: 'networkidle' });
        test.skip((await page.locator('.quiet-pin').count()) === 0, 'no PinnedFigure yet');
        test.skip(!(await supportsTimelines(page)), 'static frame only');

        const { extra, vh } = await runway(page);
        expect(Math.abs(extra - svh(pinScrub) * vh)).toBeLessThanOrEqual(1);

        const top = await page.locator('.quiet-pin').evaluate((el) => el.getBoundingClientRect().top + scrollY);
        for (const f of [0.05, 0.5, 0.95]) {
          await scrollToY(page, top + f * extra);
          const stageTop = await page
            .locator('.quiet-pin-stage')
            .evaluate((el) => el.getBoundingClientRect().top);
          expect(Math.abs(stageTop), `at ${f}`).toBeLessThanOrEqual(1);
        }

        const props = await page.evaluate(() =>
          document
            .getAnimations()
            .filter((a) => (a.effect as KeyframeEffect)?.target?.closest('.quiet-pin'))
            .map((a) => ({
              props: [
                ...new Set(
                  (a.effect as KeyframeEffect)
                    .getKeyframes()
                    .flatMap((k) => Object.keys(k))
                    .filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)),
                ),
              ],
            })),
        );
        expect(props.length).toBeGreaterThan(0);
        for (const a of props) expect(a.props).toEqual(['transform']);
      });

      for (const viewport of [
        { width: pinMinWidth, height: pinMinHeight },
        { width: 1280, height: 720 },
        { width: 1366, height: 768 },
      ]) {
        test(`caption on the frame edge, stage fits at ${viewport.width}×${viewport.height}`, async ({ page }) => {
          await page.setViewportSize(viewport);
          await page.goto(route, { waitUntil: 'networkidle' });
          test.skip((await page.locator('.quiet-pin figcaption').count()) === 0, 'no captioned PinnedFigure yet');
          const top = await page.locator('.quiet-pin').evaluate((el) => el.getBoundingClientRect().top + scrollY);
          await scrollToY(page, top + 10);
          const g = await page.evaluate(() => {
            const frame = document.querySelector('.quiet-pin-frame') as HTMLElement;
            const box = (frame.firstElementChild as HTMLElement).getBoundingClientRect(); // plate or image frame
            const cap = frame.querySelector('figcaption')!.getBoundingClientRect();
            return { box: box.left, cap: cap.left, capBottom: cap.bottom, vh: innerHeight };
          });
          expect(Math.abs(g.cap - g.box)).toBeLessThanOrEqual(1);
          expect(g.capBottom).toBeLessThanOrEqual(g.vh);
        });
      }
    });
  }
});

test.describe('no odometer digits in the DOM, no "96 live" claims in the HTML', () => {
  for (const route of ROUTES) {
    test(route, async ({ page, request }) => {
      const html = await (await request.get(route)).text();
      expect(html).not.toMatch(/96 countries (are )?live|live in (all )?96|launched in 96/i);

      await page.goto(route, { waitUntil: 'networkidle' });
      const dom = await page.evaluate(() => ({
        odometerText: [...document.querySelectorAll('.quiet-hook-odometer')].map((el) => el.textContent),
        stripChildren: [...document.querySelectorAll('.quiet-hook-strip')].reduce((n, el) => n + el.childNodes.length, 0),
      }));
      for (const text of dom.odometerText) expect(text).toBe('');
      expect(dom.stripChildren).toBe(0);
    });
  }
});
