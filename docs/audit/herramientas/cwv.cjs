const { chromium } = require(process.argv[2] + "/node_modules/playwright");

const targets = process.argv.slice(3);

async function measure(browser, url, mobile) {
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 } }
  );
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (mobile) {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8,
    });
  }
  await page.addInitScript(() => {
    window.__cwv = { lcp: 0, lcpEl: "", cls: 0 };
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__cwv.lcp = e.startTime;
        window.__cwv.lcpEl = e.element ? e.element.tagName + "." + (e.element.className || "").toString().slice(0, 60) + " " + (e.url || "").slice(-50) : "";
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cwv.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  let bytes = 0;
  page.on("response", async (r) => {
    try { const h = await r.allHeaders(); bytes += Number(h["content-length"] || 0); } catch {}
  });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(3000);
  const res = await page.evaluate(() => {
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    const nav = performance.getEntriesByType("navigation")[0];
    const reqs = performance.getEntriesByType("resource");
    const transfer = reqs.reduce((a, r) => a + (r.transferSize || 0), 0) + (nav.transferSize || 0);
    return {
      fcp: fcp ? Math.round(fcp.startTime) : null,
      lcp: Math.round(window.__cwv.lcp),
      lcpEl: window.__cwv.lcpEl,
      cls: Number(window.__cwv.cls.toFixed(3)),
      ttfb: Math.round(nav.responseStart),
      load: Math.round(nav.loadEventEnd),
      requests: reqs.length + 1,
      transferKB: Math.round(transfer / 1024),
    };
  });
  await ctx.close();
  return { url, mode: mobile ? "mobile 4xCPU slow-4G" : "desktop unthrottled", ...res };
}

(async () => {
  const browser = await chromium.launch();
  for (const url of targets) {
    for (const mobile of [false, true]) {
      try { console.log(JSON.stringify(await measure(browser, url, mobile))); }
      catch (e) { console.log(JSON.stringify({ url, mobile, error: String(e).slice(0, 200) })); }
    }
  }
  await browser.close();
})();
