import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('add and remove a product from inventory', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.removeFromCartButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    await inventoryPage.removeFromCart('sauce-labs-backpack');
    await expect(inventoryPage.addToCartButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
