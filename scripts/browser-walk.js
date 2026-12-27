/**
 * Open the main pages in a real browser and fail on script errors.
 * Unit tests use an unoptimised build, so they miss errors that only the production build has.
 *
 * Usage: node scripts/browser-walk.js <distDir | https://site> [expectedVersion]
 * Needs playwright-core (not a project dependency). BROWSER_CHANNEL picks the browser, default "chrome".
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright-core');

const [, , target, expectedVersion] = process.argv;
// about-us is hidden, has no content and still fails; add it here when it is finished.
const pages = ['welcome', 'cro-facts', 'du-facts', 'apartments/lavanda', 'location', 'contact-us'];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon' };

// Serves a build folder the way the live server does: unknown paths get index.html.
function serve(root) {
  const server = http.createServer((request, response) => {
    let file = path.join(root, decodeURIComponent(request.url.split('?')[0]));
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      file = path.join(root, 'index.html');
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

(async () => {
  if (!target) {
    throw new Error('Usage: node scripts/browser-walk.js <distDir | https://site> [expectedVersion]');
  }
  const server = /^https?:/.test(target) ? null : await serve(path.resolve(target));
  const base = server ? `http://127.0.0.1:${server.address().port}` : target.replace(/\/$/, '');
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  let failed = false;

  // Each walk has its own tab and error list, so the walks can run side by side.
  const walk = async steps => {
    const page = await browser.newPage();
    let errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // Angular reports errors to the console as "ERROR ...". Other console noise comes from Google and the network.
    page.on('console', message => {
      if (message.type() === 'error' && message.text().startsWith('ERROR')) {
        errors.push(message.text().split('\n')[0]);
      }
    });
    await steps(page, async name => {
      const footer = await page.evaluate(() => (document.querySelector('.footer-wrapper') || {}).innerText || '');
      if (!footer) {
        errors.push('footer is missing');
      } else if (expectedVersion && !footer.includes(`v${expectedVersion} `) && !footer.trim().endsWith(`v${expectedVersion}`)) {
        errors.push(`footer does not show v${expectedVersion}`);
      }
      console.log(name, errors.length ? [...new Set(errors)] : 'OK');
      failed = failed || errors.length > 0;
      errors = [];
    });
  };

  const openPage = name => walk(async (page, report) => {
    await page.goto(`${base}/${name}`);
    await page.waitForTimeout(3000);
    await report(name);
  });
  // du-facts rotates its text on a timer, and leaving a page is where clean-up errors show.
  const timerAndMenu = walk(async (page, report) => {
    await page.goto(`${base}/du-facts`);
    await page.waitForTimeout(10000);
    await report('du-facts after its timer');
    for (const index of [0, 2, 3, 5]) {
      await page.evaluate(i => document.querySelectorAll('.navigation_elements')[i].click(), index);
      await page.waitForTimeout(2500);
      await report(`menu item ${index}`);
    }
  });
  await Promise.all([timerAndMenu, ...pages.map(openPage)]);

  await browser.close();
  if (server) {
    server.close();
  }
  process.exit(failed ? 1 : 0);
})().catch(error => {
  console.error(error.message);
  process.exit(1);
});
