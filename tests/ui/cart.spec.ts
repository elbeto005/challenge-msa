import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { ShoppingCartPage } from '../../pages/shopping-cart.page';

test('TC-Cart-01: agregar un producto al carrito', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto();
    await expect(homePage.cartQuantity).toHaveText('(0)');
    await homePage.addProductToCart('14.1-inch Laptop');
    await expect(homePage.productAddedMsg).toBeVisible();
    await expect(homePage.cartQuantity).toHaveText('(1)');

});

test('TC-Cart-03: Ir al detalle del producto desde el carrito', async ({ page }) => {
    const homePage = new HomePage(page);
    const shoppingCart = new ShoppingCartPage(page);
    
    await homePage.goto();
    await expect(homePage.cartQuantity).toHaveText('(0)');
    await homePage.addProductToCart('14.1-inch Laptop');
    await expect(homePage.productAddedMsg).toBeVisible();
    await expect(homePage.cartQuantity).toHaveText('(1)');
    await homePage.goToShoppingCart();
    
    await expect(shoppingCart.pageTitle).toBeVisible();
    await shoppingCart.openProductDetail('14.1-inch Laptop');
    await expect(page).toHaveURL('/141-inch-laptop');
    await expect(page.getByRole('heading', { name: '14.1-inch Laptop' })).toBeVisible();
});

// Failed test
// Add a product to the cart, then verify that the product counter 
// is correct (1). Next, add the same product again and try to validate 
// that the number is correct, but this time it will fail because it 
// compares it to 4, even though there are only 2.
test('TC-Cart-13: agregar mas de un producto al carrito (fallido)', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto();
    await expect(homePage.cartQuantity).toHaveText('(0)');
    await homePage.addProductToCart('14.1-inch Laptop');
    await expect(homePage.productAddedMsg).toBeVisible();
    await expect(homePage.cartQuantity).toHaveText('(1)');
    
    await homePage.addProductToCart('14.1-inch Laptop');
    await expect(homePage.productAddedMsg).toBeVisible();
    await expect(homePage.cartQuantity).toHaveText('(4)');

});