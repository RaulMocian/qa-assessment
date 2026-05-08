import { test } from '../fixtures/pageObjects';

test.describe('Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('should login successfully with valid credentials', async ({ loginPage, productsPage }) => {
        // Login with with desired user type
        await loginPage.login('problem_user');
        // Verify that the products page is displayed after login
        await productsPage.isProductsPageDisplayed();
    });
});