import {
    test as base,
    chromium,
    Browser,
    BrowserContext,
    Page,
} from '@playwright/test';
export { expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { BoardsPage } from '../pages/boards.page';
import { BoardPage } from '../pages/board.page';
import { email, password } from '../auth/auth.json';

type TestFixtures = {
    browser: Browser;
    context: BrowserContext;
    page: Page;
    loginPage: LoginPage;
    boardsPage: BoardsPage;
    boardPage: BoardPage;
};

export const test = base.extend<TestFixtures>({
    browser: async ({}, use) => {
        console.log('[DEBUG] Launching browser...');
        const browser = await chromium.launch({ headless: true });
        await use(browser);
        console.log('[DEBUG] Browser closed.');
        await browser.close();
    },

    context: async ({ browser }, use) => {
        console.log('[DEBUG] Creating new context...');
        const context = await browser.newContext();
        await use(context);
        console.log('[DEBUG] Context closed.');
        await context.close();
    },

    page: async ({ context }, use) => {
        console.log('[DEBUG] Creating new page...');
        const page = await context.newPage();
        await use(page);
        console.log('[DEBUG] Page closed.');
        await page.close();
    },

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    boardsPage: async ({ page }, use) => {
        const boardsPage = new BoardsPage(page);
        await use(boardsPage);
    },

    boardPage: async ({ page }, use) => {
        const boardPage = new BoardPage(page);
        await use(boardPage);
    },
});

test.beforeEach(async ({ loginPage, browser }) => {
    console.log('[DEBUG] Navigating to login page...');
    await loginPage.gotoLoginPage();
    console.log('[DEBUG] Logging in...');
    await loginPage.login(email, password);
    console.log('[DEBUG] Login successful.');
});

test.afterEach(async ({ boardsPage, page }) => {
    console.log('[DEBUG] Archiving remaining boards...');
    await page.goto('https://trello.com/my/boards');
    const boards = page.locator('//div[@class="board-tile-details-name"]');
    const count = await boards.count();
    if (count > 0) {
        console.log(`[DEBUG] Found ${count} boards to archive.`);
        await boardsPage.archiveAllBoards();
    } else {
        console.log('[DEBUG] No boards found to archive.');
    }
    console.log('[DEBUG] All boards archived.');
    await page.close();
    console.log('[DEBUG] Test completed and page closed.');
});
