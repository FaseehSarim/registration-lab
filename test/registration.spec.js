const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const page_url = pathToFileURL(path.join(__dirname, '..', 'registration.html')).href;

async function register(page, { final, approved, credits }) {
  await page.goto(page_url);
  await page.getByLabel('Final semester').setChecked(final);
  await page.getByLabel('Advisor approval').setChecked(approved);
  await page.getByLabel('Credit hours').fill(credits);
  await page.getByRole('button', { name: 'Register' }).click();
}

test('TC-07: approved final-semester student can register 11 credits', async ({ page }) => {
  await register(page, { final: true, approved: true, credits: '11' });
  await expect(page.getByRole('status')).toHaveText('Registration successful');
});

test('TC-08: unapproved final-semester student cannot register 11 credits', async ({ page }) => {
  await register(page, { final: true, approved: false, credits: '11' });
  await expect(page.getByRole('status')).toHaveText(
    'Fewer than 12 requires final semester and advisor approval');
});