import { test, expect } from '../../base/base.test';
import { Config } from '../../config/env.config';

test('login flow - example', async ({ loginPage, page }) => {
  await page.goto('/login');
  await loginPage.login(Config.username, Config.password);

  const h1 = await page.textContent('h2');
  expect(h1).toContain('Secure Area');
});
