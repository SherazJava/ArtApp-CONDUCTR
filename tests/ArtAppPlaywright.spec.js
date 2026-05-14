import { test, expect } from '@playwright/test';
import { MapPage } from '../Pages/MapPage';
import { ShopPage } from '../Pages/ShopPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { testData } from '../test-data/ArtData';

test('Order a painting', async ({ page }) => {

  const map = new MapPage(page);
  const shop = new ShopPage(page);
  const checkout = new CheckoutPage(page);

// Ts 1 - Navigate to map
  await map.goto();

// Ts 2 - Select painting
  await map.selectDeck(testData.painting.deck);
  await map.selectPainting(testData.painting.name);

// Ts 3 - Go to shop & order
  await shop.goToShop();
  await shop.orderPainting();

// Ts 4 - Verify correct painting
  const paintingName = await shop.getPaintingName();
  expect(paintingName).toContain(testData.painting.name);

// Ts 5 - Accept terms & fill form
  await checkout.acceptTerms();
  await checkout.fillForm(testData.user);

// Ts 6 - Purchase
  await checkout.purchase();

// Ts 7 - Verify success
  const successMessage = await checkout.getSuccessMessage();
  expect(successMessage).toContain('Order Placed');

// Backend API Validation - allura.oceania-artexperience.com/api/authentication/login?ReturnUrl=%2Fmanagement%2Forders
});

test('Cannot purchase without filling details', async ({ page }) => {

  const map = new MapPage(page);
  const shop = new ShopPage(page);
  const checkout = new CheckoutPage(page);

  await map.goto();
  await map.selectDeck(testData.painting.deck);
  await map.selectPainting(testData.painting.name);

  await shop.goToShop();
  await shop.orderPainting();

  await checkout.submitEmptyForm();

  await expect(checkout.termsCheckbox).not.toBeChecked();

// Validating the error messages appear upon leaving fields empty
  await checkout.acceptTerms();
  await checkout.submitEmptyForm();

  await page.waitForTimeout(2000);
  const hasError = await checkout.hasEmptyFieldError();
  expect(hasError).toBeTruthy();
});

test('Correct Text are displayed', async ({ page }) => {

  const map = new MapPage(page);

  await map.goto();

// Title checks
  await expect(map.title).toContainText(/oceania allura/i);
  await expect(map.footerButtonCurrent).toContainText(/map/i);

  await expect(map.footerButtons).toContainText([
    'Scan QR',
    'Collection',
    'Shop'
  ]);

// Deck selector
  await map.toggleDeckSelector();
  await expect(page.getByRole('button', { name: 'Deck 6' }))
    .not.toBeVisible();

  await map.toggleDeckSelector();

  await map.selectDeck('Deck 6');
  await expect(map.title).toContainText(/deck 6/i);

  await map.selectDeck('Deck 5');

// Validating Video
  await page.locator('[alt="Morgan"]').click();
  await page.locator('[alt="Play Video"]').click();

  const video = page.locator('#film');
  const time1 = await video.evaluate(v => v.currentTime);
  await page.waitForTimeout(3000);
  const time2 = await video.evaluate(v => v.currentTime);
  expect(time2).toBeGreaterThan(time1);

  await page.goBack();

// Collection Page
  await page.locator('a[href="collection"]').click();
  await page.waitForLoadState('networkidle');
  await expect(map.title).toContainText(/my collection/i);

// Shop Page
  await page.locator('a[href="art-pieces"]').click();
  await page.waitForLoadState('networkidle');
  await expect(map.title).toContainText(/Limited Edition Prints/i);

// Filtering
  const dropdown = page.locator('.dropdown');
  const options = page.getByRole('option');

  await dropdown.click();
  await expect(page.getByRole('listbox')).toBeVisible();

  await expect(options).toHaveCount(10);

  await page.getByRole('option', { name: /lee kaloidis/i }).click();
  await expect(dropdown).toContainText(/lee kaloidis/i);
  await expect(page.getByRole('listbox')).not.toBeVisible();

  const artworks = page.locator('.art-piece-text');
  const filtered = artworks.filter({ hasText: /lee kaloidis/i });
  await expect(filtered).toHaveCount(await artworks.count());

  await page.locator('.slider').click();
});
