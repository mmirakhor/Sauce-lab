import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('valid standard-user login', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page).toHaveTitle('Swag Labs');
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.acceptedUsernamesHeading).toBeVisible();
    await expect(loginPage.passwordHeading).toBeVisible();

    // 2. Enter "standard_user" in Username and "secret_sauce" in Password.
    await loginPage.fillCredentials('standard_user', 'secret_sauce');
    await expect(loginPage.usernameInput).toHaveValue('standard_user');
    await expect(loginPage.passwordInput).toHaveValue('secret_sauce');

    // 3. Click Login.
    await loginPage.submit();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
