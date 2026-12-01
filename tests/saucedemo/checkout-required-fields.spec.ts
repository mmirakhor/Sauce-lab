import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('checkout validates required information fields', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await new CartPage(page).checkout();

    const checkoutPage = new CheckoutPage(page);
    await expect(checkoutPage.informationTitle).toBeVisible();
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();

    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    await checkoutPage.dismissError();
    await checkoutPage.fillInformation({ firstName: 'Jane', postalCode: '12345' });
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Error: Last Name is required');

    await checkoutPage.dismissError();
    await checkoutPage.fillInformation({ lastName: 'Doe', postalCode: '' });
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
  });
});
