import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('cart contents, removal, and continue shopping', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    const cartPage = new CartPage(page);
    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.backpackName).toBeVisible();
    await expect(cartPage.backpackPrice).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    await cartPage.removeItem();
    await expect(cartPage.backpackName).toBeHidden();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
