import { type Locator, type Page } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly rememberMe: Locator;
    readonly forgotPasswordLink: Locator;
    readonly loginBtn: Locator;
    readonly errorLoginMsg: Locator;
    readonly credentialErrorMsg: Locator;


    constructor(page: Page){
        this.page = page;
        this.pageTitle = page.getByRole('heading', { name: 'Welcome, Please Sign In!' });
        this.email = page.getByRole('textbox', { name: 'Email:' });
        this.password = page.getByRole('textbox', { name: 'Password:' });
        this.rememberMe = page.getByRole('checkbox', { name: 'Remember me?' });
        this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
        this.loginBtn = page.getByRole('button', { name: 'Log in' });
        this.errorLoginMsg = page.getByText('Login was unsuccessful.');
        this.credentialErrorMsg = page.getByText('The credentials provided are incorrect');
    }

    // Methods

    async goto(){
        await this.page.goto('/login');
    }

    async login(email: string, password: string){
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async checkRememberMe(){
        await this.rememberMe.check()
    }

}
