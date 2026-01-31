import { BasePage } from './base.page';

export class InventoryPage extends BasePage {
    private readonly titleSpan = this.page.locator('.title');
    private readonly inventoryItems = this.page.locator('.inventory_item');

    async getInventoryTitle() {
        return await this.titleSpan.textContent();
    }

    async getInventoryItemCount() {
        return await this.inventoryItems.count();
    }
}
