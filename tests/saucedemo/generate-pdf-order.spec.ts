import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('completion page exposes Generate PDF order control', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await new CartPage(page).checkout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInformation({ firstName: 'Jane', lastName: 'Doe', postalCode: '12345' });
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.generatePdfButton).toBeVisible();
  });
});
