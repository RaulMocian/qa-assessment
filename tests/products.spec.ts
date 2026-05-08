import {test} from '../fixtures/pageObjects';

test.describe('Products Tests', () => {

    test.beforeEach(async ({ page, loginPage }) => {
        await page.goto('/');
        await loginPage.login('standard_user');
    });
    test('User should be able to add a random product to the cart and complete the purchase', async ({ productsPage, cartPage, checkoutPage, checkoutOverviewPage, confirmationPage }) => {
        // Add a random product to the cart
        const productName = await productsPage.addRandomProductToCart();
        // Verify that the cart badge is displayed after adding a product to the cart
        await productsPage.isCartBadgeDisplayed();
        // Go to the cart page
        await productsPage.goToCart();
        // Verify that the cart page is displayed
        await cartPage.isCartPageDisplayed();
        // Assert that the correct product is in the cart
        await cartPage.checkProductIsInCart(productName);   
        // Proceed to checkout
        await cartPage.proceedToCheckout();
        // Verify that the checkout page is displayed
        await checkoutPage.isCheckoutPageDisplayed();
        // Complete the checkout process
        await checkoutPage.fillCheckoutInformation();
        // Verify that the order confirmation page is displayed
        await checkoutPage.continueToOverview();
        // Verify that the overview page is displayed
        await checkoutOverviewPage.isOverviewPageDisplayed();
        // Finish the purchase
        await checkoutOverviewPage.finishCheckout();
        // Verify that the order confirmation page is displayed
        await confirmationPage.isConfirmationPageDisplayed();
        await confirmationPage.checkConfirmationMessageIsDisplayed();
        await confirmationPage.returnToProducts();
        // Verify that the products page is displayed after returning from confirmation page
        await productsPage.isProductsPageDisplayed();
    });
});