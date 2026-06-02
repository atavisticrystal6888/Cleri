import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const [, , ...args] = process.argv;
const options = Object.fromEntries(
  args.map((arg) => {
    const [key, ...rest] = arg.replace(/^--/, '').split('=');
    return [key, rest.join('=') || 'true'];
  }),
);

const outputDir = path.resolve(options.outputDir || 'evidence');
await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  channel: 'chrome',
  headless: options.headless !== 'false',
});

const context = await browser.newContext({
  viewport: {
    width: Number(options.width || 1280),
    height: Number(options.height || 960),
  },
  httpCredentials: options.username
    ? { username: options.username, password: options.password || '' }
    : undefined,
});

const page = await context.newPage();
const consoleMessages = [];
const pageErrors = [];

page.on('console', (msg) => {
  consoleMessages.push({
    type: msg.type(),
    text: msg.text(),
  });
});

page.on('pageerror', (err) => {
  pageErrors.push(err.message);
});

const url = options.url;
if (!url) {
  throw new Error('Missing required --url option');
}

await page.goto(url, { waitUntil: 'networkidle', timeout: Number(options.timeout || 60000) });

if (options.delay) {
  await page.waitForTimeout(Number(options.delay));
}

const prefix = options.prefix || 'capture';
const slug = prefix.replace(/[^\w.-]+/g, '_');
const screenshotPath = path.join(outputDir, `${slug}.png`);
const htmlPath = path.join(outputDir, `${slug}.html`);
const metaPath = path.join(outputDir, `${slug}.json`);

await page.screenshot({ path: screenshotPath, fullPage: true });

const meta = await page.evaluate(() => {
  const visibleText = document.body?.innerText || '';
  const buttons = [...document.querySelectorAll('button, [role="button"], a')]
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      text: (el.textContent || '').replace(/\s+/g, ' ').trim(),
      href: el instanceof HTMLAnchorElement ? el.href : null,
      disabled:
        el instanceof HTMLButtonElement
          ? el.disabled
          : el.getAttribute('aria-disabled') === 'true',
    }))
    .filter((item) => item.text);

  const inputs = [...document.querySelectorAll('input, textarea, select')].map((el) => ({
    tag: el.tagName.toLowerCase(),
    type: el.getAttribute('type'),
    name: el.getAttribute('name'),
    placeholder: el.getAttribute('placeholder'),
    value: 'value' in el ? el.value : null,
    ariaLabel: el.getAttribute('aria-label'),
  }));

  return {
    title: document.title,
    url: window.location.href,
    visibleText: visibleText.slice(0, 12000),
    buttons: buttons.slice(0, 100),
    inputs,
  };
});

await fs.writeFile(htmlPath, await page.content(), 'utf8');
await fs.writeFile(
  metaPath,
  JSON.stringify(
    {
      capturedAt: new Date().toISOString(),
      meta,
      consoleMessages,
      pageErrors,
    },
    null,
    2,
  ),
  'utf8',
);

console.log(JSON.stringify({ screenshotPath, htmlPath, metaPath, finalUrl: page.url(), title: await page.title() }, null, 2));

await browser.close();
