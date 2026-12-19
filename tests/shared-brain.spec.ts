import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const route = "/work/building-a-shared-brain";
const widths = [320, 390, 734, 735, 1068, 1069, 1440];

test("draft keeps its noindex metadata and original social image", async ({ page }) => {
  await page.goto(route);
  await expect(page).toHaveTitle("Building a shared brain — Tommy Truong");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${route}$`));
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.locator('meta[name="googlebot"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", new RegExp(`${route}$`));
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toContain("shared-brain-social");
  const imagePath = new URL(image!, page.url()).pathname;
  expect((await page.request.get(imagePath)).ok()).toBe(true);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    "content",
    "A hand-drawn illustration of a shared knowledge hub and its related repositories.",
  );
  await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute(
    "content",
    "A hand-drawn illustration of a shared knowledge hub and its related repositories.",
  );
});

test("opening and outcome state only approved facts", async ({ page }) => {
  await page.goto(route);
  const article = page.locator("article");
  await expect(article.locator("h1")).toHaveText("A shared design practice starts with trustworthy references.");
  await expect(article).toContainText("Four other designers use one shared prototype daily.");
  await expect(article).toContainText(
    "I was its sole lead for architecture, development, documentation, and onboarding.",
  );
  await expect(article).toContainText("Initial system established in one month, then improved over six months.");
  await expect(article).toContainText(
    "By observation, it seems faster; time saved and defect impact remain unmeasured.",
  );

  // This checks the draft copy only; the shared layout's Person JSON-LD remains outside this route.
  const visibleCopy = await article.innerText();
  expect(visibleCopy).not.toMatch(/\b(Cisco|Dexter|Einstein|Atmosphere)\b/i);
  expect(await article.locator("img").count()).toBe(0);
  await expect(article.locator("figure[aria-labelledby='team-caption']")).toContainText("One shared prototype, used daily.");
});

test("incident and response describe the metadata failure and reference-based decision", async ({ page }) => {
  await page.goto(route);
  const article = page.locator("article");
  for (const fact of [
    "Figma’s frame exceeded its context limit",
    "Sparse metadata omitted design, copy, and assets",
    "Treating it as reference",
    "invented a hero, statistic card, and content cards",
    "an implementation error, not a styling mismatch",
    "inspect visible child regions",
    "retrieve full design context in batches",
    "Build from references",
    "compare live screenshots for order, grids, copy, and assets",
    "A green build confirms code builds, not that the design matches.",
  ]) {
    await expect(article).toContainText(fact);
  }

  for (const label of [
    "Oversized Figma frame",
    "Sparse metadata",
    "Invented interface",
    "Inspect metadata",
    "Retrieve full context",
    "Build from references",
    "Compare structure",
  ]) {
    await expect(article.getByText(label, { exact: true }).first()).toBeVisible();
    expect(await article.getByRole("heading", { name: label, exact: true }).count()).toBe(0);
  }
  await expect(article.locator("figure h3")).toHaveCount(0);
  await expect(article.locator("figure[aria-labelledby='incident-caption']")).toContainText(
    "Failure sequence.",
  );
  await expect(article.locator("figure[aria-labelledby='reference-caption']")).toContainText(
    "Reference check.",
  );
  expect(await article.locator("figure").count()).toBe(4);
});

test("human direction, full preflight, scoped follow-up, and accessibility stay distinct", async ({ page }) => {
  await page.goto(route);
  const article = page.locator("article");
  await expect(article).toContainText("People set direction, approve plans, and resolve conflicts.");
  await expect(article).toContainText("they do not approve it.");
  await expect(article).toContainText("Full Preflight is a separate, broad review");
  await expect(article).toContainText("Routine follow-up is a focused Design Reviewer audit");
  await expect(article).toContainText("Design Taste is optional.");
  await expect(article).toContainText("Accessibility is a scoped visual pass, not blanket certification.");
  await expect(article).toContainText("Add motion and responsive checks when relevant.");

  const diagram = article.locator("figure[aria-labelledby='workflow-caption']");
  await expect(diagram.getByText("Human direction and approval", { exact: true })).toBeVisible();
  await expect(diagram.locator("ol > li")).toHaveText(["Prepare", "Build", "Review", "Improve"]);
  await expect(diagram).toContainText("Return to Build after review.");
});

test("team context appears in the first desktop viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(route);

  const figureFits = await page.locator("article figure").first().evaluate(
    (element) => element.getBoundingClientRect().bottom <= window.innerHeight,
  );
  expect(figureFits).toBe(true);
});

test("all approved story content is present and readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    const article = page.locator("article");
    await expect(article.locator("h1")).toHaveCount(1);
    await expect(article.locator("h2")).toHaveCount(4);
    await expect(article.locator("figure")).toHaveCount(4);
    await expect(article.locator("figure figcaption")).toHaveCount(4);
    await expect(article.getByText("A green build confirms code builds, not that the design matches.", { exact: true })).toBeVisible();
    await expect(article.locator("p").filter({ hasText: "Accessibility is a scoped visual pass, not blanket certification." })).toBeVisible();

    const revealStyles = await article.locator("[data-reveal]").evaluateAll((elements) =>
      elements.map((element) => ({
        opacity: getComputedStyle(element).opacity,
        transform: getComputedStyle(element).transform,
      })),
    );
    expect(revealStyles).toHaveLength(3);
    expect(revealStyles.every(({ opacity, transform }) => opacity === "1" && transform === "none")).toBe(true);

    for (const label of [
      "Four other designers",
      "One shared prototype",
      "Oversized Figma frame",
      "Sparse metadata",
      "Invented interface",
      "Inspect metadata",
      "Retrieve full context",
      "Build from references",
      "Compare structure",
      "Human direction and approval",
      "Prepare",
      "Build",
      "Review",
      "Improve",
    ]) {
      await expect(article.getByText(label, { exact: true }).first()).toBeVisible();
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const figure of await article.locator("figure").all()) {
      await expect(figure.locator("figcaption")).toBeVisible();
      expect(await figure.locator("svg:not([aria-hidden=true]), svg[tabindex]").count()).toBe(0);
    }
  }

  await context.close();
});

test("reduced motion leaves all diagrams visible without scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route);
  const reveals = page.locator("article [data-reveal]");
  await expect(reveals).toHaveCount(3);
  for (const reveal of await reveals.all()) {
    await expect(reveal).toHaveCSS("opacity", "1");
    await expect.poll(() => reveal.evaluate((element) => {
      const transform = getComputedStyle(element).transform;
      return transform === "none" || new DOMMatrixReadOnly(transform).m42 === 0;
    })).toBe(true);
  }
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("route has no automated accessibility violations in the requested scope", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route);
  await expect(page.locator("#human-direction")).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("skip link moves keyboard focus into the draft article", async ({ page, browserName }) => {
  await page.goto(route);
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("step lists keep list semantics and the review loop is available as text", async ({ page }) => {
  await page.goto(route);
  const lists = page.locator("article figure ol");
  await expect(lists).toHaveCount(3);
  for (const list of await lists.all()) {
    await expect(list).toHaveAttribute("role", "list");
  }
  await expect(page.locator("article figure ul")).toHaveAttribute("role", "list");
  await expect(page.locator("figure[aria-labelledby='workflow-caption']")).toContainText(
    "Return to Build after review.",
  );
});

test("review loop stays visible and legible on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route);
  const diagram = page.locator("figure[aria-labelledby='workflow-caption']");
  await expect(diagram.getByText("Return to Build after review.")).toBeVisible();
  const loop = diagram.getByTestId("workflow-loop");
  await expect(loop).toBeVisible();
  const box = await loop.boundingBox();
  expect(box!.width).toBeGreaterThan(250);
  expect(box!.height).toBeGreaterThan(30);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("diagram text meets contrast minimums", async ({ page }) => {
  await page.goto(route);
  const failures = await page.evaluate(() => {
    const parse = (value: string): [number, number, number, number] | null => {
      const m = value.match(/^rgba?\(([^)]+)\)$/) ?? value.match(/^color\(srgb ([^)]+)\)$/);
      if (!m) return null;
      const parts = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      const scale = value.startsWith("color(") ? 255 : 1;
      return [parts[0] * scale, parts[1] * scale, parts[2] * scale, parts[3] ?? 1];
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const background = (el: Element): number[] => {
      for (let node: Element | null = el; node; node = node.parentElement) {
        const c = parse(getComputedStyle(node).backgroundColor);
        if (c && c[3] > 0.99) return c;
      }
      return [255, 255, 255, 1];
    };
    const out: string[] = [];
    document.querySelectorAll("article figure").forEach((figure) => {
      const walker = document.createTreeWalker(figure, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement!;
        if (!n.textContent!.trim()) continue;
        const style = getComputedStyle(el);
        const fg = parse(style.color)!;
        const bg = background(el);
        const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
        const ratio = (a + 0.05) / (b + 0.05);
        const min = parseFloat(style.fontSize) <= 14.5 ? 7 : 4.5;
        if (ratio < min) out.push(`${n.textContent!.trim()} ${ratio.toFixed(2)} < ${min}`);
      }
    });
    return out;
  });
  expect(failures).toEqual([]);
});
