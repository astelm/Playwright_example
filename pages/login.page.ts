import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    page: Page;
    emailInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    errorMessage: Locator;
    headerMFA: Locator;
    dismissMFABtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[type="email"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.loginButton = page.locator('button#login-submit');
        this.errorMessage = page.locator('[data-testid="form-error--content"]');
        this.headerMFA = page.locator('h1[data-testid="mfa-header"]');
        this.dismissMFABtn = page.locator(
            '//button[@id="mfa-promote-dismiss"]'
        );
    }

    async gotoLoginPage() {
        await this.page.goto('/');
        await this.page.click('text=Log in');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.loginButton.click();
        await this.page.waitForTimeout(2000); // redirect
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        let isMFAHeaderVisible = await this.headerMFA.isVisible();
        if (isMFAHeaderVisible === true) {
            await this.dismissMFABtn.click();
        }
        await this.page.waitForLoadState('networkidle');
    }

    async assertLoggedIn() {
        await expect(this.page).toHaveURL(/.*boards/);
        await expect(
            this.page.locator(
                '//h3[@class="boards-page-board-section-header-name"]'
            )
        ).toBeVisible();
    }
}
