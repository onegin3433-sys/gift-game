import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve("public");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
  ".png": "image/png",
  ".webp": "image/webp"
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://127.0.0.1");
    let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) && file !== root) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    const stat = await fs.stat(file).catch(() => null);
    if (stat?.isDirectory()) file = path.join(file, "index.html");
    const body = await fs.readFile(file);
    res.writeHead(200, {
      "Content-Type": mime[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
});

await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
let browser;
try {
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 600, height: 680 } });
  page.on("console", message => {
    if (message.type() === "error") console.error("BROWSER:", message.text());
  });
  page.on("pageerror", error => console.error("PAGE ERROR:", error.message));
  page.on("requestfailed", request => console.error("REQUEST FAILED:", request.url(), request.failure()?.errorText));
  page.on("response", response => {
    if (response.status() >= 400) console.error("HTTP ERROR:", response.status(), response.url());
  });
  await page.goto("http://127.0.0.1:4173/vpn-preview-assets/", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForFunction(() => {
    const status = document.querySelector("#status")?.textContent || "";
    return status.includes("ОРИГИНАЛЬНАЯ АНИМАЦИЯ TELEGRAM") || status.startsWith("ОШИБКА:");
  }, null, { timeout: 45000 });
  const statusText = await page.locator("#status").innerText();
  if (!statusText.includes("ОРИГИНАЛЬНАЯ АНИМАЦИЯ TELEGRAM")) {
    throw new Error("Telegram TGS renderer reported: " + statusText);
  }
  await page.waitForFunction(() => (window.__vpnTgsFrame || 0) > 10, null, { timeout: 15000 });
  await page.waitForTimeout(500);
  const canvas = page.locator("#player canvas");
  const box = await canvas.boundingBox();
  if (!box || box.width < 100 || box.height < 100) throw new Error("TGS canvas has invalid dimensions: " + JSON.stringify(box));
  await page.screenshot({ path: "vpn-preview-smoke.png" });
  console.log("TGS_RENDERED_FRAME:", await page.evaluate(() => window.__vpnTgsFrame), "CANVAS:", JSON.stringify(box));
  console.log("TGS_PREVIEW_OK: original Telegram animation loaded and canvas is present.");
} catch (error) {
  console.error("TGS_PREVIEW_FAILED:", error);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
}
