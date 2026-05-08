import { Page, Locator, expect } from "@playwright/test";
export class CartPage {
    readonly page: Page 
    readonly cartContainer: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartContainer = page.locator('[data-test="cart-contents-container"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
}
    //Assertions
    async isCartPageDisplayed() {
        await this.cartContainer.waitFor({ state: 'visible' });
    }

    async checkProductIsInCart(productName: string) {
        const productLocator = this.cartContainer.locator(`[data-test="inventory-item-name"]`, { hasText: productName });
        await productLocator.waitFor({ state: 'visible' });
        expect(productLocator).toHaveText(productName);
    }

    //Actions
    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}