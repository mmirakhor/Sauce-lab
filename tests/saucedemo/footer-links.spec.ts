import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('SauceDemo web application', () => {
  test('inventory exposes expected footer social links', async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.xLink).toHaveAttribute('href', 'https://x.com/saucelabs');
    await expect(inventoryPage.facebookLink).toHaveAttribute('href', 'https://www.facebook.com/saucelabs');
    await expect(inventoryPage.linkedInLink).toHaveAttribute('href', 'https://www.linkedin.com/company/sauce-labs/');
  });
});
