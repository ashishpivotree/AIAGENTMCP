const { test, expect } = require('@playwright/test');

test('login, add iPhone X to cart, and verify at checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();

  await page.waitForURL('**/angularpractice/shop');

  const iphoneCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await expect(iphoneCard).toBeVisible();
  await iphoneCard.locator('button.btn.btn-info').click();

  await page.locator('a.nav-link.btn.btn-primary').click();

  const checkoutItem = page.locator('h4.media-heading a', { hasText: 'iphone X' });
  await expect(checkoutItem).toBeVisible();
  await expect(checkoutItem).toHaveText('iphone X');

  const checkoutPrice = page.locator('tr td:nth-child(4) strong');
  await expect(checkoutPrice).toContainText('100000');
});
