const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'images', 'projects');

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function captureLMS(browser) {
  console.log('--- Capturing LMS Venturo ---');
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    await page.goto('https://lms-app.venturo.pro/', { waitUntil: 'networkidle2', timeout: 30000 });
    await sleep(2500);
    await page.screenshot({ path: path.join(OUT_DIR, 'lms-1.png') });
    console.log('Captured lms-1.png (Landing/Catalog)');

    // Look for courses or links to click
    const courseCard = await page.$('a[href*="/course"], .course-card, .card');
    if (courseCard) {
      await courseCard.click();
      await sleep(3000);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-2.png') });
      console.log('Captured lms-2.png (Course Detail)');
    } else {
      // scroll down for another view
      await page.evaluate(() => window.scrollBy(0, 700));
      await sleep(1500);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-2.png') });
      console.log('Captured lms-2.png (Scrolled Section)');
    }

    // Check login or another page
    const loginBtn = await page.$('a[href*="login"], a[href*="sign-in"], button:has-text("Masuk")');
    if (loginBtn) {
      await loginBtn.click();
      await sleep(2500);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-3.png') });
      console.log('Captured lms-3.png (Login/Portal)');
    } else {
      await page.evaluate(() => window.scrollBy(0, 1400));
      await sleep(1500);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-3.png') });
      console.log('Captured lms-3.png (Footer/Curriculum)');
    }
  } catch (err) {
    console.error('Error capturing LMS:', err.message);
  } finally {
    await page.close();
  }
}

async function captureRTOnline(browser) {
  console.log('--- Capturing RTOnline v2 ---');
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    await page.goto('https://rtonline-v2.venturo.pro/perum-bumi-palapa', { waitUntil: 'networkidle2', timeout: 30000 });
    await sleep(2000);
    await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-gate.png') });
    console.log('Captured rtonline-gate.png');

    // Enter PIN 1122
    // Look for pin input or digits
    const pinInputs = await page.$$('input[type="password"], input[type="text"], input[type="tel"], input');
    if (pinInputs.length > 0) {
      // Check if it's 4 separate inputs or 1 input
      if (pinInputs.length >= 4) {
        await pinInputs[0].type('1');
        await pinInputs[1].type('1');
        await pinInputs[2].type('2');
        await pinInputs[3].type('2');
      } else {
        await pinInputs[0].type('1122');
      }
      console.log('Typed PIN 1122');
      await sleep(1000);

      // Look for submit or enter
      await page.keyboard.press('Enter');
      await sleep(3500);
    }

    // Capture Beranda
    await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-1.png') });
    console.log('Captured rtonline-1.png (Beranda)');

    // Click Keuangan / Iuran
    const keuanganLink = await page.$('a[href*="keuangan"], a[href*="iuran"], button:has-text("Keuangan")');
    if (keuanganLink) {
      await keuanganLink.click();
      await sleep(2500);
      await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-2.png') });
      console.log('Captured rtonline-2.png (Keuangan/Iuran)');
    } else {
      // Try finding nav links
      const links = await page.$$('nav a, header a, .nav-link, a');
      for (const l of links) {
        const text = await (await l.getProperty('textContent')).jsonValue();
        if (text && (text.includes('Keuangan') || text.includes('Iuran') || text.includes('Kas'))) {
          await l.click();
          await sleep(2500);
          await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-2.png') });
          console.log('Captured rtonline-2.png (' + text.trim() + ')');
          break;
        }
      }
    }

    // Click Warga or Peraturan
    const wargaLinks = await page.$$('nav a, header a, .nav-link, a');
    for (const l of wargaLinks) {
      const text = await (await l.getProperty('textContent')).jsonValue();
      if (text && (text.includes('Warga') || text.includes('Peraturan') || text.includes('Pengumuman'))) {
        await l.click();
        await sleep(2500);
        await page.screenshot({ path: path.join(OUT_DIR, 'rtonline-3.png') });
        console.log('Captured rtonline-3.png (' + text.trim() + ')');
        break;
      }
    }
  } catch (err) {
    console.error('Error capturing RTOnline:', err.message);
  } finally {
    await page.close();
  }
}

