import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly heading: Locator;
  readonly backpackName: Locator;
  readonly backpackPrice: Locator;
  readonly removeButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Your Cart', { exact: true });
    this.backpackName = page.getByText('Sauce Labs Backpack', { exact: true });
    this.backpackPrice = page.getByText('$29.99', { exact: true });
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async removeItem(): Promise<void> {
    await this.removeButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

//Mukesh
