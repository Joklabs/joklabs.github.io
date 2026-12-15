const fs = require("fs"),
  { chromium } = require("playwright"),
  { AxeBuilder } = require("@axe-core/playwright"),
  assert = require("node:assert");
const live = process.argv.includes("--live"),
  base = live ? "https://joklabs.github.io" : "http://127.0.0.1:8263";
const server = live ? null : require("./serve.cjs");
const out = "qa/results/" + (live ? "public" : "captures");
fs.mkdirSync(out, { recursive: true });
const paths = [
  ...fs
    .readFileSync("sitemap.xml", "utf8")
    .matchAll(/<loc>https:\/\/joklabs.github.io([^<]+)/g),
].map((m) => m[1]);
const errors = [],
  axe = [],
  metrics = [],
  external = new Set(),
  assets = new Set();
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  try {
    const ctx = await b.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
    });
    let p = await ctx.newPage();
    p.setDefaultTimeout(7500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push([r.status(), r.url()]);
      if (r.url().includes("/assets/")) assets.add(r.url());
    });
    const go = async (path) => {
      let response = await p.goto(base + path, { timeout: 30000 });
      assert.equal(response.status(), 200);
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      const report = await p.evaluate(() => ({
        lang: document.documentElement.lang,
        h: document.querySelectorAll("h1").length,
        links: [...document.links].map((a) => a.href),
        width: document.documentElement.scrollWidth - innerWidth,
        missing: [...document.links].some(
          (a) =>
            a.hash &&
            a.pathname === location.pathname &&
            !document.getElementById(a.hash.slice(1)),
        ),
        leak:
          document.body.innerText.includes("undefined") ||
          document.body.innerText.includes("|"),
      }));
      if (
        report.width > 1 ||
        report.h !== 1 ||
        report.missing ||
        report.leak ||
        report.lang !== (path.startsWith("/en/") ? "en" : "fr")
      )
        errors.push([
          path,
          report.width,
          report.h,
          report.lang,
          report.missing,
          report.leak,
        ]);
      report.links.forEach((h) => {
        if (!h.startsWith(base + "/")) external.add(h);
        else if (!paths.includes(new URL(h).pathname)) errors.push(h);
      });
    };
    const click = (sel) => p.locator(sel).first().click();
    const snap = async (n) =>
      p.screenshot({ path: out + "/" + n + ".jpg", quality: 92 });
    for (const [width, height] of [
      [1440, 900],
      [360, 800],
      [390, 844],
      [768, 1024],
      [1280, 720],
      [1920, 1080],
      [2560, 1440],
    ]) {
      await p.setViewportSize({ width, height });
      await go("/");
      await p.waitForTimeout(260);
      metrics.push(
        await p.evaluate(() => ({
          width: innerWidth,
          loadMs: Math.round(
            performance.getEntriesByType("navigation")[0].loadEventEnd,
          ),
          transfer: [
            ...performance.getEntriesByType("navigation"),
            ...performance.getEntriesByType("resource"),
          ].reduce((a, r) => a + r.transferSize, 0),
          paint: Math.round(
            performance.getEntriesByName("first-contentful-paint")[0]
              ?.startTime || 0,
          ),
        })),
      );
      await snap(width + "x" + height);
      if (width < 961) {
        await click("#menu");
        assert(await p.isVisible("nav"));
        await p.keyboard.press("Escape");
        assert(!(await p.isVisible("nav")));
        await click("#menu");
        await click('nav a[href="/addons/"]');
        await p.waitForURL("**/addons/");
      }
      if (!live || width === 390 || width === 1440)
        for (const path of [
          "/en/",
          "/addons/",
          "/addons/warbringer/",
          "/about/",
          "/support/",
          "/en/addons/crafterfinder/",
        ]) {
          await go(path);
          if ([390, 1440].includes(width))
            await snap(width + path.replaceAll("/", "-"));
        }
      console.log("viewport", width);
    }
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const path of paths) {
      await go(path);
      if (await p.locator("details").count()) {
        await p.locator("summary").first().focus();
        await p.keyboard.press("Enter");
        assert(
          await p
            .locator("details")
            .first()
            .evaluate((d) => d.open),
        );
      }
      for (let el of await p.locator(".zoom").all()) {
        await el.click();
        await p.waitForSelector("dialog[open] img");
        await p.keyboard.press("Escape");
      }
      if (
        !live &&
        [
          "/",
          "/addons/",
          "/support/",
          "/addons/crafterfinder/",
          "/en/faq/",
        ].includes(path)
      ) {
        let results = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        axe.push([
          path,
          results.violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target).slice(0, 3),
          ]),
        ]);
      }
    }
    console.log("routes", paths.length, "axe", JSON.stringify(axe));
    await go("/");
    await click("#dragon");
    assert(await p.isVisible("#bubble"));
    await snap("dragon");
    for (let i = 1; i < 5; i++) await click("#dragon");
    assert(await p.locator("body.gold").count());
    await click(".mute");
    await p.reload();
    assert(!(await p.isVisible("#dragon")));
    await click("#toggle");
    assert(await p.isVisible("#dragon"));
    await click(".lang a[lang=en]");
    await p.waitForURL(base + "/en/");
    await p.reload();
    assert.equal(await p.evaluate(() => localStorage.getItem("jl-lang")), "en");
    await click(".lang a[lang=fr]");
    await p.waitForURL(base + "/");
    await click(".copy .primary");
    await p.waitForURL(base + "/addons/");
    await p.fill("input[type=search]", "economie");
    assert.equal(await p.locator(".card:visible").count(), 2);
    await p.fill("input[type=search]", "metiers");
    assert.equal(await p.locator(".card:visible").count(), 1);
    await p.selectOption("#state", "dev");
    assert.equal(await p.locator(".card:visible").count(), 0);
    await p.fill("input[type=search]", "");
    assert.equal(await p.locator(".card:visible").count(), 2);
    await p.selectOption("#category", "twinkguard");
    assert.equal(await p.locator(".card:visible").count(), 1);
    await click(".card:visible .emblem");
    await p.waitForURL("**/addons/twinkguard/");
    await click("#share");
    assert.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      p.url(),
    );
    await go("/");
    await click(".copy .btn:last-child");
    await p.waitForURL("**/about/");
    await go("/news/");
    await p.selectOption("#topic", "1");
    assert.equal(await p.locator("[data-topic]:visible").count(), 1);
    await p.selectOption("#project", "rollguard");
    assert(await p.isVisible("#none"));
    await p.selectOption("#topic", "0");
    assert.equal(await p.locator("[data-topic]:visible").count(), 1);
    for (const prefix of ["/", "/en/"]) {
      await go(prefix + "downloads/");
      assert.equal(
        await p.locator('.download-list a[href*="curseforge.com"]').count(),
        3,
      );
      assert.equal(await p.locator(".download-list article").count(), 5);
      await go(prefix);
      assert.equal(await p.locator("#community a").count(), 5);
      await click('footer a[href="#top"]');
      assert.equal(await p.evaluate(() => scrollY), 0);
      const seen = new Set();
      for (let n = 0; n < 12; n++) {
        await click("#dragon");
        await p.locator("#dragon img").evaluate((i) => i.decode());
        seen.add(await p.locator("#bubble span").innerText());
      }
      assert.equal(seen.size, 12);
      await p.keyboard.press("Escape");
    }
    if (live) {
      for (let file of fs
        .readdirSync("assets", { recursive: true })
        .filter((x) => /\.(webp|avif|svg|woff2)$/.test(x))) {
        let path = "assets/" + file.replaceAll("\\", "/");
        let response = await ctx.request.get(base + "/" + path);
        assert(response.ok(), path);
        assert((await response.body()).equals(fs.readFileSync(path)), path);
      }
    }
    console.log(
      "interactions ok",
      JSON.stringify(metrics),
      errors.slice(0, 6),
      assets.size,
    );
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
    server?.close();
    fs.writeFileSync(
      out + "/results.json",
      JSON.stringify(
        { metrics, errors, axe, assets: [...assets], external: [...external] },
        null,
        2,
      ),
    );
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
