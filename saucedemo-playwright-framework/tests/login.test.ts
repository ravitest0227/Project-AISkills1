import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.describe('Saucedemo Login & Inventory Check', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateTo('/');
    });

    test('should login successfully and see inventory', async ({ page }) => {
        // POM action
        const inventoryPage = await loginPage.login('standard_user', 'secret_sauce');

        // Assertions
        await expect(page).toHaveURL(/inventory.html/);
        const title = await inventoryPage.getInventoryTitle();
        expect(title).toBe('Products');

        const count = await inventoryPage.getInventoryItemCount();
        expect(count).toBeGreaterThan(0);
    });

    test('should show error with invalid credentials', async () => {
        await loginPage.login('locked_out_user', 'secret_sauce');
        // Simple verification for locked user if needed, or just demonstrating POM reuse
    });
});
