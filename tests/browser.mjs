import { chromium, expect } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(root, "../varaprasad_website_files");
const output = path.join(root, "test-results");
await fs.mkdir(output, { recursive: true });
const temporary = await fs.mkdtemp(path.join(os.tmpdir(), "vp-browser-test-"));
const submissions = [];
const mime = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".otf": "font/otf",
  ".ttf": "font/ttf",
};
const reference = http.createServer(async (req, res) => {
  const pathname = decodeURIComponent(
    new URL(req.url, "http://localhost").pathname,
  );
  // Only serve public reference files, never PHP config or real lead data.
  if (pathname.startsWith("/api/") || pathname.includes("..")) {
    res.writeHead(404);
    res.end();
    return;
  }
  const file = path.join(source, pathname === "/" ? "index.html" : pathname);
  try {
    const data = await fs.readFile(file);
    res.setHeader(
      "Content-Type",
      mime[path.extname(file)] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
const sheets = http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  submissions.push(JSON.parse(body));
  res.setHeader("Content-Type", "application/json");
  res.end('{"ok":true}');
});
await Promise.all([
  new Promise((r) => reference.listen(3011, "127.0.0.1", r)),
  new Promise((r) => sheets.listen(3012, "127.0.0.1", r)),
]);
const next = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", "3010", "-H", "127.0.0.1"],
  {
    cwd: root,
    windowsHide: true,
    env: {
      ...process.env,
      SHEETS_URL: "http://127.0.0.1:3012",
      SHEETS_TOKEN: "test-only",
      LEADS_CSV_PATH: path.join(temporary, "leads.csv"),
      LEADS_TIMEZONE: "Asia/Kolkata",
    },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let serverLog = "";
next.stdout.on("data", (data) => {
  serverLog += data;
});
next.stderr.on("data", (data) => {
  serverLog += data;
});
let browser;
const interactionsOnly = process.argv.includes("--interactions");
const results = interactionsOnly
  ? JSON.parse(await fs.readFile(path.join(output, "comparison.json"), "utf8"))
      .results
  : [];
const errors = [];
async function context(viewport, reducedMotion = "reduce") {
  const ctx = await browser.newContext({ viewport, reducedMotion });
  ctx.setDefaultTimeout(10000);
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (["127.0.0.1", "localhost"].includes(url.hostname))
      return route.continue();
    const vendor = [
      "bootstrap.min.css",
      "gsap.min.js",
      "ScrollTrigger.min.js",
      "lenis.min.js",
    ].find((name) => url.pathname.endsWith(name));
    if (vendor)
      return route.fulfill({
        path: path.join(root, "public/vendor", vendor),
        contentType: vendor.endsWith("css") ? "text/css" : "text/javascript",
      });
    return route.fulfill({
      status: 200,
      body: "",
      contentType:
        route.request().resourceType() === "script"
          ? "text/javascript"
          : "text/html",
    });
  });
  return ctx;
}
async function ready(page, url) {
  const response = await page.goto(url, { waitUntil: "load" });
  assert.equal(response.status(), 200, url);
  await page.waitForFunction(
    () => !!window.vpSubmitLead && !!document.querySelector("#enquiryModal"),
  );
  await page.evaluate(async () => {
    await window.__vpRuntime;
    await document.fonts.ready;
  });
  await page.locator("#preloader").waitFor({ state: "hidden" });
  if (new URL(url).port === "3010") await verifyAds(page);
}
async function verifyAds(page) {
  await page.waitForFunction(() => window.__vpGoogleAdsInitialised === true);
  const conversionPage = new URL(page.url()).pathname === "/thank-you.html";
  if (conversionPage)
    await page.waitForFunction(
      () => window.__vpBookAppointmentTracked === true,
    );
  const commands = await page.evaluate(() =>
    window.dataLayer
      .filter((entry) => typeof entry.length === "number")
      .map((entry) => Array.from(entry)),
  );
  const configs = commands.filter(
    (entry) => entry[0] === "config" && entry[1] === "AW-18615233400",
  );
  assert.equal(configs.length, 1, "Google Ads configuration once per page");
  const conversions = commands.filter(
    (entry) => entry[0] === "event" && entry[1] === "conversion",
  );
  assert.equal(
    conversions.length,
    conversionPage ? 1 : 0,
    "Conversion only on thank-you page",
  );
  if (conversionPage) {
    assert.deepEqual(conversions[0][2], {
      send_to: "AW-18615233400/o6mtCPnp1sUdEPjWt6xF",
      value: 1,
      currency: "INR",
    });
    assert.ok(
      commands.indexOf(configs[0]) < commands.indexOf(conversions[0]),
      "Config precedes conversion",
    );
  }
  await expect(
    page.locator(
      'script[src="https://www.googletagmanager.com/gtag/js?id=AW-18615233400"]',
    ),
  ).toHaveCount(1);
  await expect(
    page.locator(
      'script[src="https://www.googletagmanager.com/gtm.js?id=GTM-WB97FGHF"]',
    ),
  ).toHaveCount(1);
}
async function normalise(page) {
  // Different script-load timings can let the reference carousel advance first.
  // Pause autoplay and select the same slide before comparing the two pages.
  await page.addStyleTag({ content: '.hero-dot::after{animation:none!important}' });
  if (await page.locator('.hero-dot').count()) {
    await page.locator('.hero-dot').first().dispatchEvent('click');
    await page.waitForTimeout(500);
  }
  await page.evaluate(async () => {
    window.vpLenis?.stop();
    for (
      let y = 0;
      y < document.documentElement.scrollHeight;
      y += innerHeight
    ) {
      window.scrollTo({ top: y, behavior: "instant" });
      window.ScrollTrigger?.update();
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    window.ScrollTrigger?.update();
    window.gsap?.globalTimeline.getChildren(true, true, false).forEach((t) => {
      if (t.repeat() !== -1) t.progress(1);
    });
    document.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
    });
    await Promise.all(
      Array.from(document.images).map((img) => img.decode().catch(() => {})),
    );
  });
  await page.addStyleTag({
    content:
      "html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:0.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;caret-color:transparent!important}.hero-slide{transform:none!important}.hero-slide:not(:first-child){opacity:0!important}.hero-slide:first-child{opacity:1!important}.hero-dot,.hero-dot::after{animation:none!important}",
  });
  await page.waitForTimeout(100);
}
async function snapshot(page) {
  return page.evaluate(() => {
    const copy = document.body.cloneNode(true);
    copy.querySelectorAll("script,noscript,style").forEach((n) => n.remove());
    return {
      title: document.title,
      text: copy.textContent.replace(/\s+/g, " ").trim(),
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      images: [...document.images]
        .filter((i) => i.getAttribute("src"))
        .map((i) => ({
          src: new URL(i.src).pathname,
          loaded: i.complete && i.naturalWidth > 0,
        })),
    };
  });
}
try {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch("http://127.0.0.1:3010")).ok) break;
    } catch {}
    if (next.exitCode !== null) throw new Error(serverLog);
    await new Promise((r) => setTimeout(r, 100));
  }
  browser = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  const routes = [
    "/",
    "/about.html",
    "/projects.html",
    "/contact.html",
    "/blog.html",
    "/privacy-policy.html",
    "/thank-you.html",
    "/blog/banjara-hills-vs-jubilee-hills.html",
    "/blog/post.html?post=understanding-rera",
  ];
  for (const width of interactionsOnly ? [] : [390, 768, 1440]) {
    const ctx = await context({ width, height: 900 });
    const old = await ctx.newPage(),
      migrated = await ctx.newPage();
    migrated.on("pageerror", (error) => errors.push(error.message));
    migrated.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    for (const route of routes) {
      await Promise.all([
        ready(old, "http://127.0.0.1:3011" + route),
        ready(migrated, "http://127.0.0.1:3010" + route),
      ]);
      // Apply the approved editorial update to the in-memory reference only.
      // The original source files remain untouched; layout parity still applies.
      if (route === "/blog.html") {
        await old.locator('.blog-card').filter({
          has: old.locator('a[href="blog/post.html?post=walkthrough-of-latest-completed-project"]'),
        }).evaluate((card) => {
          const image = card.querySelector('img');
          image.src = 'assets/villas_bg.webp';
          image.alt = 'Srivari Meadows villas at Mokila, Hyderabad';
        });
      }
      await Promise.all([normalise(old), normalise(migrated)]);
      const [before, after] = await Promise.all([
        snapshot(old),
        snapshot(migrated),
      ]);
      assert.equal(after.title, before.title, `${width} ${route} title`);
      assert.equal(after.text, before.text, `${width} ${route} content`);
      assert.deepEqual(after.images, before.images, `${width} ${route} images`);
      assert.equal(after.width, before.width, `${width} ${route} page width`);
      const name = `${width}-${route.replace(/[^a-z0-9]+/gi, "-") || "home"}`;
      const [a, b] = await Promise.all([
        old.screenshot({
          fullPage: true,
          animations: "disabled",
          path: path.join(output, name + "-original.png"),
        }),
        migrated.screenshot({
          fullPage: true,
          animations: "disabled",
          path: path.join(output, name + "-next.png"),
        }),
      ]);
      const imgA = PNG.sync.read(a),
        imgB = PNG.sync.read(b);
      let difference = null;
      if (imgA.width === imgB.width && imgA.height === imgB.height) {
        const diff = new PNG({ width: imgA.width, height: imgA.height });
        difference =
          pixelmatch(imgA.data, imgB.data, diff.data, imgA.width, imgA.height, {
            threshold: 0.15,
          }) /
          (imgA.width * imgA.height);
        if (difference > 0.001)
          await fs.writeFile(
            path.join(output, name + "-diff.png"),
            PNG.sync.write(diff),
          );
      }
      results.push({
        width,
        route,
        originalHeight: before.height,
        migratedHeight: after.height,
        pixelDifference: difference,
      });
      console.log(
        `Compared ${width}px ${route}: height ${before.height}/${after.height}, pixel difference ${difference === null ? "size differs" : (difference * 100).toFixed(3) + "%"}`,
      );
    }
    await ctx.close();
  }

  const ctx = await context({ width: 1440, height: 900 }, "no-preference");
  const page = await ctx.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  await ready(
    page,
    "http://127.0.0.1:3010/index.html?utm_source=migration-test&utm_campaign=local",
  );
  await expect(page.locator(".nav-link-inline").first()).toBeVisible();
  await page.locator("#heroNext").click();
  await expect(page.locator("#heroCurrent")).toHaveText("02");
  await page.locator("#heroPrev").click();
  await expect(page.locator("#heroCurrent")).toHaveText("01");
  await page.locator("#cookieAccept").click();
  await page.locator(".enquiry-tab").click();
  await expect(page.locator("#enquiryModal")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await page.locator('#enquiryForm button[type="submit"]').click();
  await expect(
    page.locator('#enquiryForm [aria-invalid="true"]').first(),
  ).toBeVisible();
  await page.locator('#enquiryForm [name="name"]').fill("Migration Test");
  await page
    .locator('#enquiryForm [name="email"]')
    .fill("migration@example.com");
  await page.locator('#enquiryForm [name="phone"]').fill("+91 9876543210");
  await expect(page.locator('#enquiryForm [name="phone"]')).toHaveValue(
    "9876543210",
  );
  await page.locator('#enquiryForm button[type="submit"]').click();
  await page.waitForURL("**/thank-you.html");
  await verifyAds(page);
  assert.equal(submissions.length, 1);
  assert.ok(submissions[0].values.includes("migration-test"));
  assert.ok(submissions[0].values.includes("Enquiry Popup"));
  await ready(page, "http://127.0.0.1:3010/contact.html");
  await page.locator('#contactForm [name="name"]').fill("Contact Test");
  await page.locator('#contactForm [name="email"]').fill("contact@example.com");
  await page.locator('#contactForm [name="phone"]').fill("9876543210");
  await page
    .locator('#contactForm [name="message"]')
    .fill("Local migration test only.");
  await page.locator('#contactForm button[type="submit"]').click();
  await page.waitForURL("**/thank-you.html");
  await verifyAds(page);
  assert.equal(submissions.length, 2);
  assert.ok(submissions[1].values.includes("Contact Form"));
  await ready(page, "http://127.0.0.1:3010/projects.html#completed");
  await expect(
    page.locator('.projects-filter-tab[data-filter="completed"]'),
  ).toHaveAttribute("aria-selected", "true");
  await page.locator('.projects-filter-tab[data-filter="ongoing"]').click();
  await expect(page.locator('[data-group="ongoing"]')).toBeVisible();
  await expect(page.locator('[data-group="completed"]')).toBeHidden();
  await ready(page, "http://127.0.0.1:3010/blog/post.html?post=walkthrough-of-latest-completed-project");
  const filmRequests = [];
  const trackFilmRequest = (request) => {
    if (request.url().startsWith('https://cdn.sthyra.com/')) filmRequests.push(request.url());
  };
  page.on('request', trackFilmRequest);
  const filmPlayer = page.locator('#postFilmPlayer');
  await expect(filmPlayer).toHaveAttribute('preload', 'none');
  assert.equal(await filmPlayer.evaluate((video) => video.controls && video.playsInline && !video.autoplay), true);
  const films = ['community%20final.webm', 'east%20facing%20villa.webm', 'west%20facing%20villa.webm', 'model%20villa.webm'];
  for (let i = 0; i < films.length; i++) {
    const choice = page.locator('.post-film-choice').nth(i);
    await choice.focus();
    await choice.press('Enter');
    await expect(page.locator('#postFilmDialog')).toBeVisible();
    await expect(page.locator('.post-film-close')).toBeFocused();
    await expect(filmPlayer).toHaveAttribute('data-src', 'https://cdn.sthyra.com/Srivari-Meadows/' + films[i]);
    assert.equal(await filmPlayer.evaluate((video) => video.paused), true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#postFilmDialog')).toBeHidden();
    await expect(choice).toBeFocused();
    await page.waitForFunction(() => !document.documentElement.classList.contains('post-film-is-open'));
  }
  assert.deepEqual(filmRequests, [], 'Video data waits for an explicit play action');
  await page.locator('.post-film-choice').last().click();
  await expect(page.locator('.post-film-next')).toBeDisabled();
  await page.locator('.post-film-play').click();
  // External media is intentionally blocked by the test context. Check recovery UI.
  await expect(page.locator('.post-film-error')).toBeVisible();
  await expect(page.locator('.post-film-error a')).toHaveAttribute('href', 'https://cdn.sthyra.com/Srivari-Meadows/model%20villa.webm');
  await page.locator('.post-film-previous').click();
  await expect(page.locator('.post-film-error')).toBeHidden();
  await expect(page.locator('.post-film-play')).toBeVisible();
  await page.locator('.post-film-close').click();
  await expect(page.locator('#postFilmDialog')).toBeHidden();
  await page.waitForFunction(() => {
    const video = document.querySelector('#postFilmPlayer');
    return video.paused && !video.getAttribute('src');
  });
  page.off('request', trackFilmRequest);
  await ready(page, 'http://127.0.0.1:3010/blog/post.html?post=understanding-rera');
  await expect(page.locator('.post-films')).toHaveCount(0);
  await page.goto("http://127.0.0.1:3010/blog/post.html?post=invalid");
  await page.waitForURL("**/blog.html");
  for (const route of [
    "/api/config.php",
    "/api/data/leads.csv",
    "/private/leads.csv",
    "/.env.local",
  ])
    assert.equal(
      (await ctx.request.get("http://127.0.0.1:3010" + route)).status(),
      404,
    );
  assert.equal(
    (await ctx.request.get("http://127.0.0.1:3010/api/enquiry.php")).status(),
    405,
  );
  assert.equal(
    (
      await ctx.request.post("http://127.0.0.1:3010/api/enquiry.php", {
        data: {},
      })
    ).status(),
    422,
  );
  const csv = await fs.readFile(path.join(temporary, "leads.csv"), "utf8");
  assert.equal(csv.trim().split("\n").length, 3);
  await ctx.close();
  const mobileContext = await context(
    { width: 390, height: 844 },
    "no-preference",
  );
  const mobile = await mobileContext.newPage();
  await ready(mobile, "http://127.0.0.1:3010/");
  await mobile.locator("#menuBtn").click();
  await expect(mobile.locator("#menuBtn")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await mobile.locator("#menuBtn").click();
  await expect(mobile.locator("#menuBtn")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await mobile.locator("#hero").dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 300, clientY: 200 }],
  });
  await mobile.locator("#hero").dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 100, clientY: 200 }],
  });
  await expect(mobile.locator("#heroCurrent")).toHaveText("02");
  await mobile.locator(".enquiry-tab").click();
  await expect(mobile.locator("#enquiryModal")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await mobile.keyboard.press("Escape");
  await expect(mobile.locator("#enquiryModal")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await mobileContext.close();
  for (const result of results) {
    assert.equal(
      result.originalHeight,
      result.migratedHeight,
      "Page height parity",
    );
    assert.ok(
      result.pixelDifference !== null && result.pixelDifference < 0.001,
      `Visual parity ${result.width} ${result.route}`,
    );
  }
  assert.deepEqual(errors, [], "Browser runtime errors");
  console.log(
    "Interaction checks and isolated end-to-end enquiry tests passed. No live leads submitted.",
  );
} finally {
  await fs.writeFile(
    path.join(output, "comparison.json"),
    JSON.stringify({ results, errors }, null, 2),
  );
  await fs.writeFile(path.join(output, "server.log"), serverLog);
  await browser?.close();
  next.kill();
  await Promise.all([
    new Promise((r) => reference.close(r)),
    new Promise((r) => sheets.close(r)),
  ]);
  await fs.rm(temporary, { recursive: true, force: true });
}
