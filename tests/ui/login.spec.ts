import { test, expect } from '@playwright/test';
import { RegisterPage  } from '../../pages/register.page';
import { HomePage  } from '../../pages/home.page';
import { LoginPage } from '../../pages/login.page';
import { createUser } from '../../utils/test-data';

test('TC-Login-01: Login exitoso', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const user = createUser();

    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.registerUser(user);
    await expect(registerPage.confirmationMsg).toBeVisible();
    await homePage.logoutLink.click();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await expect(homePage.getBannerEmailLink(user.email)).toBeVisible();
    await expect(homePage.logoutLink).toBeVisible();

});


test('TC-Login-03: Login fallido con contraseña incorrecta', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const user = createUser();

    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.registerUser(user);
    await expect(registerPage.confirmationMsg).toBeVisible();
    await homePage.logoutLink.click();

    await loginPage.goto();
    await loginPage.login(user.email, 'bad-password');

    await expect(loginPage.errorLoginMsg).toBeVisible();
    await expect(loginPage.credentialErrorMsg).toBeVisible();
});
