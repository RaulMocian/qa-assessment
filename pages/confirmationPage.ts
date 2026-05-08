import { Page, Locator, expect } from "@playwright/test";
export class ConfirmationPage {
    readonly page: Page;
    readonly confirmationContainer: Locator;
    readonly confirmationMessage: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.confirmationContainer = page.locator('[data-test="checkout-complete-container"]');
        this.confirmationMessage = page.locator('[data-test="complete-header"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
    }

    //Actions
    async returnToProducts() {
        await this.backHomeButton.click();
    }

    //Assertions
    async isConfirmationPageDisplayed() {
        await this.confirmationContainer.waitFor({ state: 'visible' });
    }

    async checkConfirmationMessageIsDisplayed() {
        expect(this.confirmationMessage).toBeVisible();
    }
}   