const { test, expect, swipe, phone } = require('./fixtures');
// Editors change the photos and texts at any time, so the tests read the same files as the site.
const content = name => require(`../src/content/apartments/${name}.json`);
const { photos } = content('lavanda');
const withNote = ['love-and-hope', 'old-town', 'lavanda', 'old-port'].find(name => content(name).eng.note);

const openSecondPhoto = async page => {
  await page.goto('/apartments/lavanda');
  await page.locator('.image_container').nth(1).click();
  const photo = page.locator('.gallery_active_image img');
  await expect(photo).toHaveAttribute('src', photos[1]);
  return photo;
};

test('the photo arrows and dots move through the gallery, round both ends', async ({ page }) => {
  const photo = await openSecondPhoto(page);
  const dots = page.locator('.gallery_images_list .dot');
  await expect(dots).toHaveCount(photos.length);
  await page.locator('.gallery_chevron_left').click();
  await expect(photo).toHaveAttribute('src', photos[0]);
  await page.locator('.gallery_chevron_left').click();
  await expect(photo).toHaveAttribute('src', photos[photos.length - 1]);
  await page.locator('.gallery_chevron_right').click();
  await expect(photo).toHaveAttribute('src', photos[0]);
  await dots.nth(3).click();
  await expect(photo).toHaveAttribute('src', photos[3]);
  await page.keyboard.press('Escape');
  await expect(photo).toHaveCount(0);
});

test('the note on an apartment can be dismissed', async ({ page }) => {
  test.skip(!withNote, 'no apartment has a note at the moment');
  await page.goto(`/apartments/${withNote}`);
  const note = page.locator('.warning_block');
  await expect(note).toHaveCSS('opacity', '1');
  await page.locator('.dismiss_icon').click();
  await expect(note).toHaveCSS('opacity', '0');
});

test('the contact link on an apartment leads to the enquiry form', async ({ page }) => {
  await page.goto('/apartments/lavanda');
  await page.locator('a.contact_us').click();
  await expect(page).toHaveURL(/\/contact-us$/);
});

test.describe('on a phone', () => {
  test.use(phone);

  test('swiping right shows the next photo, swiping left the previous one', async ({ page }) => {
    const photo = await openSecondPhoto(page);
    // The dialog grows into place first.
    await page.waitForTimeout(500);
    await swipe(page, photo, 1);
    await expect(photo).toHaveAttribute('src', photos[2]);
    await swipe(page, photo, -1);
    await expect(photo).toHaveAttribute('src', photos[1]);
  });

  test('swiping the Dubrovnik facts goes round both ends', async ({ page }) => {
    await page.goto('/du-facts');
    const fact = page.locator('.active_quote_container');
    const dots = page.locator('.quotes_list_container .dot');
    await dots.first().click();
    await fact.scrollIntoViewIfNeeded();
    await swipe(page, fact, -1);
    await expect(dots.last()).toHaveClass(/active/);
    await swipe(page, fact, 1);
    await expect(dots.first()).toHaveClass(/active/);
  });
});
