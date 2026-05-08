import { Page, Locator } from "@playwright/test";
import { getUserTypeCredentials, UserType } from "../config/authConfig";


export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async login(userType: UserType) {   
        const userCredentials = getUserTypeCredentials(userType);
     
        await this.usernameInput.fill(userCredentials.username);
        await this.passwordInput.fill(userCredentials.password);
        await this.loginButton.click();
    }
}