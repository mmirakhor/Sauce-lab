import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('reset app state clears the cart and close menu', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    await inventoryPage.openMenu();
    await inventoryPage.resetAppState();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    await inventoryPage.closeMenu();
    await expect(inventoryPage.openMenuButton).toBeVisible();
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(6);
  });
});
