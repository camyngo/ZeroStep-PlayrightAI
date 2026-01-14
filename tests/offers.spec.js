const { test, expect } = require('@playwright/test');
const { ai } = require('@zerostep/playwright');

test('AI Test offers page', async ({ page }, testInfo) => {
  // Debug: should print "function"
  console.log('testInfo.step type:', typeof testInfo.step);

  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

  const disCountPrice = await ai(
    "What is the discount price of 'Tomato' on this page?",
    { page, test } // ✅ MUST be testInfo
  );
  expect(disCountPrice).toBe('26');

  const price = await ai(
    "What is the price of 'Tomato' on this page?",
    { page, test}
  );
  expect(price).toBe('37');

  const diff = await ai(
    "What is the value difference between the price and discount price of 'Tomato' on this page?",
    { page, test}
  );
  expect(diff).toBe('11');
});