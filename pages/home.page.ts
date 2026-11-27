import { type Locator, type Page } from "@playwright/test";

export class HomePage {

    readonly page: Page;

    // Header
    readonly logoutLink: Locator;
    readonly shoppingCartLink: Locator;
    readonly cartQuantity: Locator;

    // Product list
    readonly productItems: Locator;

    // Notification bar shown after adding a product
    readonly productAddedMsg: Locator;

    constructor(page: Page){
        this.page = page;
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        // Scoped to the header: there is a second "Shopping cart" link in the footer
        this.shoppingCartLink = page.locator('.header-links').getByRole('link', { name: 'Shopping cart' });
        // Number of products shown next to the cart link, e.g. "(1)"
        this.cartQuantity = page.locator('.header-links .cart-qty');
        // Product cards have no accessible role, so a CSS class is used
        this.productItems = page.locator('.product-item');
        this.productAddedMsg = page.getByText('The product has been added to your shopping cart');
    }

    async goto(){
        await this.page.goto('/');
    }

    getBannerEmailLink(email: string){
        return this.page.getByRole('link', { name: email });
    }

    // Returns the product card that contains the given product name
    getProduct(productName: string){
        return this.productItems.filter({ hasText: productName });
    }

    // Clicks "Add to cart" inside the card of the given product
    async addProductToCart(productName: string){
        await this.getProduct(productName).getByRole('button', { name: 'Add to cart' }).click();
    }

    async goToShoppingCart(){
        await this.shoppingCartLink.click();
    }
}
