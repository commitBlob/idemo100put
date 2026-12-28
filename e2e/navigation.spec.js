const { test, expect, phone } = require('./fixtures');

const pages = [
  ['welcome', '.footer-wrapper'],
  ['cro-facts', 'app-cro-money'],
  ['du-facts', '.interesting_facts_container'],
  ['apartments/lavanda', '.apartment_name'],
  ['location', 'app-maps'],
  ['surroundings', 'app-things-to-do'],
  ['contact-us', 'app-contact-form form'],
  ['policy', 'app-policy']
];

for (const [address, content] of pages) {
  test(`${address} opens when its address is typed in`, async ({ page }) => {
    await page.goto(`/${address}`);
    await expect(page.locator(content).first()).toBeVisible();
    await expect(page.locator('.footer-wrapper')).toBeVisible();
  });
}

// The menu is closed after every choice.
async function choose(page, text) {
  await page.locator('.hamburger').click();
  await page.locator('.navigation_elements', { hasText: text }).click();
  await expect(page.locator('.side_nav')).not.toHaveClass(/menu_open/);
}

test('an unknown address shows the not-found page', async ({ page }) => {
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { name: '4-Oh-4' })).toBeVisible();
});

test('every menu item leads to its page, and back returns', async ({ page }) => {
  await page.goto('/welcome');
  await expect(page.locator('.navigation_elements')).toHaveCount(6);
  const menu = [['Croatia Facts', 'cro-facts'], ['Dubrovnik Facts', 'du-facts'], ['Location', 'location'],
    ['Surroundings', 'surroundings'], ['Contact Us', 'contact-us'], ['Home', 'welcome'], ['Contact Us', 'contact-us'],
    ['Location', 'location']];
  for (const [text, address] of menu) {
    await choose(page, text);
    await expect(page).toHaveURL(new RegExp(`/${address}$`));
  }
  await page.goBack();
  await expect(page).toHaveURL(/\/contact-us$/);
});

test('the language flag turns the site Croatian and back, across pages', async ({ page }) => {
  await page.goto('/welcome');
  const home = page.locator('.navigation_elements').first();
  await expect(home).toContainText('Home');
  await page.locator('.languages_container img[alt="cro"]').click();
  await expect(home).toContainText('Početna');
  await choose(page, 'Kontakt');
  await expect(page.locator('.app-button--')).toContainText('Pošalji');
  await page.locator('.languages_container img[alt="eng"]').click();
  await expect(page.locator('.app-button--')).toContainText('Submit');
});

test.describe('on a phone', () => {
  test.use(phone);

  test('the menu button opens the menu, and choosing a page closes it', async ({ page }) => {
    await page.goto('/welcome');
    await page.locator('.hamburger').click();
    await expect(page.locator('.side_nav')).toHaveClass(/menu_open/);
    await page.locator('.navigation_elements', { hasText: 'Location' }).click();
    await expect(page).toHaveURL(/\/location$/);
    await expect(page.locator('.side_nav')).not.toHaveClass(/menu_open/);
  });
});
