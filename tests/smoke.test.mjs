// Smoke test for the built site: starts `next start` on the production build,
// opens each main page in Chromium and fails on a bad status, a missing h1,
// an uncaught page error, a console error or horizontal overflow on mobile.
// Run after `npm run build` (npm run verify does both).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const PORT = Number(process.env.SMOKE_PORT || 3123);
const BASE = `http://127.0.0.1:${PORT}`;

// Slugs are public SEO URLs: if one disappears, links break, so failing here is intended.
const PAGES = [
  "/",
  "/proyectos",
  "/proyectos/taffe-regalos",
  "/servicios",
  "/servicios/desarrollo-web",
  "/rediseno-web",
];

const NOT_FOUND_PATH = "/this-page-does-not-exist";

let server;
let browser;

async function waitForServer(timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`next start exited with ${server.exitCode}`);
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      // not listening yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`next start did not answer on ${BASE} within ${timeoutMs} ms`);
}

before(async () => {
  server = spawn("node_modules/.bin/next", ["start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "ignore", "inherit"],
  });
  await waitForServer();
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.kill();
});

for (const path of PAGES) {
  test(`${path} renders without errors`, async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(10_000);
    const errors = [];
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
    });

    const res = await page.goto(BASE + path, { waitUntil: "load" });
    assert.equal(res.status(), 200, `${path} status`);
    const h1 = (await page.locator("h1").first().textContent())?.trim();
    assert.ok(h1, `${path} has a non-empty h1`);
    assert.ok((await page.title()).trim(), `${path} has a title`);
    await page.waitForTimeout(300); // let hydration errors surface
    assert.deepEqual(errors, [], `${path} logged errors`);
    await page.close();
  });
}

test("mobile pages do not scroll sideways", async () => {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  for (const path of [...PAGES, NOT_FOUND_PATH]) {
    await page.goto(BASE + path, { waitUntil: "load" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    assert.ok(overflow <= 0, `${path} overflows by ${overflow}px at 375px wide`);
  }
  await page.close();
});

test("sitemap.xml lists the site", async () => {
  const res = await fetch(`${BASE}/sitemap.xml`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /<urlset/);
});

test("unknown route returns 404", async () => {
  const res = await fetch(`${BASE}${NOT_FOUND_PATH}`);
  assert.equal(res.status, 404);
});

test("404 page is in Spanish with a link home", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  const res = await page.goto(BASE + NOT_FOUND_PATH, { waitUntil: "load" });
  assert.equal(res.status(), 404);
  assert.equal(
    (await page.locator("main h1").first().textContent())?.trim(),
    "Página no encontrada",
  );
  const link = page.locator("main a", { hasText: "Volver al inicio" });
  assert.equal(await link.getAttribute("href"), "/");
  assert.ok(await page.locator("nav").first().isVisible(), "404 has the site header");
  assert.ok(await page.locator("footer").first().isVisible(), "404 has the site footer");
  await page.close();
});

// Parses "rgb(r, g, b)" or "rgba(r, g, b, a)" (also "rgb(r g b / a)") into [r, g, b].
function rgb(css) {
  return css.match(/[\d.]+/g).slice(0, 3).map(Number);
}

function luminance(channels) {
  const [R, G, B] = channels.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(rgb(a)), luminance(rgb(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("404 home button has AA contrast, a hover state and a focus ring", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  await page.goto(BASE + NOT_FOUND_PATH, { waitUntil: "load" });
  const link = page.locator("main a", { hasText: "Volver al inicio" });
  const style = () =>
    link.evaluate((el) => {
      const s = getComputedStyle(el);
      return { color: s.color, bg: s.backgroundColor, shadow: s.boxShadow, outline: s.outlineStyle };
    });

  const rest = await style();
  const ratio = contrast(rest.color, rest.bg);
  assert.ok(ratio >= 4.5, `button contrast is ${ratio.toFixed(2)}:1, needs at least 4.5:1`);

  await link.hover();
  await page.waitForTimeout(400); // let the colour transition finish
  const hover = await style();
  assert.notEqual(hover.bg, rest.bg, "hover changes the button background");
  assert.ok(contrast(hover.color, hover.bg) >= 4.5, "hover state keeps 4.5:1 contrast");

  await page.mouse.move(0, 0);
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab"); // keyboard focus so :focus-visible applies
    if (await link.evaluate((el) => el === document.activeElement)) break;
  }
  assert.ok(
    await link.evaluate((el) => el === document.activeElement),
    "the 'Volver al inicio' link never received keyboard focus after 40 Tab presses",
  );
  const focus = await style();
  assert.ok(
    (focus.shadow !== "none" && focus.shadow !== rest.shadow) || focus.outline !== "none",
    "keyboard focus shows a visible ring",
  );
  await page.close();
});
