import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../pages/register.page';
import { HomePage } from '../../pages/home.page'
import { createUser } from '../../utils/test-data'

test('TC-Reg-01: registrar un usuario nuevo de forma exitosa', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const homePage = new HomePage(page);
    const user = createUser();

    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.registerUser(user);
    await expect(registerPage.confirmationMsg).toBeVisible();

    await expect(homePage.getBannerEmailLink(user.email)).toBeVisible();
    await expect(homePage.logoutLink).toBeVisible();

});

test('TC-Reg-03: registrarse con un usuario existente muestra un error', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const homePage = new HomePage(page);
    const user = createUser();

    
    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.registerUser(user);
    await expect(registerPage.confirmationMsg).toBeVisible();
    await expect(homePage.logoutLink).toBeVisible();
    await homePage.logoutLink.click();

    await registerPage.goto();
    await registerPage.registerUser(user);

    await expect(registerPage.emailErrorMsg).toBeVisible();

});

