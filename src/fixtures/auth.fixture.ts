import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

export const authTest = base.extend({
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.navigate();
    const { Config } = await import('../config/env.config');
    await login.login(Config.username, Config.password);
    await use(page);
  }
});
