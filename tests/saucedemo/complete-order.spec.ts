import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('complete a valid order', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await new CartPage(page).checkout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInformation({ firstName: 'Jane', lastName: 'Doe', postalCode: '12345' });
    await checkoutPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.backpackName).toBeVisible();
    await expect(checkoutPage.overviewTitle).toBeVisible();
    await expect(checkoutPage.paymentInformation).toBeVisible();
    await expect(checkoutPage.shippingInformation).toBeVisible();
    await expect(checkoutPage.itemTotal).toBeVisible();
    await expect(checkoutPage.taxTotal).toBeVisible();
    await expect(checkoutPage.orderTotal).toBeVisible();

    await checkoutPage.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.completeTitle).toBeVisible();
    await expect(checkoutPage.orderConfirmationHeading).toBeVisible();
    await expect(checkoutPage.ponyExpressImage).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
    await expect(checkoutPage.backHomeButton).toBeVisible();

    await checkoutPage.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
