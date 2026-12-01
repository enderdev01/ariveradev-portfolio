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
