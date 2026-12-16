import puppeteer from 'puppeteer';
import { mkdir } from 'node:fs/promises';

const BASE = 'http://127.0.0.1:5173/';
const OUT = '/opt/cursor/artifacts';

const DET = {
  name: 'Ida Pell',
  face: 0,
  tone: 1,
  brows: 3,
  eyes: 0,
  nose: 3,
  mouth: 1,
  hair: 0,
  hairInk: 0,
  whiskers: 1,
  hat: 1,
  coat: 0,
  coatInk: 1,
  extra: 0,
};

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function click(page, sel) {
  await page.waitForSelector(sel, { timeout: 15000 });
  await page.click(sel);
  await wait(350);
}

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1400,900'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 2 });

await page.goto(BASE, { waitUntil: 'networkidle0' });
await page.evaluate((d) => {
  localStorage.setItem('mm-detective', JSON.stringify(d));
  localStorage.setItem('mm-sound', 'off');
}, DET);
await page.reload({ waitUntil: 'networkidle0' });
await wait(400);
await page.screenshot({ path: `${OUT}/mm-menu.png`, fullPage: true });

if (await page.$('[data-act="go-create"]')) await click(page, '[data-act="go-create"]');
else await click(page, '.texty[data-act="go-create"]');
await page.type('#det-name', 'Ida Pell', { delay: 20 });
for (const face of [0, 2, 6]) {
  await click(page, `[data-part="face"][data-val="${face}"]`);
  await wait(300);
  await page.screenshot({ path: `${OUT}/mm-creator-face-${face}.png`, fullPage: true });
}

await click(page, '[data-act="menu"]');
await click(page, '[data-act="solo"]');
for (let i = 0; i < 4; i++) await click(page, '[data-act="brief-next"]');
await page.waitForSelector('[data-arg="bay"]');

await click(page, '[data-arg="bay"]');
await wait(500);
await page.screenshot({ path: `${OUT}/mm-repair-bay.png`, fullPage: true });

await click(page, '[data-arg="hall"]');
await wait(500);
await page.screenshot({ path: `${OUT}/mm-front-hall.png`, fullPage: true });

await click(page, '[data-arg="bay"]');
await wait(300);
await click(page, '[data-act="exam"][data-arg="broadcast"]');
await wait(600);
await page.screenshot({ path: `${OUT}/mm-clue-closeup.png`, fullPage: true });
await click(page, '[data-act="close-clue"]');

const spots = ['notepad', 'nail', 'boots', 'broadcast'];
for (const spot of spots) {
  const el = await page.$(`[data-act="exam"][data-arg="${spot}"]`);
  if (!el) {
    const room = spot === 'nail' || spot === 'boots' ? 'hall' : 'bay';
    await click(page, `[data-arg="${room}"]`);
    await wait(300);
  }
  const again = await page.$(`[data-act="exam"][data-arg="${spot}"]`);
  if (again) {
    await again.click();
    await wait(250);
    const close = await page.$('[data-act="close-clue"]');
    if (close) await close.click();
    await wait(200);
  }
}

await click(page, '[data-act="open-accuse"]');
await click(page, '[data-act="pick-suspect"][data-arg="sera"]');
for (const id of ['broadcast', 'notepad', 'nail']) {
  const p = await page.$(`[data-act="pin-proof"][data-arg="${id}"]`);
  if (p) await p.click();
  await wait(150);
}
await click(page, '[data-act="file-charge"]');
await wait(800);
await page.screenshot({ path: `${OUT}/mm-ending.png`, fullPage: true });

await browser.close();
console.log('Screenshots saved to', OUT);