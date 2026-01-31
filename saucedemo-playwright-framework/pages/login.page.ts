import { BasePage } from './base.page';
import { InventoryPage } from './inventory.page';

export class LoginPage extends BasePage {
    private readonly userNameInput = this.page.locator('[data-test="username"]');
    private readonly passwordInput = this.page.locator('[data-test="password"]');
    private readonly loginButton = this.page.locator('[data-test="login-button"]');

    async login(username: string, password: string): Promise<InventoryPage> {
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        return new InventoryPage(this.page);
    }
}
