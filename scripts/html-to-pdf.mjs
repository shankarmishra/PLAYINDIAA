import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HTML_URL = process.env.PDF_URL || 'http://localhost:8765/PROJECT_REPORT.html';
const OUT_PATH = process.env.PDF_OUT || path.resolve(__dirname, '..', 'docs', 'PROJECT_REPORT.pdf');

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext();
const page = await ctx.newPage();
await page.goto(HTML_URL, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });

await page.pdf({
  path: OUT_PATH,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' },
});

await browser.close();
console.log('wrote', OUT_PATH);