async function captureSantriHub(browser) {
  console.log('--- Capturing SantriHub ---');
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    await page.goto('http://localhost:4200/dashboard', { waitUntil: 'networkidle2', timeout: 30000 });
    await sleep(2000);

    // If redirected to login
    const emailInput = await page.$('input[type="email"], input[name*="email"], input[formcontrolname="email"], input[type="text"]');
    const passInput = await page.$('input[type="password"]');

    if (emailInput && passInput) {
      console.log('Login form detected for SantriHub');
      await emailInput.type('superadmin@santrihub.com');
      await passInput.type('Alhamdulillah1407*');
      await sleep(500);
      await page.keyboard.press('Enter');
      await sleep(4000);
    }

    // Capture main dashboard
    await page.screenshot({ path: path.join(OUT_DIR, 'santrihub-1.png') });
    console.log('Captured santrihub-1.png (Dashboard)');

    // Explore menu items
    const menuItems = await page.$$('fuse-vertical-navigation-basic-item, a[href*="/"], nav a');
    console.log('Found menu items:', menuItems.length);

    if (menuItems.length > 2) {
      // Click 2nd or 3rd menu
      await menuItems[1].click();
      await sleep(2500);
      await page.screenshot({ path: path.join(OUT_DIR, 'santrihub-2.png') });
      console.log('Captured santrihub-2.png (Menu item 2)');

      if (menuItems.length > 3) {
        await menuItems[2].click();
        await sleep(2500);
        await page.screenshot({ path: path.join(OUT_DIR, 'santrihub-3.png') });
        console.log('Captured santrihub-3.png (Menu item 3)');
      }
    }
  } catch (err) {
    console.error('Error capturing SantriHub:', err.message);
  } finally {
    await page.close();
  }
}

async function captureBRK(browser) {
  console.log('--- Capturing BRK Inventory System ---');
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  try {
    await page.goto('https://brk-inventory-fe.vercel.app/', { waitUntil: 'networkidle2', timeout: 35000 });
    await sleep(2500);

    // Fill login: adminsuper@bumirojokoyo.com / Panci1407*
    const emailInput = await page.$('input[type="email"], input[name="email"], input[type="text"]');
    const passInput = await page.$('input[type="password"]');

    if (emailInput && passInput) {
      console.log('Logging in to BRK Inventory System...');
      await emailInput.type('adminsuper@bumirojokoyo.com');
      await passInput.type('Panci1407*');
      await sleep(500);
      await page.keyboard.press('Enter');
      await sleep(4000);
    }

    // Capture dashboard
    await page.screenshot({ path: path.join(OUT_DIR, 'brk-1.png') });
    console.log('Captured brk-1.png (Dashboard/Overview)');

    // Navigate to Inbound or Inventory
    const navLinks = await page.$$('a[href*="/"], nav a, li a');
    for (const l of navLinks) {
      const text = await (await l.getProperty('textContent')).jsonValue();
      if (text && (text.includes('Inbound') || text.includes('Barang') || text.includes('Gudang') || text.includes('Inventory'))) {
        await l.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'brk-2.png') });
        console.log('Captured brk-2.png (' + text.trim() + ')');
        break;
      }
    }

    // Navigate to Peminjaman or Audit
    for (const l of navLinks) {
      const text = await (await l.getProperty('textContent')).jsonValue();
      if (text && (text.includes('Peminjaman') || text.includes('Pengeluaran') || text.includes('Stocktake') || text.includes('Audit'))) {
        await l.click();
        await sleep(3000);
        await page.screenshot({ path: path.join(OUT_DIR, 'brk-3.png') });
        console.log('Captured brk-3.png (' + text.trim() + ')');
        break;
      }
    }
  } catch (err) {
    console.error('Error capturing BRK:', err.message);
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
  });

  try {
    await captureLMS(browser);
    await captureRTOnline(browser);
    await captureSantriHub(browser);
    await captureBRK(browser);
  } finally {
    await browser.close();
    console.log('All captures finished!');
  }
}

main().catch(console.error);
