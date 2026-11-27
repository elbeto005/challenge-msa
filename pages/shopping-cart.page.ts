import { type Locator, type Page } from "@playwright/test";

export class ShoppingCartPage {

    readonly page: Page;
    readonly pageTitle: Locator;

    // All product rows in the cart table
    readonly cartItems: Locator;

    constructor(page: Page){
        this.page = page;
        this.pageTitle = page.getByRole('heading', { name: 'Shopping cart' });
        // Cart rows have no accessible name, so a CSS class is used
        this.cartItems = page.locator('.cart-item-row');
    }

    async goto(){
        await this.page.goto('/cart');
    }

    // Returns the cart row that contains the given product name
    getCartItem(productName: string){
        return this.cartItems.filter({ hasText: productName });
    }

    // Link with the product name (opens the product detail page)
    getProductNameLink(productName: string){
        return this.getCartItem(productName).getByRole('link', { name: productName, exact: true });
    }

    // Unit price of the product, e.g. "1590.00"
    getPrice(productName: string){
        return this.getCartItem(productName).locator('.product-unit-price');
    }

    // Quantity input of the product (it is a text box: check it with toHaveValue)
    getQuantity(productName: string){
        return this.getCartItem(productName).locator('.qty-input');
    }

    // Total of the row (price x quantity), e.g. "1590.00"
    getTotal(productName: string){
        return this.getCartItem(productName).locator('.product-subtotal');
    }

    // Clicks the product name to open its detail page
    async openProductDetail(productName: string){
        await this.getProductNameLink(productName).click();
    }
}
