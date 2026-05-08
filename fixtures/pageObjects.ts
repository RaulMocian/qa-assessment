import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutInformationPage';
import { CheckoutOverviewPage } from '../pages/checkoutOverviewPage';
import { ConfirmationPage } from '../pages/confirmationPage';
/**
 * Custom fixtures for page objects
 *
 * These fixtures automatically initialize page objects for each test,
 * eliminating the need for manual initialization in beforeEach hooks.
 *
 * Usage:
 * import { test } from '../fixtures/pageObjects.js';
 *
 * test('my test', async ({ page, loginPage }) => {
 *     // page objects are ready to use
 * });
 */

type PageObjectsFixtures = {
    loginPage: LoginPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    checkoutOverviewPage: CheckoutOverviewPage;
    confirmationPage: ConfirmationPage;
};

export const test = base.extend<PageObjectsFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productsPage: async ({ page }, use) => {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },
    checkoutOverviewPage: async ({ page }, use) => {
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await use(checkoutOverviewPage);
    },
    confirmationPage: async ({ page }, use) => {
        const confirmationPage = new ConfirmationPage(page);
        await use(confirmationPage);
    }
});