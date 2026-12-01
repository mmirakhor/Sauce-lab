import type { Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
  }

  async gotoProduct(productId: number): Promise<void> {
    await this.page.goto(`https://www.saucedemo.com/inventory-item.html?id=${productId}`);
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
