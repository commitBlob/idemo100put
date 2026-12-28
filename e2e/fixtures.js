// Shared set-up: no request leaves the machine, and a script error on any page fails the test.
const base = require('@playwright/test');

// Stands in for Google Maps and Google Charts: every property, call and `new` answers with another stand-in.
// Wrapped, because the browser runs it once for Maps and once for Charts.
const fakeGoogle = `(() => {
  const stand = () => new Proxy(function () {}, {
    get: (target, key) => key === Symbol.toPrimitive ? () => 0 : stand(),
    apply: () => stand(),
    construct: () => stand()
  });
  window.google = {
    maps: stand(),
    visualization: stand(),
    charts: { load() {}, setOnLoadCallback(callback) { setTimeout(callback); } }
  };
})();`;

const test = base.test.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // Angular reports errors to the console as "ERROR ...".
    page.on('console', message => {
      if (message.type() === 'error' && message.text().startsWith('ERROR')) {
        errors.push(message.text().split('\n')[0]);
      }
    });
    await page.route(url => !url.href.startsWith(baseURL), route => {
      return /maps\.googleapis\.com|gstatic\.com\/charts/.test(route.request().url())
        ? route.fulfill({ contentType: 'text/javascript', body: fakeGoogle })
        : route.abort();
    });
    await use(page);
    base.expect(errors, 'script errors on the page').toEqual([]);
  }
});

// A real touch gesture, so the browser decides whether it scrolls the page or reaches the element.
// direction 1 swipes to the right, -1 to the left.
async function swipe(page, target, direction) {
  const box = await target.boundingBox();
  const y = box.y + box.height / 2;
  const touch = await page.context().newCDPSession(page);
  const send = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
  await send('touchStart', box.x + box.width / 2);
  for (let step = 1; step <= 6; step++) {
    await send('touchMove', box.x + box.width / 2 + direction * step * box.width / 20);
  }
  await send('touchEnd');
  await touch.detach();
}

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

module.exports = { test, expect: base.expect, swipe, phone };
