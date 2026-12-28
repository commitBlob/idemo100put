/**
 * Open the main pages in a real browser and fail on script errors. Also hover the booking date picker and swipe the
 * photos. Unit tests use an unoptimised build and cannot hover or touch, so they miss what only the real page shows.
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
  const walk = async (steps, options) => {
    const page = await browser.newPage(options);
    let errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // Angular reports errors to the console as "ERROR ...". Other console noise comes from Google and the network.
    page.on('console', message => {
      if (message.type() === 'error' && message.text().startsWith('ERROR')) {
        errors.push(message.text().split('\n')[0]);
      }
    });
    await steps(page, async (name, problems = []) => {
      errors.push(...problems);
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
  // Hover styles need a real pointer. A site-wide button rule once painted the calendar icon and every day yellow.
  const datePickerHover = walk(async (page, report) => {
    const problems = [];
    const background = element => element.evaluate(el => getComputedStyle(el).backgroundColor);
    const centre = async element => {
      const box = await element.boundingBox();
      return [box.x + box.width / 2, box.y + box.height / 2];
    };
    await page.goto(`${base}/contact-us`);
    await page.click('mat-select');
    await page.click('mat-option >> nth=1');
    // Wait for the list to close and the date fields to take their final place.
    await page.waitForTimeout(1500);
    const toggle = page.locator('mat-datepicker-toggle button').first();
    // A parent that hides what overflows would cut the round highlight off. Look before hovering: the browser driver
    // can scroll such a parent sideways to reach the button, which hides the cut.
    const cut = await toggle.locator('.mat-mdc-button-persistent-ripple').evaluate(ripple => {
      const box = ripple.getBoundingClientRect();
      for (let parent = ripple.parentElement; parent; parent = parent.parentElement) {
        const edge = parent.getBoundingClientRect();
        if (getComputedStyle(parent).overflowX === 'hidden' && (box.left < edge.left - 0.5 || box.right > edge.right + 0.5)) {
          return parent.className;
        }
      }
      return '';
    });
    if (cut) {
      problems.push(`calendar icon highlight is cut off by "${cut}"`);
    }
    await toggle.hover();
    const highlight = await centre(toggle.locator('.mat-mdc-button-persistent-ripple'));
    const icon = await centre(toggle.locator('svg'));
    if (Math.hypot(highlight[0] - icon[0], highlight[1] - icon[1]) > 1) {
      problems.push(`calendar icon highlight is off centre: ${highlight} against ${icon}`);
    }
    const hovered = [['calendar icon', toggle]];
    const check = async () => {
      for (const [name, element] of hovered.splice(0)) {
        await element.hover({ force: true });
        await page.waitForTimeout(500);
        const colour = await background(element);
        if (colour !== 'rgba(0, 0, 0, 0)') {
          problems.push(`hovered ${name} has a solid background: ${colour}`);
        }
      }
    };
    await check();
    await toggle.click();
    hovered.push(['month arrow', page.locator('.mat-calendar-next-button')],
      ['calendar day', page.locator('.mat-calendar-body-cell').last()]);
    await check();
    await report('date picker hover', problems);
  });
  // Real touches, so the browser decides whether a gesture scrolls the page or reaches the photo.
  const photoSwipe = walk(async (page, report) => {
    const problems = [];
    await page.goto(`${base}/apartments/lavanda`);
    await page.click('.image_container >> nth=1');
    const photo = page.locator('.gallery_active_image img');
    await photo.waitFor();
    await page.waitForTimeout(1000);
    const touch = await page.context().newCDPSession(page);
    const swipe = async direction => {
      const box = await photo.boundingBox();
      const y = box.y + box.height / 2;
      const send = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
      await send('touchStart', box.x + box.width / 2);
      for (let step = 1; step <= 6; step++) {
        await send('touchMove', box.x + box.width / 2 + direction * step * box.width / 20);
        await page.waitForTimeout(16);
      }
      await send('touchEnd');
      await page.waitForTimeout(500);
      return (await photo.getAttribute('src')).split('/').pop();
    };
    // Right goes forward, left goes back (starting on the second photo).
    const after = [await swipe(1), await swipe(-1)];
    if (after.join() !== '3.jpg,2.jpg') {
      problems.push(`swiping the photos showed ${after.join(' then ')}, not 3.jpg then 2.jpg`);
    }
    await report('photo swipe', problems);
  }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await Promise.all([timerAndMenu, datePickerHover, photoSwipe, ...pages.map(openPage)]);

  await browser.close();
  if (server) {
    server.close();
  }
  process.exit(failed ? 1 : 0);
})().catch(error => {
  console.error(error.message);
  process.exit(1);
});
