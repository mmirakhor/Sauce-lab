import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';

test.describe('SauceDemo web application', () => {
  test('open product details and return to inventory', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const productDetailsPage = new ProductDetailsPage(page);
    await productDetailsPage.gotoProduct(4);

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
    await expect(productDetailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.productDescription).toContainText('carry.allTheThings()');
    await expect(productDetailsPage.addToCartButton).toBeVisible();

    await productDetailsPage.backToProducts();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(new InventoryPage(page).productNames.first()).toHaveText('Sauce Labs Backpack');
  });
});
