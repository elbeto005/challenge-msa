import { test, expect } from '@playwright/test';
import { RegisterPage, RegisterData } from '../../pages/register.page';
import { createUser } from '../../utils/test-data'

test('TC-Reg-01: register a new user successfully', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const user = createUser();

    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.fillRegistrationForm(user);
    await registerPage.registerBtn.click();
    await expect(registerPage.confirmationMsg).toBeVisible();

    // TODO: move header locators to HomePage
    await expect(page.getByRole('link', { name: user.email })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();

});

test('TC-Reg-03: register with an already registered email shows an error', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const user = createUser();

    
    await registerPage.goto();
    await expect(registerPage.pageName).toHaveText('Register');
    await registerPage.fillRegistrationForm(user);
    await registerPage.registerBtn.click();
    await expect(registerPage.confirmationMsg).toBeVisible();
    // TODO: move header locators to HomePage.
    await page.getByRole('link', { name: 'Log out' }).click();

    await registerPage.goto();
    await registerPage.fillRegistrationForm(user);
    await registerPage.registerBtn.click();

    await expect(registerPage.emailErrorMsg).toBeVisible();

});

