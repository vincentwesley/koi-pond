// README demo clip: 10 s of the pond, looping. The clock is stepped by hand, so the clip is smooth on any machine.
// Animated WebP, not GIF: it plays in a README the same way at an eighth of the size (the moving water defeats GIF).
// Usage: npm run build && node scripts/demo-clip.mjs   (needs ffmpeg with libwebp; writes docs/screenshots/demo.webp)
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const PORT = 4432, W = 480, H = 270, FPS = 10, SECONDS = 10, STEP = 1000 / 60;
const OUT = process.argv[2] ?? "docs/screenshots/demo.webp";
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(PORT), "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore" });
const base = `http://127.0.0.1:${PORT}/`;
const dir = mkdtempSync(join(tmpdir(), "koi-demo-"));

try {
  for (let i = 0; i < 50; i++) { try { await fetch(base); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
  await page.addInitScript(() => {
    let now = 0, id = 0, seed = 7;
    const queue = new Map();
    Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    performance.now = () => now;
    window.requestAnimationFrame = (f) => { queue.set(++id, f); return id; };
    window.cancelAnimationFrame = (i) => queue.delete(i);
    window.__step = (ms) => { now += ms; const q = [...queue.values()]; queue.clear(); for (const f of q) f(now); };
  });
  await page.goto(`${base}?embed=1&time=day&season=spring`);
  await page.waitForTimeout(500);
  // Koi spread out first; then tap twice during the clip so they come over.
  const step = (n) => page.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms); }, [n, STEP]);
  for (let i = 0; i < 10; i++) await step(30);
  const taps = { 8: [0.62, 0.42], 50: [0.4, 0.6] };
  for (let f = 0; f < FPS * SECONDS; f++) {
    if (taps[f]) await page.mouse.click(W * taps[f][0], H * taps[f][1]);
    const url = await page.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms); return document.querySelector("#pond").toDataURL("image/png"); }, [30 / FPS, STEP]);
    writeFileSync(join(dir, `${String(f).padStart(3, "0")}.png`), Buffer.from(url.split(",")[1], "base64"));
  }
  await browser.close();
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", join(dir, "%03d.png"), "-c:v", "libwebp_anim", "-quality", "26", "-compression_level", "6", "-loop", "0", OUT], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed");
  console.log(`${OUT}: ${Math.round(statSync(OUT).size / 1000)} KB`);
} finally {
  server.kill();
  rmSync(dir, { recursive: true, force: true });
}
