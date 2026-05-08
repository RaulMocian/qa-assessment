import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
    readonly page: Page;
    readonly checkoutContainer: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutContainer = page.locator('[data-test="checkout-info-container"]');
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('[data-test="continue"]');
    }

    //Assertions
    async isCheckoutPageDisplayed() {
        await this.checkoutContainer.waitFor({ state: 'visible' });
    }
    //Actions
    async fillCheckoutInformation() {
        // Generate random user information for testing
        const firstName = `First${Math.random().toString(36).slice(2, 8)}`;
        const lastName = `Last${Math.random().toString(36).slice(2, 8)}`;
        const postalCode = `${Math.floor(10000 + Math.random() * 90000)}`;

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueToOverview() {
        await this.continueButton.click();
    }
}   