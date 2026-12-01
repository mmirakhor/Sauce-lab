import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('sort inventory by name and price', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.sortSelect).toHaveValue('az');

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.sortSelect).toHaveValue('za');
    await expect(inventoryPage.productNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(inventoryPage.productNames.last()).toHaveText('Sauce Labs Backpack');

    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.productNames.first()).toHaveText('Sauce Labs Onesie');
    await expect(inventoryPage.productPrices.first()).toHaveText('$7.99');

    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.productNames.first()).toHaveText('Sauce Labs Fleece Jacket');
    await expect(inventoryPage.productPrices.first()).toHaveText('$49.99');
  });
});
