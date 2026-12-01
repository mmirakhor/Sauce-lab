import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('blank and password-only login validation', async ({ page }) => {
    // 1. Open the login page and leave both fields empty.
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // 2. Submit blank credentials.
    await loginPage.submit();
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username is required');
    await expect(page).not.toHaveURL(/inventory\.html/);

    // 3. Enter a username and submit without a password.
    await loginPage.dismissError();
    await loginPage.fillCredentials('standard_user', '');
    await loginPage.submit();
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Password is required');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});
