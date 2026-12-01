import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('open menu and logout from inventory', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.openMenu();
    await expect(inventoryPage.allItemsButton).toBeVisible();
    await expect(inventoryPage.dynamicCatalogButton).toBeVisible();
    await expect(inventoryPage.aboutLink).toBeVisible();
    await expect(inventoryPage.resetAppStateButton).toBeVisible();
    await expect(inventoryPage.closeMenuButton).toBeVisible();

    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(new LoginPage(page).usernameInput).toBeVisible();

    await inventoryPage.goto();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
