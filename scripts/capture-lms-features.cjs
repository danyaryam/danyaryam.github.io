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
    console.log('Navigating to LMS Venturo...');
    await page.goto('https://lms-app.venturo.pro/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await sleep(3500);

    // View 1: Top Hero & Featured Courses
    await page.screenshot({ path: path.join(OUT_DIR, 'lms-1.png') });
    console.log('Saved lms-1.png (Hero & Catalog)');

    // View 2: Scroll to Course Grid / Learning Tracks
    await page.evaluate(() => window.scrollBy(0, 650));
    await sleep(2000);
    await page.screenshot({ path: path.join(OUT_DIR, 'lms-2.png') });
    console.log('Saved lms-2.png (Course Grid & Categories)');

    // View 3: Click first course card to open Course Detail / Syllabus
    const courseCard = await page.$('a[href*="/course"], a[href*="/detail"], .course-card');
    if (courseCard) {
      await courseCard.click();
      await sleep(3500);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-3.png') });
      console.log('Saved lms-3.png (Course Detail & Syllabus)');

      // View 4: Scroll down on course detail to show modules
      await page.evaluate(() => window.scrollBy(0, 500));
      await sleep(1500);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-4.png') });
      console.log('Saved lms-4.png (Course Curriculum Modules)');
    } else {
      await page.evaluate(() => window.scrollBy(0, 1200));
      await sleep(2000);
      await page.screenshot({ path: path.join(OUT_DIR, 'lms-3.png') });
      console.log('Saved lms-3.png (Learning Paths & Footer)');
    }
  } catch (err) {
    console.error('LMS error:', err);
  } finally {
    await browser.close();
  }
}

run();
