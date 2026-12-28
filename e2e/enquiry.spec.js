const { test, expect } = require('./fixtures');

// A fixed "today", so the calendar always shows the same days.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-03-15T12:00:00'));
  await page.goto('/contact-us');
});

const field = (page, name) => page.locator(`[formcontrolname="${name}"]`);
const dateToggle = (page, index) => page.locator('mat-datepicker-toggle button').nth(index);
const day = (page, number) => page.locator('.mat-calendar-body-cell', { hasText: new RegExp(`^\\s*${number}\\s*$`) });

async function fillIn(page) {
  await field(page, 'contactName').fill('Test Visitor');
  await field(page, 'email').fill('visitor@example.com');
  await field(page, 'subject').fill('A question');
  await field(page, 'message').fill('Is the flat free in April?');
  await field(page, 'apartment').click();
  await page.getByRole('option', { name: 'Lavanda' }).click();
}

async function pickStay(page, arrival, departure) {
  await dateToggle(page, 0).click();
  await page.locator('.mat-calendar-next-button').click();
  await day(page, arrival).click();
  await expect(page.locator('mat-calendar')).toHaveCount(0);
  await dateToggle(page, 1).click();
  await day(page, departure).click();
  await expect(page.locator('mat-calendar')).toHaveCount(0);
}

// Answers the mail script's address and records what the form sent.
async function mailScript(page, status) {
  const sent = [];
  await page.route('**/api/contactform.php', route => {
    const request = route.request();
    sent.push({ via: request.resourceType(), method: request.method(), type: request.headers()['content-type'], body: request.postDataJSON() });
    return route.fulfill({ status, contentType: 'application/json', body: '{}' });
  });
  return sent;
}

test('an enquiry is sent once, with the days picked, and the form is cleared', async ({ page }) => {
  const sent = await mailScript(page, 200);
  await expect(page.locator('.app-button--')).toBeDisabled();
  await fillIn(page);
  await pickStay(page, 10, 14);
  await page.locator('.app-button--').click();

  await expect(page.locator('.dialog-wrapper .heading')).toHaveText('Message sent');
  expect(sent).toEqual([{
    // Angular's default since 22.
    via: 'fetch',
    method: 'POST',
    type: 'application/json',
    body: {
      apartment: 'Lavanda',
      bookingStart: '2027-04-10',
      bookingEnd: '2027-04-14',
      contactName: 'Test Visitor',
      email: 'visitor@example.com',
      message: 'Is the flat free in April?',
      subject: 'A question',
      website: ''
    }
  }]);
  await expect(field(page, 'contactName')).toHaveValue('');
  await expect(field(page, 'message')).toHaveValue('');
});

test.describe('when the mail script fails', () => {
  test('the visitor is told, and keeps what they typed', async ({ page }) => {
    await mailScript(page, 500);
    await fillIn(page);
    await page.locator('.app-button--').click();
    await expect(page.locator('.dialog-wrapper .heading')).toHaveText('Message not sent');
    await expect(field(page, 'message')).toHaveValue('Is the flat free in April?');
    await expect(page.locator('.app-button--')).toBeEnabled();
  });
});

test('departure cannot be the arrival day or earlier', async ({ page }) => {
  await fillIn(page);
  await dateToggle(page, 0).click();
  await page.locator('.mat-calendar-next-button').click();
  await day(page, 10).click();
  await expect(page.locator('mat-calendar')).toHaveCount(0);
  await dateToggle(page, 1).click();
  await expect(day(page, 9)).toHaveAttribute('aria-disabled', 'true');
  await expect(day(page, 10)).toHaveAttribute('aria-disabled', 'true');
  await expect(day(page, 11)).not.toHaveAttribute('aria-disabled', 'true');
});

test('a bad email address is pointed out and blocks sending', async ({ page }) => {
  await fillIn(page);
  await field(page, 'email').fill('not-an-address');
  await field(page, 'email').blur();
  await expect(page.locator('mat-hint.errors')).toHaveText('Please enter a valid email address.');
  await expect(page.locator('.app-button--')).toBeDisabled();
});
