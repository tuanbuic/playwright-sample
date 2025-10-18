import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username = '#username';
  readonly password = '#password';
  readonly submit = 'button[type="submit"]';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.submit);
  }
}
