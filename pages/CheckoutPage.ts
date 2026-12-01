import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly informationTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly errorMessage: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly overviewTitle: Locator;
  readonly backpackName: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly taxTotal: Locator;
  readonly orderTotal: Locator;
  readonly finishButton: Locator;
  readonly completeTitle: Locator;
  readonly orderConfirmationHeading: Locator;
  readonly ponyExpressImage: Locator;
  readonly backHomeButton: Locator;
  readonly generatePdfButton: Locator;

  constructor(private readonly page: Page) {
    this.informationTitle = page.getByText('Checkout: Your Information', { exact: true });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.errorMessage = page.getByRole('alert');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.overviewTitle = page.getByText('Checkout: Overview', { exact: true });
    this.backpackName = page.getByText('Sauce Labs Backpack', { exact: true });
    this.paymentInformation = page.getByText('SauceCard #31337', { exact: true });
    this.shippingInformation = page.getByText('Free Pony Express Delivery!', { exact: true });
    this.itemTotal = page.getByText('Item total: $29.99', { exact: true });
    this.taxTotal = page.getByText('Tax: $2.40', { exact: true });
    this.orderTotal = page.getByText('Total: $32.39', { exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.completeTitle = page.getByText('Checkout: Complete!', { exact: true });
    this.orderConfirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.ponyExpressImage = page.getByRole('img', { name: 'Pony Express' });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
  }

  async fillInformation(
    information: { firstName?: string; lastName?: string; postalCode?: string },
  ): Promise<void> {
    if (information.firstName !== undefined) {
      await this.firstNameInput.fill(information.firstName);
    }
    if (information.lastName !== undefined) {
      await this.lastNameInput.fill(information.lastName);
    }
    if (information.postalCode !== undefined) {
      await this.postalCodeInput.fill(information.postalCode);
    }
  }

  async dismissError(): Promise<void> {
    await this.page.getByRole('button', { name: 'Dismiss error' }).click();
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
