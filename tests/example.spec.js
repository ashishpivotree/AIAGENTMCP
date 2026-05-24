const { test, expect } = require('@playwright/test');

test('homepage has Playwright in title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/i);
});
