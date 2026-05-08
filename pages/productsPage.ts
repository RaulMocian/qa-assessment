import { Page, Locator, expect } from "@playwright/test";

export class ProductsPage {
    readonly page: Page;
    readonly productsTab: Locator;
    readonly productItems: Locator;
    readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsTab = page.locator('[data-test="title"]');
        this.productItems = page.locator('[data-test="inventory-item"]');
        this.cartButton = page.locator('[data-test="shopping-cart-link"]')
    }

    //Actions
    async addRandomProductToCart() {
        const productCount = await this.productItems.count();
        const randomIndex = Math.floor(Math.random() * productCount);
        const randomProduct = this.productItems.nth(randomIndex);
        const productName = await randomProduct.locator('[data-test="inventory-item-name"]').textContent();
        console.log(`Adding product to cart: ${productName}`);
        const addToCartButton = randomProduct.getByRole('button');
        await addToCartButton.click();
        expect(addToCartButton).toHaveText('Remove');

        return productName?.trim() || '';
    }

    async goToCart() {
        await this.cartButton.click();
    }   

    //Assertions 
    async isProductsPageDisplayed() {
        await this.productsTab.waitFor({ state: 'visible' });
    }

    async isCartBadgeDisplayed() {
        const cartBadge = this.cartButton.locator('.shopping_cart_badge');
        await cartBadge.waitFor({ state: 'visible' });
        expect(cartBadge).toHaveText('1');
    }
}