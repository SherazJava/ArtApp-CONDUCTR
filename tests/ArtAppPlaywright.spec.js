// @ts-check
import { test, expect } from '@playwright/test';

// Ordering a Painting
test('Order a painting', async ({ page }) => {
  await page.goto('https://allura.oceania-artexperience.com/map');

  const footerButtonCurrent = page.locator('.nav-link.active');
  const footerButtons = page.locator('.nav-link');
  const navigation = page.locator('.navigation');

// Click Deck 6 > Click the Painting 'In the Garden'
  await page.getByRole('button', { name: 'Deck 6' }).click();
  await page.locator('[alt="In the Garden"]').click(); 
  
// Click Shop button > Click order button
  await page.locator('.shop-button').click();
  await page.locator('.order-button').click();

// Verify the painting name is correct
  const paintingName = page.locator('.art-piece');
  await paintingName.scrollIntoViewIfNeeded();
  await expect(paintingName).toContainText(/In the Garden/i);


// Negative Tests:
// Leaving all fields empty
  await page.locator('.purchase-button').click();
  const termsCheckbox = page.getByRole('checkbox', {
  name: /please confirm you accept/i});
  await expect(termsCheckbox).not.toBeChecked();
  await expect(page).toHaveURL(/art-pieces/i);
  await termsCheckbox.check();
  await page.locator('.purchase-button').click();
  await expect(page.getByText(/zip code is required/i)).toBeVisible();
  

// Fill out the form
  const dropdown = page.locator('.dropdown');
  await dropdown.nth(0).click()
  await page.getByRole('option').nth(1).click();

  await dropdown.nth(1).click()
  await page.getByRole('option').nth(2).click();

  
// First Name
  await page.getByLabel('First Name*').fill('Sheraz');

// Last Name
  const lastNameInput = page.getByLabel('Last Name*');
  await lastNameInput.scrollIntoViewIfNeeded();
  await lastNameInput.fill('Ahmed');

// Date of Birth
  const dobInput = page.getByLabel('Date of Birth*');
  await dobInput.scrollIntoViewIfNeeded();
  await dobInput.type('25102002');

// Statement Number
  const statementNumberInput = page.getByLabel('Stateroom Number*');
  await statementNumberInput.scrollIntoViewIfNeeded();
  await statementNumberInput.fill('STAT-123456');

// Booking Number
  await page.getByLabel('Booking Number').fill('BOOK-78910');

// Shipping Contact
  const shippingContactInput = page.getByLabel('Shipping Contact*');
  await shippingContactInput.scrollIntoViewIfNeeded();
  await shippingContactInput.fill('Sheraz Ahmed');

// Email Address
  const emailAddressInput = page.getByLabel('Email Address*');
  await emailAddressInput.scrollIntoViewIfNeeded();
  await emailAddressInput.fill('sheraz.ahmed@conductr.com');

// Open Shipping Region dropdown > Change region
  await page.getByRole('button', { name: 'United States (Mainland)' }).click();
  await page.mouse.wheel(0, 200);
  await page.getByText('United States (Alaska & Hawaii)').click();

// Shipping Address
  await page.getByLabel('Apartment, suite, business etc').fill('Conductr');
  await page.getByLabel('Street*').fill('Thomas Street');
  await page.getByLabel('City*').fill('Manchester');
  await page.getByLabel('PostalCode*').fill('M32 0JT');

// Accept T's & C's > Purchase Item
  await page.mouse.wheel(0, 1000);
  await termsCheckbox.check();

  await page.locator('.purchase-button').click();

// Verify order confirmation message
await expect(page.getByText(/order placed/i)).toBeVisible();
});


// General UI Testing
test.only('Correct Text are displayed', async ({ page }) => {
  await page.goto('https://allura.oceania-artexperience.com/map');

//Recallable Selectors
  const title = page.locator('.header');
  const footerButtonCurrent = page.locator('.nav-link.active');
  const footerButtons = page.locator('.nav-link');
  const navigation = page.locator('.navigation');

//Correct Title
  await expect(title)
    .toContainText(/oceania allura/i);


  await expect(footerButtonCurrent)
    .toContainText(/map/i);

  await expect(footerButtons).toContainText([
  'Scan QR',
  'Collection',
  'Shop'
]);

  await page.locator('[alt="Deck Selector"]').click();
  await expect(page.getByRole('button', { name: 'Deck 6' }))
  .not.toBeVisible();

   await page.locator('[alt="Deck Selector"]').click();

   await page.getByRole('button', { name: 'Deck 6' }).click();
   await expect(title)
    .toContainText(/deck 6/i);

  await page.getByRole('button', { name: 'Deck 5' }).click();

//Play videos
  await page.locator('[alt="Morgan"]').click();
  await page.locator('[alt="Play Video"]').click();
  const video = page.locator('#film');
  const time1 = await video.evaluate(v => v.currentTime);
  await page.waitForTimeout(3000);
  const time2 = await video.evaluate(v => v.currentTime);
  expect(time2).toBeGreaterThan(time1);
  await page.goBack();

  /*await page.getByRole('button', { name: /scan qr/i }).click();
  await expect(page).toHaveURL(/scan/);*/

  await page.locator('a[href="collection"]').click();
  await page.waitForLoadState('networkidle');
  await expect(title)
    .toContainText(/my collection/i);

  await page.locator('a[href="art-pieces"]').click();
  await page.waitForLoadState('networkidle');
  await expect(title)
    .toContainText(/Limited Edition Prints/i);

const dropdown = page.locator('.dropdown');
const options = page.getByRole('option');

  await dropdown.click();
  await expect(page.getByRole('listbox')).toBeVisible();

  await expect(options).toHaveCount(10); // adjust based on actual number

  await page.getByRole('option', { name: /lee kaloidis/i }).click();
  await expect(dropdown).toContainText(/lee kaloidis/i);
  await expect(page.getByRole('listbox')).not.toBeVisible();

  const artworks = page.locator('.art-piece-text');
  const filtered = artworks.filter({ hasText: /lee kaloidis/i });
  await expect(filtered).toHaveCount(await artworks.count());

  await page.locator('.slider').click();
});