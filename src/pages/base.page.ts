import { Page } from '@playwright/test';

export class HomePage {
  protected page: Page;
  constructor(page: Page) { this.page = page; }

  async getHeading(selector = 'h1') {
    return this.page.textContent(selector);
  }
}
