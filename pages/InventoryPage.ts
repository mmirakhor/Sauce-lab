import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortSelect: Locator;
  readonly cartButton: Locator;
  readonly openMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsButton: Locator;
  readonly dynamicCatalogButton: Locator;
  readonly aboutLink: Locator;
  readonly logoutButton: Locator;
  readonly resetAppStateButton: Locator;
  readonly xLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedInLink: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('[data-test="inventory-item"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
    this.allItemsButton = page.getByRole('button', { name: 'All Items' });
    this.dynamicCatalogButton = page.getByRole('button', { name: 'Dynamic Catalog' });
    this.aboutLink = page.getByRole('link', { name: 'About' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.resetAppStateButton = page.getByRole('button', { name: 'Reset App State' });
    this.xLink = page.getByRole('link', { name: 'X' });
    this.facebookLink = page.getByRole('link', { name: 'Facebook' });
    this.linkedInLink = page.getByRole('link', { name: 'LinkedIn' });
  }

  addToCartButton(productSlug: string): Locator {
    return this.page.locator(`[data-test="add-to-cart-${productSlug}"]`);
  }

  removeFromCartButton(productSlug: string): Locator {
    return this.page.locator(`[data-test="remove-${productSlug}"]`);
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortSelect.selectOption(value);
  }

  async addToCart(productSlug: string): Promise<void> {
    await this.addToCartButton(productSlug).click();
  }

  async removeFromCart(productSlug: string): Promise<void> {
    await this.removeFromCartButton(productSlug).click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
  }

  async closeMenu(): Promise<void> {
    await this.closeMenuButton.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetAppStateButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
