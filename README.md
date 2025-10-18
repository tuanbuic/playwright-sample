# Playwright Enterprise Starter (TypeScript)

## Setup
1. Install deps
   ```bash
   npm install
   npx playwright install
   ```
2. Choose environment: set ENV variable or use npm_config_env
   ```bash
   ENV=dev npx playwright test
   # or
   npm run test -- --env=dev
   ```

## Running
- Run all tests:
  ```bash
  npm test
  ```
- Run specific project/browser:
  ```bash
  npx playwright test --project=chromium
  ```
- Run headed
  ```bash
  npm run test:headed
  ```

## Notes
- For large suites prefer API-based setup (faster) instead of UI login fixtures.
- Extend the `src/fixtures` folder for shared flows.
- Add Allure or another reporter later for richer reports.
