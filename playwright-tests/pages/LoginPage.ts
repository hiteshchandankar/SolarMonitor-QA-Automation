import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginSelectors } from '../selectors/loginSelectors';

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly rememberMeCheckbox: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly loginHeading: Locator;

    // User Profile and Logout
    readonly userMenuButton: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator(
            LoginSelectors.usernameInput
        );

        this.passwordInput = page.locator(
            LoginSelectors.passwordInput
        );

        this.rememberMeCheckbox = page.locator(
            LoginSelectors.rememberMeCheckbox
        );

        this.loginButton = page.locator(
            LoginSelectors.loginButton
        );

        this.errorMessage = page.locator(
            LoginSelectors.errorMessage
        );

        this.loginHeading = page.getByRole('heading', {
            name: LoginSelectors.loginHeading
        });

        this.userMenuButton = page.locator(
            LoginSelectors.userMenuButton
        );

        this.logoutButton = page.locator(
            LoginSelectors.logoutButton
        );
    }

    async open(): Promise<void> {
        await this.navigateTo('/Account/Login');
    }

    async login(
        username: string,
        password: string
    ): Promise<void> {

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async selectRememberMe(): Promise<void> {
        await this.rememberMeCheckbox.check();
    }

    // Logout from application
    async logout(): Promise<void> {

        await this.userMenuButton.click();
        await this.logoutButton.click();
    }
}