import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { expect, test, type Page } from "@playwright/test";

import { t } from "../../src/i18n.ts";
import { SCREEN_INFO } from "../../src/screens/screens.ts";
import { SCREENS } from "../../src/state/address.ts";

const distDir = path.resolve(import.meta.dirname, "../../dist");
// The product: the copy at the project root, which GitHub Pages serves.
const publishedPath = path.resolve(import.meta.dirname, "../../../index.html");
const indexUrl = pathToFileURL(publishedPath).href;

test("the build is a single self-contained file under its ceiling, published at the project root", () => {
  expect(fs.readdirSync(distDir)).toEqual(["app.html"]);
  const html = fs.readFileSync(publishedPath, "utf8");
  expect(html).toBe(fs.readFileSync(path.join(distDir, "app.html"), "utf8"));
  expect(html).not.toMatch(/<script[^>]+\bsrc=/i);
  expect(html).not.toMatch(/<link[^>]+\bhref=/i);
  expect(fs.statSync(publishedPath).size).toBeLessThanOrEqual(14 * 1048576);
});

/** Opens an address with the network off and records external requests and errors. */
async function open(page: Page, hash: string) {
  const problems: string[] = [];
  page.on("request", (request) => {
    if (!/^(file|data|blob):/.test(request.url())) problems.push(`request ${request.url()}`);
  });
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`console ${message.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`error ${error.message}`));
  await page.goto(`${indexUrl}${hash}`);
  await expect(page.locator("body")).toHaveAttribute("data-ready", "1");
  return problems;
}

const noHorizontalScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test.describe("opened from file:// with the network off, at 1920×1080", () => {
  test.use({ offline: true, viewport: { width: 1920, height: 1080 } });

  const LANGUAGE = { en: "English", es: "Spanish", pt: "Portuguese" } as const;
  const HTML = { en: "en", es: "es", pt: "pt-BR" } as const;
  for (const lang of ["en", "es", "pt"] as const) {
    test(`every screen opens in ${LANGUAGE[lang]}`, async ({ page }, info) => {
      // Eleven screens, each drawn and photographed: room on a slow machine.
      test.setTimeout(90_000);
      const problems = await open(page, `#/${lang}`);
      await expect(page.locator("html")).toHaveAttribute("lang", HTML[lang]);
      for (const screen of SCREENS) {
        await page.goto(`${indexUrl}#/${lang}/${screen}`);
        const name = SCREEN_INFO[screen].name[lang];
        // The essay's heading is its title; the menu names the screen.
        await expect(page.locator("main h1")).toHaveText(screen === "essay" ? t(lang, "esTitle") : name);
        await expect(page.locator(".menu a[aria-current=page]")).toHaveText(name);
        expect(await noHorizontalScroll(page), `${screen} scrolls sideways`).toBe(true);
        await page.screenshot({ path: info.outputPath(`${lang}-${screen}.png`) });
      }
      await page.goto(`${indexUrl}#/${lang}/work/nineteen-eighty-four`);
      await expect(page.locator(".panel")).toBeVisible();
      await page.screenshot({ path: info.outputPath(`${lang}-work.png`) });
      expect(problems).toEqual([]);
    });
  }

  test("the embedded fonts are in before the page draws", async ({ page }) => {
    await open(page, "#/en/work/frankenstein");
    const faces = ["400 15px Poppins", "italic 400 15px Poppins", "700 15px Poppins", '300 15px "Barlow Semi Condensed"', '700 15px "Barlow Semi Condensed"', "400 16px Literata", "600 36px Literata", "italic 400 16px Literata"];
    const loaded = await page.evaluate((list) => list.map((f) => document.fonts.check(f)), faces);
    expect(loaded).toEqual(faces.map(() => true));
    const families = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")));
    expect(new Set(families)).toEqual(new Set(["Poppins", "Barlow Semi Condensed", "Literata"]));
  });

  test("search selects a work; the panel moves, switches language and closes", async ({ page }) => {
    const problems = await open(page, "#/en/timeline");
    await page.getByRole("combobox").fill("frankenst");
    await page.getByRole("option").first().click();
    await expect(page).toHaveURL(/#\/en\/timeline\?sel=frankenstein$/);
    await expect(page.locator("#work-title")).toHaveText("Frankenstein; or, The Modern Prometheus");
    await expect(page.locator(".panel")).toContainText("Premise");
    await expect(page.locator(".menu a[aria-current=page]").first()).toHaveText("Timeline");

    // The switch reads EN · ES · PT, each language by its own name.
    await expect(page.locator(".lang a")).toHaveText(["EN", "ES", "PT"]);
    await page.getByRole("link", { name: "Español", exact: true }).click();
    await expect(page).toHaveURL(/#\/es\/timeline\?sel=frankenstein$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator(".panel")).toContainText("Premisa");
    await page.getByRole("link", { name: "Português", exact: true }).click();
    await expect(page).toHaveURL(/#\/pt\/timeline\?sel=frankenstein$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#work-title")).toHaveText("Frankenstein, ou o Prometeu moderno");
    await expect(page.locator(".panel")).toContainText("Premissa");

    await page.keyboard.press("ArrowRight");
    await expect(page).not.toHaveURL(/sel=frankenstein/);
    await page.keyboard.press("ArrowLeft");
    await expect(page).toHaveURL(/sel=frankenstein$/);
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/#\/pt\/timeline$/);
    await expect(page.locator(".panel")).toHaveCount(0);
    // The focus goes back to where the work was chosen.
    await expect(page.getByRole("combobox")).toBeFocused();
    expect(problems).toEqual([]);
  });

  test("search folds letters with their own marks", async ({ page }) => {
    await open(page, "#/en/timeline");
    await page.getByRole("combobox").fill("stanislaw lem");
    await expect(page.getByRole("option").first()).toContainText("Stanisław Lem");
  });

  test("a spoiler shown for one work stays hidden on the next", async ({ page }) => {
    await open(page, "#/en/work/nineteen-eighty-four");
    await page.locator(".ax.sp").getByRole("button", { name: "Show" }).click();
    await expect(page.locator(".ax.sp")).toHaveCount(0);
    await page.goto(`${indexUrl}#/en/timeline?sel=frankenstein`);
    await expect(page.locator("#work-title")).toHaveText("Frankenstein; or, The Modern Prometheus");
    await expect(page.locator(".ax.sp")).toHaveCount(1);
  });

  test("filters narrow the count, live in the address and come back from it", async ({ page }) => {
    await open(page, "#/en/catalog");
    await expect(page.locator(".cnt b")).toHaveText("935");
    await page.getByRole("button", { name: "Filters" }).click();
    await page.getByRole("button", { name: "Core", exact: true }).click();
    await expect(page).toHaveURL(/#\/en\/catalog\?lv=core$/);
    const core = Number(await page.locator(".cnt b").textContent());
    expect(core).toBeGreaterThan(0);
    expect(core).toBeLessThan(935);
    await page.goto("about:blank");
    await page.goto(`${indexUrl}#/en/catalog?lv=core&w=1`);
    await expect(page.locator("body")).toHaveAttribute("data-ready", "1");
    await page.getByRole("button", { name: /^Filters/ }).click();
    await expect(page.getByRole("button", { name: "Core", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "A woman among the authors" })).toHaveAttribute("aria-pressed", "true");
    expect(Number(await page.locator(".cnt b").textContent())).toBeLessThan(core);
  });

  test("covers are AVIF images the browser decodes", async ({ page }) => {
    await open(page, "#/en/work/frankenstein");
    const img = page.locator(".whead figure img");
    await expect(img).toHaveAttribute("src", /^data:image\/avif;base64,/);
    expect(await img.evaluate((el: HTMLImageElement) => el.decode().then(() => el.naturalWidth))).toBeGreaterThan(0);
  });

  test("titles in other scripts carry their language and direction", async ({ page }) => {
    await open(page, "#/en/work/the-three-body-problem");
    await expect(page.locator(".orig bdi")).toHaveAttribute("lang", "zh-Hans");
    await page.goto(`${indexUrl}#/en/work/journey-to-the-land-of-israel`);
    await expect(page.locator(".orig bdi")).toHaveAttribute("lang", "he");
    await expect(page.locator(".orig bdi")).toHaveAttribute("dir", "rtl");
    // A work known only by its original title shows it in its own script, with the transliteration.
    await page.goto(`${indexUrl}#/en/work/kirikirijin`);
    await expect(page.locator("#work-title bdi")).toHaveAttribute("lang", "ja");
    await expect(page.locator(".orig")).toHaveText("Kirikirijin");
  });

  test("the panel lists the subgenres below the movements, each with its definition", async ({ page }) => {
    await open(page, "#/en/work/the-man-in-the-high-castle");
    const labels = page.locator(".kv dt");
    const texts = await labels.allTextContents();
    expect(texts).toContain("Subgenres");
    if (texts.includes("Movements")) expect(texts.indexOf("Subgenres")).toBe(texts.indexOf("Movements") + 1);
    const value = page.locator(".kv dt", { hasText: "Subgenres" }).locator("xpath=following-sibling::dd[1]");
    await expect(value.locator(".tipd", { hasText: "Alternate history" })).toHaveAttribute("data-tip", /^Alternate history\|A history that parted from ours.*\|From the novum code/);
  });

  test("spoilers stay hidden until the reader shows them", async ({ page }) => {
    await open(page, "#/en/work/nineteen-eighty-four");
    await expect(page.locator(".ax.sp")).toHaveCount(1);
    // Beside the panel the timeline is narrow, and its view controls wait in the Filters panel.
    await page.getByRole("button", { name: /^Filters/ }).click();
    await page.getByRole("button", { name: "shown", exact: true }).click();
    await expect(page.locator(".ax.sp")).toHaveCount(0);
  });

  test("the work entry of the menu waits for a selection", async ({ page }) => {
    await open(page, "#/en/timeline");
    await expect(page.locator(".menu span[aria-disabled=true]")).toHaveText(/^Work/);
  });

  test("a screen chosen in the menu closes the panel", async ({ page }) => {
    await open(page, "#/en/timeline?sel=frankenstein");
    await expect(page.locator(".panel")).toHaveCount(1);
    await page.locator(".menu").getByRole("link", { name: "Stance", exact: true }).click();
    await expect(page).toHaveURL(/#\/en\/stance$/);
    await expect(page.locator(".panel")).toHaveCount(0);
  });
});

test.describe("the timeline", () => {
  test.use({ offline: true, viewport: { width: 1920, height: 1080 } });
  const dots = (page: Page) => page.locator("svg.tl-svg circle[data-w]");
  const centre = async (page: Page, id: string) => {
    const b = (await page.locator(`svg.tl-svg circle[data-w="${id}"]`).boundingBox())!;
    return [b.x + b.width / 2, b.y + b.height / 2] as const;
  };

  test("draws every work, names it on hover and selects it with a click", async ({ page }) => {
    const problems = await open(page, "#/en/timeline");
    await expect(dots(page)).toHaveCount(935);
    const [x, y] = await centre(page, "nineteen-eighty-four");
    await page.mouse.move(x, y);
    await expect(page.locator(".tip")).toContainText("Nineteen Eighty-Four");
    await page.mouse.click(x, y);
    await expect(page).toHaveURL(/#\/en\/timeline\?sel=nineteen-eighty-four$/);
    await expect(page.locator("#work-title")).toHaveText("Nineteen Eighty-Four");
    // Beside the panel the timeline narrows and keeps every work.
    await expect(dots(page)).toHaveCount(935);
    expect(problems).toEqual([]);
  });

  test("a drag across the works per year chooses a range; a double-click shows every year again", async ({ page }) => {
    await open(page, "#/en/timeline");
    const b = (await page.locator("svg.tl-svg").boundingBox())!;
    const y = b.y + 40;
    await page.mouse.move(b.x + 1100, y);
    await page.mouse.down();
    await page.mouse.move(b.x + 1300, y, { steps: 6 });
    await page.mouse.up();
    await expect(page).toHaveURL(/#\/en\/timeline\?y=\d{4}-\d{4}$/);
    const inRange = await dots(page).count();
    expect(inRange).toBeGreaterThan(20);
    expect(inRange).toBeLessThan(935);
    await expect(page.locator(".tl-cnt b")).toHaveText(String(inRange));
    await page.mouse.dblclick(b.x + 1200, y);
    await expect(page).toHaveURL(/#\/en\/timeline$/);
    await expect(dots(page)).toHaveCount(935);
  });

  test("lanes by tradition, filtered works only, folded series and the data table", async ({ page }) => {
    // With no filter on, the switch says it has nothing to hide.
    await open(page, "#/en/timeline");
    await page.getByRole("button", { name: "filtered works" }).click({ force: true });
    await expect(page.locator(".ctl-hint.on")).toHaveText(/No filter is on/);
    await expect(dots(page)).toHaveCount(935);
    // With one, the chart can drop the works that do not pass instead of dimming them.
    await page.goto(`${indexUrl}#/en/timeline?lv=core`);
    const passing = Number(await page.locator(".tl-cnt b").textContent());
    await page.getByRole("button", { name: "filtered works" }).click();
    await expect(dots(page)).toHaveCount(passing);
    await page.getByRole("button", { name: "all works" }).click();
    await expect(dots(page)).toHaveCount(935);
    // Only the filtered works: the lanes without one leave, and the years close on theirs.
    await page.goto(`${indexUrl}#/en/timeline?sg=cyberpunk`);
    const lane = page.locator("svg.tl-svg text", { hasText: "Time, reality" });
    const tick1850 = page.locator("svg.tl-svg text", { hasText: /^1850$/ });
    await expect(lane).toHaveCount(1);
    expect(await tick1850.count()).toBeGreaterThan(0);
    await page.getByRole("button", { name: "filtered works" }).click();
    await expect(lane).toHaveCount(0);
    await expect(tick1850).toHaveCount(0);
    await page.goto(`${indexUrl}#/en/timeline`);

    await page.getByRole("button", { name: "tradition", exact: true }).click();
    await expect(page).toHaveURL(/by=tradition/);
    await expect(page.locator("svg.tl-svg text", { hasText: "Anglophone" })).toHaveCount(1);

    await page.getByRole("button", { name: "Fold series" }).click();
    expect(await dots(page).count()).toBeLessThan(935);
    await page.getByRole("button", { name: "Fold series" }).click();

    await page.getByRole("button", { name: "Data table" }).click();
    await expect(page.locator(".dtab tbody tr")).toHaveCount(935);
    await page.locator(".dtab a", { hasText: "Frankenstein" }).first().click();
    await expect(page).toHaveURL(/sel=frankenstein/);
  });

  test("the Filters panel stays open while it changes the chart, and Esc closes only it", async ({ page }) => {
    // At 1,366 px the timeline beside the panel has 400 px, and its row folds all the way.
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, "#/en/timeline?sel=nineteen-eighty-four");
    const filters = page.getByRole("button", { name: /^Filters/ });
    await filters.click();
    const panel = page.locator(".fpanel");
    await panel.getByRole("button", { name: "Core", exact: true }).click();
    await expect(page).toHaveURL(/lv=core/);
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("button", { name: "Core", exact: true })).toBeFocused();
    // Beside the panel the row folds, and what left it waits in the Filters panel.
    await expect(panel.getByRole("button", { name: "filtered works" })).toBeVisible();
    await expect(panel.getByRole("button", { name: "Data table" })).toBeVisible();
    await panel.getByRole("button", { name: /^Dystopia/ }).click();
    await expect(page).toHaveURL(/sg=dystopia/);
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
    await expect(page.locator(".panel")).toHaveCount(1);
    await expect(filters).toBeFocused();
  });

  test("the data table lists the works that pass, and the events, eras and mix", async ({ page }) => {
    await open(page, "#/en/timeline?lv=core");
    const passing = Number(await page.locator(".tl-cnt b").textContent());
    await page.getByRole("button", { name: "Data table" }).click();
    await expect(page.locator(".dtab tbody tr")).toHaveCount(passing);
    await page.locator(".dtab-parts").getByRole("button", { name: "Events" }).click();
    await expect(page.locator(".dtab tbody tr")).toHaveCount(92);
    await page.locator(".dtab-parts").getByRole("button", { name: "Novum mix" }).click();
    expect(await page.locator(".dtab tbody tr").count()).toBeGreaterThan(100);
    // The button that opened the table leads back to the chart.
    await page.getByRole("button", { name: "Chart", exact: true }).click();
    await expect(page.locator(".dtab")).toHaveCount(0);
    await expect(page.locator("svg.tl-svg circle[data-w]")).toHaveCount(935);
  });

  test("a drag that ends over the lanes selects nothing; All years clears the range", async ({ page }) => {
    await open(page, "#/en/timeline");
    const b = (await page.locator("svg.tl-svg").boundingBox())!;
    await page.mouse.move(b.x + 1100, b.y + 40);
    await page.mouse.down();
    await page.mouse.move(b.x + 1300, b.y + 400, { steps: 6 });
    await page.mouse.up();
    await expect(page).toHaveURL(/#\/en\/timeline\?y=\d{4}-\d{4}$/);
    await page.getByRole("button", { name: "All years" }).click();
    await expect(page).toHaveURL(/#\/en\/timeline$/);
  });
});

test.describe("the catalog, the theme river and the stance", () => {
  test.use({ offline: true, viewport: { width: 1920, height: 1080 } });

  test("the catalog sorts by any column, keeps the horizon hidden, follows the search and selects a row", async ({ page }) => {
    const problems = await open(page, "#/en/catalog");
    const rows = page.locator(".ctab tbody tr");
    await expect(rows).toHaveCount(935);
    await expect(rows.first().locator("th a")).toHaveText("A True Story");
    const head = page.locator(".ctab thead");
    await head.getByRole("button", { name: "Year", exact: true }).click();
    await expect(page.locator(".ctab th[aria-sort=descending]")).toHaveText(/Year/);
    expect(Number(await rows.first().locator("td.n").textContent())).toBeGreaterThanOrEqual(2020);
    // A hidden horizon is hatched, and sorting by it would tell the endings by their order.
    await expect(head.getByRole("button", { name: "Horizon" })).toHaveCount(0);
    await expect(rows.first().locator(".stv.hatch")).toHaveCount(1);
    await page.getByRole("combobox").fill("wells");
    await expect(page).toHaveURL(/q=wells/);
    await page.keyboard.press("Escape");
    const hits = await rows.count();
    expect(hits).toBeGreaterThan(5);
    expect(hits).toBeLessThan(60);
    await rows.first().locator("td").nth(1).click();
    await expect(page).toHaveURL(/sel=/);
    expect(problems).toEqual([]);
  });

  test("the search leads to every match in the catalog", async ({ page }) => {
    await open(page, "#/en/timeline");
    await page.getByRole("combobox").fill("asimov");
    await page.getByRole("button", { name: /in the catalog/ }).click();
    await expect(page).toHaveURL(/#\/en\/catalog\?q=asimov$/);
    expect(await page.locator(".ctab tbody tr").count()).toBeGreaterThan(3);
  });

  test("the theme river: a band lists its works, a group opens into its codes, and the table", async ({ page }) => {
    const problems = await open(page, "#/en/river");
    await expect(page.locator(".rv-svg path[data-g]")).toHaveCount(7);
    const b = (await page.locator('.rv-svg path[data-g="social-orders"]').boundingBox())!;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await expect(page.locator(".wlist ol li").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".wlist")).toHaveCount(0);
    await page.getByRole("button", { name: "Space and contact", exact: true }).click();
    await expect(page).toHaveURL(/#\/en\/river\/space-contact$/);
    expect(await page.locator(".rv-det .lbl").count()).toBeGreaterThan(3);
    await page.getByRole("button", { name: "Data table" }).click();
    await expect(page.locator(".rv-table tbody tr").first()).toBeVisible();
    // The table is the keyboard's way to the works behind a band; the focus comes back to it.
    const count = page.locator(".rv-table .lnk").nth(200);
    await count.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(count).toBeFocused();
    await page.getByRole("button", { name: "Chart", exact: true }).click();
    await expect(page.locator(".rv-table")).toHaveCount(0);
    expect(problems).toEqual([]);
  });

  test("the theme river follows the filters, without the whole corpus's trends", async ({ page }) => {
    const problems = await open(page, "#/en/river/minds-machines");
    const bars = async () => (await page.locator(".rv-svg text.rv-n").allTextContents()).map(Number);
    expect(Math.max(...(await bars()))).toBeGreaterThan(33);
    await expect(page.locator(".rv-det .lbl").filter({ hasText: "points a decade" }).first()).toBeVisible();
    await page.goto(`${indexUrl}#/en/river/minds-machines?t=japanese`);
    await expect(page.locator(".rv-head")).toContainText("Filtered");
    await expect(page.locator(".cnt b")).toHaveText("33");
    // The bars count the works that pass, and the trends found over the whole corpus are gone.
    expect(Math.max(...(await bars()))).toBeLessThanOrEqual(33);
    await expect(page.locator(".rv-det .lbl").filter({ hasText: "points a decade" })).toHaveCount(0);
    expect(problems).toEqual([]);
  });

  test("the home page: what the map is for, and a block for each screen", async ({ page }) => {
    const problems = await open(page, "");
    await expect(page.locator("main h1")).toHaveText(/^Science fiction map$/i);
    await expect(page).toHaveTitle("Science Fiction Map");
    await expect(page.locator(".hm-lead")).toHaveText(/^How the ideas of literary science fiction emerged/);
    await expect(page.locator(".hm-card")).toHaveCount(11);
    await expect(page.locator(".hm-card svg.hm-icon")).toHaveCount(11);
    // The essay has its line under the name, not a block.
    await expect(page.locator(".hm-essay")).toHaveText(/^Essay: Centuries Imagining Tomorrow/);
    await expect(page.locator(".hm-essay")).toHaveAttribute("href", "#/en/essay");
    // The logo on the page, beside the name in the header, and as the favicon, drawn in the page.
    await expect(page.locator("svg.hm-logo")).toBeVisible();
    await expect(page.locator(".mark svg")).toBeVisible();
    expect(await page.evaluate(() => document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.href.startsWith("data:image/svg+xml"))).toBe(true);
    // It fits the window at 1920 × 1080, with no scroll either way, and on a laptop's screen at 125%.
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight)).toBe(true);
    expect(await noHorizontalScroll(page)).toBe(true);
    await page.setViewportSize({ width: 1536, height: 675 });
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight)).toBe(true);
    await page.setViewportSize({ width: 1920, height: 1080 });
    const main = page.locator("main");
    await main.getByRole("link", { name: /^Gaps/ }).click();
    await expect(page).toHaveURL(/#\/en\/gaps$/);
    await page.locator(".mark").click();
    await expect(page).toHaveURL(/#\/en$/);
    // The work's block, which has no screen, leads to the search.
    await main.getByRole("button", { name: /^Work/ }).click();
    await expect(page.getByRole("combobox")).toBeFocused();
    // A block keeps the filters; the name in the header clears them.
    await page.goto(`${indexUrl}#/pt?lv=core`);
    await expect(page.locator("main h1")).toHaveText(/^Mapa da ficção científica$/i);
    await expect(main.getByRole("link", { name: /^Postura/ })).toHaveAttribute("href", "#/pt/stance?lv=core");
    await expect(page.locator(".mark")).toHaveAttribute("href", "#/pt");
    expect(problems).toEqual([]);
  });

  test("traditions: the share of works by a woman over time", async ({ page }) => {
    const problems = await open(page, "#/en/traditions/women");
    const sec = page.locator(".td-sec").filter({ hasText: "Over time" });
    await expect(sec).toContainText("All the years: 17%, 160 of 935 works");
    await expect(sec.locator("svg rect[data-tip]").first()).toBeAttached();
    await sec.getByRole("button", { name: "Data table" }).click();
    const rows = sec.locator("tbody tr");
    expect(await rows.count()).toBeGreaterThan(40);
    // A window's works by a woman open as a list of as many works.
    const row = rows.filter({ hasText: "1975–1994" });
    const k = Number(await row.locator("button").textContent());
    await row.locator("button").click();
    await expect(page.locator(".wlist ol li")).toHaveCount(k);
    await page.keyboard.press("Escape");
    // Under the filter "a woman among the authors" the share would be all of them: a line says so.
    await page.goto(`${indexUrl}#/en/traditions/women?w=1`);
    await expect(page.locator("main")).toContainText("every work has one");
    await expect(page.locator(".td-time")).toHaveCount(0);
    expect(problems).toEqual([]);
  });

  test("the stance opens on all the works: the three axes by period, the axis only by theme", async ({ page }) => {
    const problems = await open(page, "#/en/stance");
    const chart = page.locator(".st-all svg[role=group]");
    await expect(chart).toBeVisible();
    await expect(chart.locator("path")).toHaveCount(3);
    await expect(page.getByRole("group", { name: "Axis" })).toHaveCount(0);
    // A dot lists its period's works, every one of them; from the keyboard too.
    const dot = page.locator('.st-pt[data-axis="society"]').nth(5);
    const n = Number(await dot.getAttribute("data-n"));
    await dot.click();
    await expect(page.locator(".wlist ol li")).toHaveCount(n);
    await page.keyboard.press("Escape");
    await dot.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".wlist ol li")).toHaveCount(n);
    await page.keyboard.press("Escape");
    // Under a filter a period of a few works could tell their endings: the horizon waits for the spoilers.
    await page.goto(`${indexUrl}#/en/stance?lv=core`);
    await expect(page.locator(".st-hidden")).toBeVisible();
    await expect(chart.locator("path")).toHaveCount(2);
    await page.getByRole("button", { name: "Show the spoilers" }).click();
    await expect(chart.locator("path")).toHaveCount(3);
    // By theme, the axis comes back.
    await page.getByRole("group", { name: "View" }).getByRole("button", { name: "By theme" }).click();
    await expect(page).toHaveURL(/#\/en\/stance\/themes/);
    await expect(page.getByRole("group", { name: "Axis" })).toBeVisible();
    await expect(page.locator(".heat")).toBeVisible();
    expect(problems).toEqual([]);
  });

  test("the stance: a cell lists its works, and on the horizon each ending stays hidden", async ({ page }) => {
    const problems = await open(page, "#/en/stance/themes");
    const cells = page.locator(".heat .hc");
    expect(await cells.count()).toBeGreaterThan(100);
    // A cell lists as many works as it counts, by the metrics' own rule.
    for (const k of [0, 40, 120]) {
      const cell = cells.nth(k);
      const n = Number(await cell.getAttribute("data-n"));
      await cell.click();
      await expect(page.locator(".wlist ol li")).toHaveCount(n);
      await page.keyboard.press("Escape");
      await expect(cell).toBeFocused();
    }
    // A cell of fewer than 3 works is left out until the reader shows it, hatched; it lists its works.
    await expect(page.locator(".heat .hc.few")).toHaveCount(0);
    await page.getByRole("group", { name: "Under 3 works" }).getByRole("button", { name: "shown" }).click();
    await expect(page).toHaveURL(/few=1/);
    const few = page.locator(".heat .hc.few").first();
    const fewN = Number(await few.getAttribute("data-n"));
    expect(fewN).toBeLessThan(3);
    await few.click();
    await expect(page.locator(".wlist ol li")).toHaveCount(fewN);
    await page.keyboard.press("Escape");
    // The map follows the filters: fewer cells for the core works alone.
    const everyCell = await cells.count();
    await page.goto(`${indexUrl}#/en/stance/themes?lv=core`);
    await expect(page.locator(".scr-head")).toContainText("pass the filters");
    expect(await cells.count()).toBeLessThan(everyCell);
    await page.goto(`${indexUrl}#/en/stance/themes`);
    // The horizon tells endings: covered while the spoilers are hidden.
    await page.getByRole("button", { name: "Fatalism–hope" }).click();
    await expect(page).toHaveURL(/axis=horizon/);
    await expect(page.locator(".scr-head")).toContainText("ending is unknown");
    await expect(page.locator(".st-cover")).toBeVisible();
    await expect(cells).toHaveCount(0);
    await page.getByRole("button", { name: "Show the spoilers" }).click();
    await cells.first().click();
    await expect(page.locator(".wlist .stv:not(.hatch)").first()).toBeVisible();
    expect(problems).toEqual([]);
  });
});

test.describe("the lineages, anticipation, gaps, tropes and traditions", () => {
  test.use({ offline: true, viewport: { width: 1536, height: 864 } });

  test("a lineage opens as a narrative, its steps on a rail, the endings hidden", async ({ page }) => {
    const problems = await open(page, "#/en/lineages");
    await expect(page.locator(".ln-card")).toHaveCount(12);
    // A card's covers name their works under the pointer, without opening the lineage.
    const card = page.locator(".ln-card").filter({ hasText: "The creature and its creator" });
    await card.locator(".ln-cr-w").first().locator("image, rect").first().hover();
    await expect(page.locator(".tip")).toContainText("Frankenstein");
    await page.locator(".ln-card").filter({ hasText: "The creature and its creator" }).getByRole("link", { name: "Read the lineage ›" }).click();
    await expect(page).toHaveURL(/#\/en\/lineages\/creature-and-creator$/);
    await expect(page.locator(".ln-step")).toHaveCount(12);
    // A text that tells the ending waits behind the spoiler switch; Frankenstein's outline does not.
    await expect(page.locator(".ln-step").filter({ hasText: "Heart of a Dog" }).locator(".st-h")).toHaveCount(1);
    await expect(page.locator(".ln-step").first().locator(".st-h")).toHaveCount(0);
    // A step on the rail brings it into view.
    await page.getByRole("button", { name: /^Step 5 of 12/ }).click();
    await expect(page.locator(".ln-step").nth(4)).toHaveClass(/\bcur\b/);
    await page.getByRole("link", { name: "‹ All lineages" }).click();
    await expect(page).toHaveURL(/#\/en\/lineages$/);
    expect(problems).toEqual([]);
  });

  test("an event opens into its works; the works before it are listed", async ({ page }) => {
    const problems = await open(page, "#/en/events");
    await expect(page.locator(".ev-row:not(.ev-headrow)")).toHaveCount(92);
    const row = page.locator(".ev-row").filter({ hasText: "Hahn and Strassmann discover nuclear fission" });
    await row.locator(".ev-name").click();
    await expect(row.locator(".ev-detail")).toBeVisible();
    const before = row.getByRole("button", { name: /^All years before it/ });
    const n = Number((await before.textContent())!.match(/(\d+) works?$/)![1]);
    await before.click();
    await expect(page.locator(".wlist ol li")).toHaveCount(n);
    await page.keyboard.press("Escape");
    await expect(before).toBeFocused();
    // A category narrows the rows.
    await page.getByRole("button", { name: /^War/ }).click();
    expect(await page.locator(".ev-row:not(.ev-headrow)").count()).toBeLessThan(92);
    expect(problems).toEqual([]);
  });

  test("the gaps: a cell lists the works with both codes, and the ranked lists", async ({ page }) => {
    const problems = await open(page, "#/en/gaps");
    const matrix = page.locator("svg.gp-matrix");
    await expect(matrix).toBeVisible();
    // Row 1, column 0: robots and androids with artificial intelligence, at 13 px a cell after 34 px of
    // braces and 150 px of group names.
    const b = (await matrix.boundingBox())!;
    await page.mouse.click(b.x + 184 + 6, b.y + 13 + 6);
    await expect(page.locator(".wlist")).toContainText("Robots and androids + Artificial intelligence");
    expect(await page.locator(".wlist ol li").count()).toBeGreaterThan(3);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Strongest pairs" }).click();
    await expect(page.locator(".gp-table tbody tr")).toHaveCount(60);
    // Every pair of a code, by keyboard: the way to any cell of the matrix.
    await page.getByLabel("Pairs of").selectOption("time-travel");
    expect(await page.locator(".gp-table tbody tr").count()).toBeGreaterThan(20);
    await page.locator(".gp-table tbody tr button:not([disabled])").first().click();
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    // The stance gaps: every novum code's bars on the three axes, the horizon covered while the
    // spoilers are hidden; the questions behind the switch.
    await page.getByRole("button", { name: "Stance gaps" }).click();
    const bars = page.locator(".gp-signs svg [data-code]");
    await expect(bars).toHaveCount(38 * 2);
    await expect(page.locator(".gp-signs .gp-cover")).toBeVisible();
    await page.getByRole("button", { name: "Show the spoilers" }).click();
    await expect(bars).toHaveCount(38 * 3);
    await page.getByRole("button", { name: "Questions", exact: true }).click();
    await expect(bars).toHaveCount(44 * 3);
    // A bar lists the works of its sign; its data table holds every count, the gaps marked.
    await page.locator(".gp-signs svg [data-code='survival'][data-axis='society'] [data-s='0']").first().click();
    await expect(page.locator(".wlist")).toContainText("Survival");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Data table" }).click();
    await expect(page.locator(".gp-signt tbody tr:not(.gp-grow)")).toHaveCount(44);
    await expect(page.locator(".gp-signt td.gp-gapc")).toHaveCount(6);
    expect(problems).toEqual([]);
  });

  test("the tropes: a novum opens into its chart, its table and its works by mode", async ({ page }) => {
    const problems = await open(page, "#/en/tropes");
    await expect(page.locator(".tr-card")).toHaveCount(38);
    await page.locator(".tr-card").filter({ hasText: "Artificial intelligence" }).getByRole("link").click();
    await expect(page).toHaveURL(/#\/en\/tropes\/artificial-intelligence$/);
    await expect(page.locator("svg.tr-chart")).toBeVisible();
    await page.getByRole("button", { name: "Data table" }).click();
    expect(await page.locator(".tr-table tbody tr").count()).toBeGreaterThan(20);
    // A count in the table lists the works of its window and mode.
    const cell = page.getByRole("button", { name: /^Artificial intelligence, 1980–1999, develops: / });
    const n = Number((await cell.getAttribute("aria-label"))!.match(/(\d+) works?$/)![1]);
    await cell.click();
    await expect(page.locator(".wlist ol li")).toHaveCount(n);
    await page.keyboard.press("Escape");
    await expect(cell).toBeFocused();
    await expect(page.locator(".tr-mode")).toHaveCount(5);
    // The filters reach the chart: fewer works with the code among the core works alone.
    const meta = page.locator(".ln-meta");
    const every = Number((await meta.textContent())!.match(/(\d+) works?$/)![1]);
    await page.goto(`${indexUrl}#/en/tropes/artificial-intelligence?lv=core`);
    await expect(page.locator(".scr-head")).toContainText("Filtered");
    expect(Number((await meta.textContent())!.match(/(\d+) works?$/)![1])).toBeLessThan(every);
    expect(problems).toEqual([]);
  });

  test("the traditions: the map picks out a tradition; women and movements compare the same way", async ({ page }) => {
    const problems = await open(page, "#/en/traditions");
    await expect(page.locator("svg.td-map path")).toHaveCount(176);
    const japanese = page.locator(".td-list button").filter({ hasText: "Japanese" });
    await japanese.click();
    await expect(japanese).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "1950–1969", exact: true }).click();
    expect(Number(await japanese.locator(".n").textContent())).toBeLessThan(33);
    // The map's table: the countries of the tradition picked out, each listing its works.
    await page.getByRole("button", { name: "Data table" }).click();
    await expect(page.locator(".td-places tbody tr").first()).toContainText("Japan");
    await page.locator(".td-places tbody tr").first().getByRole("button").click();
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".td-dots tbody tr")).toHaveCount(14);
    // Each theme gives its share in the group against its share of all the works, as two bars.
    await expect(page.locator(".td-code").first()).toHaveAttribute("aria-label", /[\d.]+% of the group's works, against [\d.]+% of all the works/);
    await expect(page.locator(".td-code").first().locator("rect")).toHaveCount(2);
    // Over time: the anglophone works against the other traditions, a chart per axis, a dot listing its works.
    const over = page.locator(".td-split");
    await expect(over).toHaveCount(3);
    const other = over.first().locator('.st-pt[data-group="other"]');
    expect(await other.count()).toBeGreaterThan(8);
    await other.last().click();
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Women among the authors" }).click();
    await expect(page).toHaveURL(/#\/en\/traditions\/women$/);
    await expect(page.locator("svg.td-map")).toHaveCount(0);
    await expect(page.locator(".td-dots tbody tr")).toHaveCount(3);
    await expect(page.locator(".td-split")).toHaveCount(0);
    // The filters reach the groups: fewer traditions have 10 core works; over time, the horizon
    // waits for the spoilers.
    await page.goto(`${indexUrl}#/en/traditions?lv=core`);
    await expect(page.locator(".scr-head")).toContainText("Filtered");
    expect(await page.locator(".td-dots tbody tr").count()).toBeLessThan(14);
    await expect(page.locator(".td-split")).toHaveCount(2);
    expect(problems).toEqual([]);
  });

  test("the traditions compare the canon with the finalists outside the map, whatever the filters", async ({ page }) => {
    const problems = await open(page, "#/en/traditions/canon");
    await expect(page.locator(".scr-head")).toContainText("does not follow the filters");
    const sets = page.locator(".td-dots tbody tr");
    await expect(sets).toHaveCount(4);
    await expect(sets.last()).toContainText("Finalists outside the canon");
    // A theme lists the canon's works that carry it.
    await page.locator(".td-code").first().click();
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.goto(`${indexUrl}#/en/traditions/canon?lv=core`);
    await expect(sets).toHaveCount(4);
    expect(problems).toEqual([]);
  });
});

test.describe("the essay", () => {
  test.use({ offline: true, viewport: { width: 1920, height: 1080 } });

  test("its parts in the contents and the address, its live figures, its cards and its works", async ({ page }) => {
    // Its links open the whole page again in new tabs: room for those loads.
    test.setTimeout(150_000);
    const problems = await open(page, "#/en/essay");
    await expect(page.locator("main h1")).toHaveText("Centuries Imagining Tomorrow");
    await expect(page).toHaveTitle("Centuries Imagining Tomorrow · Essay · Science Fiction Map");
    await expect(page.locator(".menu a").first()).toHaveText("Essay");
    // Fourteen parts in seven numbered sections: the seven eras are the subsections of section 2,
    // "Eras", a part of its own with a paragraph before the first era; the references close the
    // essay.
    const toc = page.locator(".es-toc a");
    await expect(toc).toHaveCount(14);
    await expect(page.locator(".es-part")).toHaveCount(14);
    await expect(page.locator("#es-eras ~ .es-text")).toContainText("The seven eras follow the turns");
    await expect(toc.first()).toHaveText("1 Introduction");
    // The essay tells endings: no spoiler switch, a warning at the top of the introduction instead.
    await expect(page.locator(".seg button")).toHaveCount(0);
    await expect(page.locator("#es-introduction ~ .es-text blockquote").first()).toContainText("it contains spoilers");
    await expect(page.locator(".es-toc > ol > li")).toHaveCount(7);
    await expect(page.locator(".es-toc > ol > li").nth(1).locator("ol a")).toHaveCount(7);
    await expect(page.locator("h2#es-eras")).toHaveText("2 Eras");
    await expect(page.locator("h3#es-before-the-name")).toHaveText("2.1 Before the name");
    await expect(page.locator("h3#es-the-global-turn")).toHaveText("2.7 The global turn");
    await expect(page.locator("h2#es-references")).toHaveText("7 References");
    await expect(page.locator('#es-references ~ .es-text a[href$="/method/sources"]')).toHaveCount(1);
    await expect(page.locator(".es-fig")).toHaveCount(17);
    // Each era ends on its shelf: its core works as covers, each opening its record; the seven
    // shelves hold the 72 core works.
    await expect(page.locator(".es-shelf")).toHaveCount(7);
    await expect(page.locator(".es-shelf .es-covers li")).toHaveCount(72);
    await expect(page.locator(".es-card")).toHaveCount(9);
    // A lineage is drawn as on the Lineages screen: its works on the years, their covers below,
    // each cover naming its work under the pointer and opening its page.
    const rails = page.locator(".es-fig .ln-card-rail");
    await expect(rails).toHaveCount(7);
    expect(await rails.first().locator("a.ln-cr-w").count()).toBeGreaterThan(5);
    // The text has no lists: one would be a line that Markdown misread (a line starting "1910.").
    await expect(page.locator(".es-text ol, .es-text ul")).toHaveCount(0);
    // No footer: the essay has no marks of its own to explain.
    await expect(page.locator("footer.foot")).toHaveCount(0);
    // Every link of the text is resolved in the page's language.
    await expect(page.locator('main a[href^="@"]')).toHaveCount(0);
    expect(await page.locator("main a.es-w").count()).toBeGreaterThan(200);
    // The main figure: the three axes by period, each mean listing its works.
    const dots = page.locator(".es-fig .st-pt");
    expect(await dots.count()).toBeGreaterThan(30);
    await dots.first().click();
    await expect(page.locator(".wlist")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".wlist")).toHaveCount(0);
    // The contents scroll to a part, mark it and keep it in the address.
    await toc.filter({ hasText: "The long view" }).click();
    await expect(page).toHaveURL(/#\/en\/essay\/the-long-view$/);
    await expect(page.locator("#es-the-long-view")).toBeInViewport();
    await expect(page.locator(".es-toc a[aria-current=location]")).toHaveText("3 The long view");
    // Every link of the essay opens in a new tab, the essay staying where the reader left it: a
    // work's title opens the work's page, its panel open.
    expect(await page.locator('main .es-art a:not(.es-toc-ph a):not([target="_blank"])').count()).toBe(0);
    // (After the contents' choice the page finds its part once more, 250 ms later, as the figures
    // settle; the reader's own scrolling stops that, the test's does not, so it waits it out.)
    await page.waitForTimeout(500);
    // A lineage's cover names its work under the pointer. (A scroll closes the tooltip, so the cover
    // is brought into view, and the page has settled, before the pointer moves.)
    const cover = rails.first().locator("a.ln-cr-w").first().locator("image, rect").first();
    await cover.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await cover.hover();
    await expect(page.locator(".tip")).toBeVisible();
    const gulliver = page.locator('main a.es-w[href$="/work/gullivers-travels"]').first();
    await gulliver.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => window.scrollY);
    const [workTab] = await Promise.all([page.waitForEvent("popup"), gulliver.click()]);
    await workTab.waitForSelector("body[data-ready]", { timeout: 60_000 });
    await expect(workTab).toHaveURL(/#\/en\/(work\/|timeline\?sel=)gullivers-travels$/);
    await expect(workTab.locator(".panel")).toBeVisible();
    await workTab.close();
    await expect(page).toHaveURL(/#\/en\/essay\/the-long-view$/);
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
    // An address with a part opens on it.
    await page.goto(`${indexUrl}#/en/essay/conclusion`);
    await expect(page.locator("#es-conclusion")).toBeInViewport();
    // The introduction names the four sections across the eras, each a link that opens the essay on
    // it (other parts link to a section too).
    await page.goto(`${indexUrl}#/en/essay`);
    const intro = page.locator('#es-introduction ~ .es-text a.es-m[href*="/essay/"]');
    await expect(intro).toHaveCount(3);
    const [partTab] = await Promise.all([page.waitForEvent("popup"), intro.and(page.locator('[href$="/essay/who-answered-whom"]')).click()]);
    await partTab.waitForSelector("body[data-ready]", { timeout: 60_000 });
    await expect(partTab).toHaveURL(/#\/en\/essay\/who-answered-whom$/);
    await expect(partTab.locator("#es-who-answered-whom")).toBeInViewport();
    await partTab.close();
    // Narrowing the window, the layout settles in one form at each width, with no sideways scroll:
    // the contents beside the text from 1,000 px of page (the window less its scrollbar), folded
    // above it below.
    for (const width of [1280, 1100, 1040, 960, 900, 760]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      const side = await page.locator(".es-toc").count();
      await page.waitForTimeout(400);
      expect(await page.locator(".es-toc").count(), `the layout settles at ${width} px`).toBe(side);
      expect(side, `the contents at ${width} px`).toBe(width >= 1040 ? 1 : 0);
      expect(await noHorizontalScroll(page), `${width} px scrolls sideways`).toBe(true);
    }
    await page.setViewportSize({ width: 1920, height: 1080 });
    // A card leads to its screen in a new tab, the essay staying where the reader left it; so do
    // the links to a screen in the text.
    await page.goto(`${indexUrl}#/en/essay`);
    const [screenTab] = await Promise.all([page.waitForEvent("popup"), page.locator(".es-card").first().click()]);
    await expect(screenTab).toHaveURL(/#\/en\/river\/knowledge$/);
    await screenTab.close();
    await expect(page).toHaveURL(/#\/en\/essay$/);
    expect(await page.locator('main .es-text a.es-m:not([target="_blank"])').evaluateAll((as) => as.map((a) => a.getAttribute("href")).filter((h) => !h?.includes("/essay/")))).toEqual([]);
    // In Portuguese and Spanish every part shows its translation, none of it marked as English, the
    // links resolved in the language.
    await page.goto(`${indexUrl}#/pt/essay`);
    await expect(page.locator("main h1")).toHaveText("Séculos imaginando o amanhã");
    await expect(page.locator(".es-h").first()).toHaveText("1 Introdução");
    await expect(page.locator("h2#es-references")).toHaveText("7 Referências");
    await expect(page.locator(".es-part[lang=en]")).toHaveCount(0);
    await expect(page.locator(".es-text ol, .es-text ul")).toHaveCount(0);
    await expect(page.locator(".es-head .untr")).toHaveCount(0);
    await expect(page.locator(".es-fig figcaption a.lnk").first()).toHaveText("Abrir no mapa");
    expect(await page.locator('main a.es-w[href^="#/pt/work/"]').count()).toBeGreaterThan(200);
    await page.goto(`${indexUrl}#/es/essay`);
    await expect(page.locator("main h1")).toHaveText("Siglos imaginando el mañana");
    await expect(page.locator(".es-h").first()).toHaveText("1 Introducción");
    await expect(page.locator(".es-part[lang=en]")).toHaveCount(0);
    await expect(page.locator(".es-text ol, .es-text ul")).toHaveCount(0);
    expect(problems).toEqual([]);
  });
});

test.describe("the methodology", () => {
  test.use({ offline: true, viewport: { width: 1536, height: 864 } });

  test("its sections, the codebook and the credits, each in the address", async ({ page }) => {
    const problems = await open(page, "#/en/method");
    const nav = page.locator(".mt-nav a");
    expect(await nav.count()).toBeGreaterThan(4);
    // The column closes on the credits and then "How to cite".
    expect((await nav.allTextContents()).slice(-2)).toEqual(["Credits", "How to cite"]);
    await expect(page.locator(".mt-body .md")).toBeVisible();
    await page.getByRole("link", { name: "All the codes", exact: true }).click();
    await expect(page).toHaveURL(/#\/en\/method\/codebook$/);
    await expect(page.locator(".mt-code")).toHaveCount(82);
    await page.getByRole("link", { name: "Credits", exact: true }).click();
    await expect(page).toHaveURL(/#\/en\/method\/credits$/);
    await expect(page.locator(".mt-credits tbody tr")).toHaveCount(853);
    // A work in the credits opens its panel.
    await page.locator(".mt-credits tbody a", { hasText: "Frankenstein" }).first().click();
    await expect(page).toHaveURL(/sel=frankenstein/);
    // In Portuguese the sections are translated (docs/pt/), with nothing marked as English.
    await page.goto(`${indexUrl}#/pt/method/coverage`);
    await expect(page.locator(".mt-body h3").first()).toBeVisible();
    await expect(page.locator(".mt-body .untr")).toHaveCount(0);
    await expect(page.locator(".mt-body .md")).not.toHaveAttribute("lang", "en");
    await page.goto(`${indexUrl}#/pt/method/corpus`);
    await expect(page.locator(".mt-nav a", { hasText: "Introdução" })).toBeVisible();
    await expect(page.locator(".mt-body .untr")).toHaveCount(0);
    expect(problems).toEqual([]);
  });
});

test.describe("on a phone", () => {
  test.use({ offline: true, viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the header folds, the menu opens as a list and the panel takes the screen", async ({ page }, info) => {
    const problems = await open(page, "#/pt/timeline");
    await expect(page.locator(".ph-top")).toBeVisible();
    expect(await noHorizontalScroll(page)).toBe(true);
    await page.screenshot({ path: info.outputPath("phone-timeline.png") });
    // A tap on a work opens its sheet.
    const dot = page.locator('main svg circle[data-w="frankenstein"]');
    await expect(page.locator("main svg circle[data-w]")).toHaveCount(935);
    await dot.scrollIntoViewIfNeeded();
    const b = (await dot.boundingBox())!;
    // The first tap shows the work, the second opens it.
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await expect(page.locator(".tip")).toContainText("Frankenstein");
    await expect(page).not.toHaveURL(/sel=/);
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await expect(page).toHaveURL(/sel=frankenstein/);
    await page.getByRole("link", { name: "Fechar" }).click();
    await expect(page.locator(".panel")).toHaveCount(0);
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Catálogo" }).click();
    await expect(page).toHaveURL(/#\/pt\/catalog$/);
    await page.goto(`${indexUrl}#/pt/work/nineteen-eighty-four`);
    const box = await page.locator(".panel").boundingBox();
    expect(box?.width).toBe(390);
    expect(await noHorizontalScroll(page)).toBe(true);
    await page.screenshot({ path: info.outputPath("phone-work.png"), fullPage: false });
    for (const screen of ["essay", "essay/scope-and-limits", "catalog", "river", "stance", "stance/themes", "lineages", "lineages/total-state", "events", "gaps", "tropes", "tropes/time-travel", "traditions", "traditions/movements", "traditions/canon"]) {
      await page.goto(`${indexUrl}#/pt/${screen}`);
      await expect(page.locator("body")).toHaveAttribute("data-ready", "1");
      expect(await noHorizontalScroll(page), `${screen} scrolls sideways`).toBe(true);
    }
    expect(problems).toEqual([]);
  });
});
