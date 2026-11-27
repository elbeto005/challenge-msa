import { type Locator, type Page } from "@playwright/test";

// Data needed to register a user
export interface RegisterData {
    gender: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export class RegisterPage {

    readonly page: Page;
    readonly pageName: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerBtn: Locator;
    readonly confirmationMsg: Locator;
    readonly emailErrorMsg: Locator;

    constructor(page: Page){
        this.page = page;
        this.pageName = page.getByRole('heading', { name: 'Register' });
        this.firstName = page.getByRole('textbox', { name: 'First name:' });
        this.lastName = page.getByRole('textbox', { name: 'Last name:' });
        this.email = page.getByRole('textbox', { name: 'Email:' });
        this.password = page.getByRole('textbox', { name: 'Password:', exact: true });
        this.confirmPassword = page.getByRole('textbox', { name: 'Confirm password:' });
        this.registerBtn = page.getByRole('button', { name: 'Register' });
        this.confirmationMsg = page.getByText('Your registration completed');
        this.emailErrorMsg = page.getByText('The specified email already exists');
    }

    // Methods

    async goto(){
        await this.page.goto('/register');
    }

    async fillField(locator: Locator, text: string){
        await locator.fill(text);
    }

    async click(locator: Locator){
        await locator.click();
    }

    // Selects the gender radio button by its visible label (e.g. 'Male', 'Female')
    async selectGender(gender: string){
        await this.page.getByRole('radio', { name: gender, exact: true }).check();
    }

    // Fills the whole registration form (does not submit it)
    async fillRegistrationForm(data: RegisterData){
        await this.selectGender(data.gender);
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.confirmPassword);
    }

    // TODO (HomePage): use the account link in the header (shows the user email) to confirm the user is logged in

}
