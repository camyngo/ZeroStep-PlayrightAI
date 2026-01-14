const { test, expect } = require('@playwright/test');
const { ai } = require('@zerostep/playwright');

test('AI Test offers page', async ({ page }) => {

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

test('AI Test drop down page', async ({ page }) => {

  await page.goto('https://rahulshettyacademy.com/dropdownsPractise/');

  await expect(page.locator('.blinkingText')).toBeVisible();

  // AI MUST be constrained to the class
  const blinkingText = await ai(
    "Return ONLY the exact innerText of the element with class 'blinkingText'.",
    { page, test }
  );

  const parts = blinkingText.trim().split('/').map(s => s.trim());
  expect(parts[0]).toBe('Free Access to InterviewQues');
});