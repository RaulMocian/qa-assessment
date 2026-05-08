import { Page, Locator } from "@playwright/test";
export class CheckoutOverviewPage {
    readonly page: Page;
    readonly overviewContainer: Locator;
    readonly finishButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.overviewContainer = page.locator('[data-test="checkout-summary-container"]');
        this.finishButton = page.locator('[data-test="finish"]');
    }

    //Assertions
    async isOverviewPageDisplayed() {
        await this.overviewContainer.waitFor({ state: 'visible' });
    }

    //Actions
    async finishCheckout() {
        await this.finishButton.click();
    }
}