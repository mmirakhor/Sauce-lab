import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly acceptedUsernamesHeading: Locator;
  readonly passwordHeading: Locator;
  readonly errorMessage: Locator;
  readonly dismissErrorButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.acceptedUsernamesHeading = page.getByText('Accepted usernames are:', { exact: true });
    this.passwordHeading = page.getByText('Password for all users:', { exact: true });
    this.errorMessage = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: 'Dismiss error' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillCredentials(username, password);
    await this.submit();
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async loginAsStandardUser(): Promise<void> {
    await this.goto();
    await this.login('standard_user', 'secret_sauce');
  }

  async dismissError(): Promise<void> {
    await this.dismissErrorButton.click();
  }
}
