// Screenshot of a page served at BASE_URL (default http://127.0.0.1:3000),
// used by the Cherry inspector to look at visual changes.
// node scripts/checks/screenshot.mjs /rediseno-web --width 375 [--full] [--selector "#nombre"] [--wait 1500]
// Prints the PNG path (under $SHOTS_DIR, default $RUNNER_TEMP/shots or /tmp/shots).
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    width: { type: "string", default: "375" },
    height: { type: "string", default: "812" },
    full: { type: "boolean", default: false },
    selector: { type: "string" },
    wait: { type: "string", default: "800" },
  },
});

const path = positionals[0] || "/";
if (!path.startsWith("/")) throw new Error("Pass a site path such as /servicios");
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const dir = process.env.SHOTS_DIR || join(process.env.RUNNER_TEMP || "/tmp", "shots");
mkdirSync(dir, { recursive: true });
const name = `${path === "/" ? "home" : path.slice(1).replace(/\W+/g, "_")}-${values.width}${values.selector ? "-part" : ""}${values.full ? "-full" : ""}.png`;
const file = join(dir, name);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: Number(values.width), height: Number(values.height) } });
  const res = await page.goto(base + path, { waitUntil: "load" });
  if (values.selector) await page.locator(values.selector).first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(Number(values.wait)); // let entrance animations run
  const target = values.selector ? page.locator(values.selector).first() : page;
  await target.screenshot({ path: file, ...(values.selector ? {} : { fullPage: values.full }) });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(`${file} status=${res.status()} sidewaysOverflowPx=${overflow}`);
} finally {
  await browser.close();
}
