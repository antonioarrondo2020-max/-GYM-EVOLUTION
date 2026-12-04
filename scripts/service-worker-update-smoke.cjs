"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const swTemplate = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const updateScript = fs.readFileSync(path.join(root, "update.js"), "utf8");
let release = 1;

function send(res, status, type, body) {
  res.writeHead(status, { "content-type": type, "cache-control": "no-store" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;
  if (pathname === "/" || pathname === "/index.html") {
    return send(res, 200, "text/html; charset=utf-8",
      '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>' +
      '<body><main>GYM EVOLUTION update harness · <strong id="release">' + release + '</strong></main>' +
      '<script>window.GymI18n={language:"es"};window.APP_PAGE_RELEASE=' + release + ';</script><script src="/update.js"></script></body></html>');
  }
  if (pathname === "/update.js") return send(res, 200, "text/javascript; charset=utf-8", updateScript);
  if (pathname === "/sw.js") return send(res, 200, "text/javascript; charset=utf-8", swTemplate.replace("__GE_SW_BUILD_VERSION__", "update-test-" + release));
  if (pathname === "/app-version.js") {
    const config = { semver: "0.0." + release, label: "TEST-" + release, buildId: "update-test-" + release, revision: "test" + release, cache: "gym-evolution-update-test-" + release };
    return send(res, 200, "text/javascript; charset=utf-8", "self.GE_APP_VERSION=Object.freeze(" + JSON.stringify(config) + ");");
  }
  if (pathname === "/manifest.webmanifest") return send(res, 200, "application/manifest+json", '{"name":"Update test","start_url":"/"}');
  if (pathname === "/icon.svg") return send(res, 200, "image/svg+xml", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1"/></svg>');
  if (pathname === "/icon-192.png" || pathname === "/icon-512.png") return send(res, 200, "image/png", Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXioAAAAASUVORK5CYII=", "base64"));
  if (pathname === "/i18n.js") return send(res, 200, "text/javascript; charset=utf-8", "window.GymI18n={language:'es'};");
  return send(res, 404, "text/plain; charset=utf-8", "Not found");
});

(async () => {
  const errors = [];
  let browser;
  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    const baseUrl = "http://127.0.0.1:" + server.address().port + "/";
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));

    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 30000 });
    // The production update manager intentionally reloads once when the first worker takes control.
    // Wait for that initial-install reload to finish before beginning the upgrade scenario.
    await page.waitForFunction(() => performance.getEntriesByType("navigation")[0]?.type === "reload", null, { timeout: 15000 });
    const firstCache = await page.evaluate(async () => (await caches.keys()).filter(key => key.startsWith("gym-evolution-update-test-")));
    if (!firstCache.includes("gym-evolution-update-test-1")) throw new Error("No se creó la caché inicial: " + JSON.stringify(firstCache));

    release = 2;
    const updateNavigations = [];
    page.on("framenavigated", frame => { if (frame === page.mainFrame()) updateNavigations.push(frame.url()); });
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await page.waitForFunction(() => {
      const notice = document.querySelector('aside[role="status"]');
      return notice && notice.style.display === "block";
    }, null, { timeout: 30000 });
    const noticeText = await page.locator('aside[role="status"]').innerText();
    if (!noticeText.includes("nueva versión")) throw new Error("No se anunció la nueva versión: " + noticeText);

    await page.locator('aside[role="status"] button').first().click();
    await page.waitForFunction(() => window.APP_PAGE_RELEASE === 2, null, { timeout: 30000 });
    await page.waitForTimeout(500);
    if (updateNavigations.length !== 1) throw new Error("La actualización no produjo exactamente una recarga controlada: " + JSON.stringify(updateNavigations));

    const afterUpdate = await page.evaluate(async () => ({
      release: window.APP_PAGE_RELEASE,
      controller: !!navigator.serviceWorker.controller,
      cacheKeys: await caches.keys(),
      noticeVisible: document.querySelector('aside[role="status"]')?.style.display === "block"
    }));
    if (afterUpdate.release !== 2 || !afterUpdate.controller || afterUpdate.noticeVisible) {
      throw new Error("La app no quedó estable tras actualizar: " + JSON.stringify(afterUpdate));
    }
    if (afterUpdate.cacheKeys.includes("gym-evolution-update-test-1") || !afterUpdate.cacheKeys.includes("gym-evolution-update-test-2")) {
      throw new Error("No se limpió la caché antigua o falta la nueva: " + JSON.stringify(afterUpdate.cacheKeys));
    }

    await context.setOffline(true);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.APP_PAGE_RELEASE === 2, null, { timeout: 15000 });
    await context.setOffline(false);
    if (errors.length) throw new Error("Errores JavaScript: " + errors.join(" | "));

    console.log("Service Worker update lifecycle: OK");
    console.log("Primera instalación y control de página: OK");
    console.log("Nueva versión detectada y aviso visible: OK");
    console.log("Actualización manual, activación y una sola recarga: OK");
    console.log("Caché antigua eliminada y caché nueva activa: OK");
    console.log("Arranque desde caché sin conexión: OK");
  } catch (error) {
    console.error("SERVICE WORKER UPDATE TEST: FAIL");
    console.error(error.stack || error);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})();
