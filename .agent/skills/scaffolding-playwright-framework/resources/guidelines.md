# Playwright Framework Guidelines (2026)

## 1. Locators over String Selectors
Never use absolute XPaths or brittle CSS.
- **Good:** `this.page.getByRole('button', { name: 'Login' })`
- **Avoid:** `this.page.locator('//div[2]/button[1]')`

## 2. Page Object Model (POM)
- Encapsulate the UI logic. Tests should read like a story, not a list of clicks.
- **Test:** `await loginPage.login(user, pass);`
- **Page:** Internalizes the `.fill()` and `.click()` calls.

## 3. Environment Secrets
Use `.env` files for URLs and credentials. Use `process.env` in `playwright.config.ts`.

## 4. Custom Reporters
A custom reporter should provide actionable feedback. Log slow tests, failed screenshots, and API request traces.

## 5. Parallelism and Sharding
Always design tests to be atomic and independent so they can run in parallel.
- Avoid global state.
- Each test should start with a clean session.
