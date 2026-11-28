// shots.mjs — mengambil 4 screenshot real-render situs dengan Playwright.
// Jalankan dari direktori entry selagi `node serve.ts` berjalan di port 8080.
// Menunggu window.__shotReady sebelum memotret, lalu menyimpan JPEG <= 256 KiB.

import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const CHROME = process.env.HOME + '/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const BASE = 'http://localhost:8080';
const OUT = new URL('./screenshots/', import.meta.url).pathname;

const SHOTS = [
  { file: '1-beranda.jpg', path: '#/', width: 1280, height: 800 },
  { file: '2-ekonomi.jpg', path: '#/ekonomi', width: 1280, height: 800 },
  { file: '3-daerah.jpg', path: '#/daerah', width: 1280, height: 800 },
  { file: '4-ponsel.jpg', path: '#/', width: 390, height: 844 },
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
for (const s of SHOTS) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(BASE + '/' + s.path, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
  await page.waitForTimeout(400);
  const buf = await page.screenshot({ type: 'jpeg', quality: 80 });
  writeFileSync(join(OUT, s.file), buf);
  console.log(s.file, buf.length, 'bytes', errors.length ? 'ERRORS: ' + errors.join(' | ') : 'ok');
  await page.close();
}
await browser.close();
console.log('done');
