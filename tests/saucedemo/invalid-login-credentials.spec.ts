import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('invalid login credentials show an error and remain on login', async ({ page }) => {
    // 1. Open the login page and enter invalid credentials.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.fillCredentials('invalid_user', 'wrong_password');

    // 2. Click Login.
    await loginPage.submit();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
    await expect(loginPage.dismissErrorButton).toBeVisible();

    // 3. Dismiss the error.
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).toBeHidden();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
