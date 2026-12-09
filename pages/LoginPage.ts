
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#submit');
        this.errorMessage = page.locator('#error');
    }

    // Navigate to login page
    async navigateToLoginPage() {
        await this.page.goto(process.env.BASE_URL!);
    }

    // Enter username
    async enterUsername(username: string) {
        await this.username.fill(username);
    }

    // Enter password
    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    // Click login button
    async clickLoginButton() {
        await this.loginButton.click();
    }

    // Login method
    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}
