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
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    console.log('Navigating to BRK Inventory...');
    await page.goto('https://brk-inventory-fe.vercel.app/', { waitUntil: 'networkidle2', timeout: 35000 });
    await sleep(2500);

    const emailInput = await page.$('input[type="email"], input[name="email"], input[type="text"]');
    const passInput = await page.$('input[type="password"]');

    if (emailInput && passInput) {
      console.log('Typing credentials...');
      await emailInput.type('adminsuper@bumirojokoyo.com');
      await passInput.type('Panci1407*');
      await sleep(500);
      await page.keyboard.press('Enter');
      await sleep(4500);
    }

    // Capture 1: Main Dashboard
    await page.screenshot({ path: path.join(OUT_DIR, 'brk-1.png') });
    console.log('Saved brk-1.png (Dashboard)');

    // Look for links in sidebar: Master Data, Inbound, Peminjaman, Pengeluaran, Audit
    const links = await page.$$('a, li.MuiListItem-root, .MuiButtonBase-root');
    console.log('Found sidebar elements:', links.length);

    // Let's click on each section
    for (const l of links) {
      const text = (await (await l.getProperty('textContent')).jsonValue() || '').trim();
      if (text.includes('Barang') || text.includes('Master') || text.includes('Katalog') || text.includes('Asset')) {
        console.log('Clicking Master Data / Barang:', text);
        await l.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'brk-2.png') });
        console.log('Saved brk-2.png (Master Barang)');
        break;
      }
    }

    const links2 = await page.$$('a, li.MuiListItem-root, .MuiButtonBase-root');
    for (const l of links2) {
      const text = (await (await l.getProperty('textContent')).jsonValue() || '').trim();
      if (text.includes('Inbound') || text.includes('Penerimaan') || text.includes('Masuk')) {
        console.log('Clicking Inbound / Penerimaan:', text);
        await l.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'brk-inbound.png') });
        console.log('Saved brk-inbound.png');
        break;
      }
    }

    const links3 = await page.$$('a, li.MuiListItem-root, .MuiButtonBase-root');
    for (const l of links3) {
      const text = (await (await l.getProperty('textContent')).jsonValue() || '').trim();
      if (text.includes('Peminjaman') || text.includes('Pengeluaran') || text.includes('Keluar') || text.includes('Transaksi')) {
        console.log('Clicking Peminjaman / Transaksi:', text);
        await l.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'brk-3.png') });
        console.log('Saved brk-3.png (Peminjaman / Transaksi)');
        break;
      }
    }

  } catch (err) {
    console.error('BRK capture error:', err);
  } finally {
    await browser.close();
  }
}

run();
