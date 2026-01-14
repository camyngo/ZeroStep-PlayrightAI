import { test, expect } from '@playwright/test';

test('test offers page', async ({ page }) => {
  // Navigate to the offers page
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

  // Wait for the page to load
  await page.waitForLoadState('networkidle');

  // Check if the page title contains 'Offers'
  await expect(page).toHaveTitle(/Offers/);

  // Check if there's a table or list of offers
  const offersTable = page.locator('table');
  await expect(offersTable).toBeVisible();

  // You can add more specific tests here based on the page content
  // For example, check for specific elements, search functionality, etc.
});