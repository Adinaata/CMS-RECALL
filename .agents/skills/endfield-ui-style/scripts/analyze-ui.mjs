/**
 * Reusable Playwright UI & Design Token Analyzer
 * Usage:
 *   node .agents/skills/endfield-ui-style/scripts/analyze-ui.mjs <url> [outputDir]
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const targetUrl = process.argv[2] || 'https://endfield.gryphline.com/en-us#operator';
const outDir = path.resolve(process.argv[3] || './ui-analysis');
fs.mkdirSync(outDir, { recursive: true });

const require = createRequire(path.resolve('./package.json'));
const { chromium } = require('playwright');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
await page.waitForTimeout(3000);
await page.screenshot({ path: path.join(outDir, 'desktop.png'), fullPage: false });

const analysis = await page.evaluate(() => {
  const tally = (map, key) => {
    if (!key) return;
    map.set(key, (map.get(key) || 0) + 1);
  };
  const top = (map, n = 12) =>
    Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([value, count]) => ({ value, count }));

  const bgColors = new Map();
  const textColors = new Map();
  const fonts = new Map();
  const fontSizes = new Map();

  for (const el of Array.from(document.querySelectorAll('*')).slice(0, 1500)) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    const cs = getComputedStyle(el);
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') tally(bgColors, cs.backgroundColor);
    tally(textColors, cs.color);
    tally(fonts, cs.fontFamily);
    tally(fontSizes, cs.fontSize);
  }

  const loadedFonts = Array.from(document.fonts)
    .filter((f) => f.status === 'loaded')
    .map((f) => `${f.family} (${f.weight})`);

  return {
    title: document.title,
    url: location.href,
    scrollHeight: document.documentElement.scrollHeight,
    topBgColors: top(bgColors),
    topTextColors: top(textColors),
    topFonts: top(fonts),
    topFontSizes: top(fontSizes),
    loadedFonts: Array.from(new Set(loadedFonts)),
    mediaCounts: {
      canvases: document.querySelectorAll('canvas').length,
      svgs: document.querySelectorAll('svg').length,
      videos: document.querySelectorAll('video').length,
      imgs: document.querySelectorAll('img').length,
    },
  };
});

fs.writeFileSync(path.join(outDir, 'analysis.json'), JSON.stringify(analysis, null, 2));

await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(outDir, 'mobile.png'), fullPage: false });

await browser.close();
console.log(`UI analysis saved to ${outDir}`);
