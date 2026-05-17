import { test, expect, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { email, password } from '../auth/auth.json';

test.describe('Log in tests', () => {
    let page: Page;
    let context: BrowserContext;

    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
    });

    test.afterEach(async () => {
        await page.close();
        await context.close();
    });

    test('Valid login redirects to boards page', async () => {
        const login = new LoginPage(page);
        await login.gotoLoginPage();
        await login.login(email, password);
        await login.assertLoggedIn();
    });

    test('Login attempt with incorrect password', async () => {
        const login = new LoginPage(page);
        await login.gotoLoginPage();
        await login.login(email, 'wrong-password');

        await expect(login.errorMessage).toBeVisible();
    });
});
