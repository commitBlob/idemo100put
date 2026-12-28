const { test, expect, swipe, phone } = require('./fixtures');

const openSecondPhoto = async page => {
  await page.goto('/apartments/lavanda');
  await page.locator('.image_container').nth(1).click();
  const photo = page.locator('.gallery_active_image img');
  await expect(photo).toHaveAttribute('src', /\/2\.jpg$/);
  return photo;
};

test('the photo arrows and dots move through the gallery, round both ends', async ({ page }) => {
  const photo = await openSecondPhoto(page);
  const dots = page.locator('.gallery_images_list .dot');
  const last = await dots.count();
  await page.locator('.gallery_chevron_left').click();
  await expect(photo).toHaveAttribute('src', /\/1\.jpg$/);
  await page.locator('.gallery_chevron_left').click();
  await expect(photo).toHaveAttribute('src', new RegExp(`/${last}\\.jpg$`));
  await page.locator('.gallery_chevron_right').click();
  await expect(photo).toHaveAttribute('src', /\/1\.jpg$/);
  await dots.nth(3).click();
  await expect(photo).toHaveAttribute('src', /\/4\.jpg$/);
  await page.keyboard.press('Escape');
  await expect(photo).toHaveCount(0);
});

test('the note on an apartment can be dismissed', async ({ page }) => {
  await page.goto('/apartments/love-and-hope');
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
    await expect(photo).toHaveAttribute('src', /\/3\.jpg$/);
    await swipe(page, photo, -1);
    await expect(photo).toHaveAttribute('src', /\/2\.jpg$/);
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
