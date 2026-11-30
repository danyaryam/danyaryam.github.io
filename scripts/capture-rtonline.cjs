const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'images', 'projects');

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    console.log('Navigating to RTOnline...');
    await page.goto('https://rtonline-v2.venturo.pro/perum-bumi-palapa', {
      waitUntil: 'domcontentloaded',
      timeout: 20000,
    });
    console.log('Page loaded, waiting 4s for client hydration...');
    await sleep(4000);

    await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-gate.png') });
    console.log('Saved rtonline-gate.png');

    // Type PIN 1122
    const pinInputs = await page.$$('input');
    console.log('Found inputs:', pinInputs.length);

    if (pinInputs.length >= 4) {
      await pinInputs[0].type('1');
      await pinInputs[1].type('1');
      await pinInputs[2].type('2');
      await pinInputs[3].type('2');
    } else if (pinInputs.length > 0) {
      await pinInputs[0].type('1122');
    }

    // Also check for on-screen numpad buttons with 1 and 2
    const buttons = await page.$$('button');
    for (const b of buttons) {
      const text = await (await b.getProperty('textContent')).jsonValue();
      // if there are number buttons
    }

    await sleep(2000);
    // Press enter
    await page.keyboard.press('Enter');
    await sleep(4000);

    await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-1.png') });
    console.log('Saved rtonline-1.png (Beranda/Post-Pin)');

    // Look for tabs / links: Keuangan, Iuran, Warga, Peraturan
    const navLinks = await page.$$('a, button');
    for (const link of navLinks) {
      const text = (await (await link.getProperty('textContent')).jsonValue() || '').trim();
      if (text.includes('Keuangan') || text.includes('Kas') || text.includes('Laporan')) {
        console.log('Clicking Keuangan:', text);
        await link.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-2.png') });
        console.log('Saved rtonline-2.png');
        break;
      }
    }

    const wargaLinks = await page.$$('a, button');
    for (const link of wargaLinks) {
      const text = (await (await link.getProperty('textContent')).jsonValue() || '').trim();
      if (text.includes('Warga') || text.includes('Data') || text.includes('Iuran') || text.includes('Tunggakan')) {
        console.log('Clicking Warga/Iuran:', text);
        await link.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-3.png') });
        console.log('Saved rtonline-3.png');
        break;
      }
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await browser.close();
  }
}

run();
