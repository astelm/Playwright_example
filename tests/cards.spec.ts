import { test, expect } from '../fixtures/baseTest';

test.describe('Card tests', () => {
    let boardName: string;

    test.beforeEach(async ({ boardsPage, boardPage, page }) => {
        boardName = `Board_${new Date().toISOString().replace(/[:.]/g, '-')}`;
        await boardsPage.createBoard(boardName);
        await boardsPage.selectBoard(boardName);
        await boardPage.page.waitForTimeout(1000);
        if (!(await boardPage.checkListExists('To Do'))) {
            await boardPage.createList('To Do');
        }
        await page.waitForTimeout(1000);
        if (!(await boardPage.checkListExists('Done'))) {
            await boardPage.createList('Done');
        }
        await boardPage.page.waitForTimeout(1000);
    });

    test.afterEach(async ({ boardsPage }) => {
        // Clean up by deleting the board after each test
        await boardsPage.deleteBoard(boardName);
    });

    test('Create and delete card with cleanup', async ({ boardPage, page }) => {
        const title = `Card_${new Date().toISOString().replace(/[:.]/g, '-')}`;
        await boardPage.addCardToList('To Do', title);
        await boardPage.assertCardExists(title);
        await boardPage.deleteCard(title);
        await expect(
            page.locator(`//div[data-testid="list"]//ol//a[text()="${title}"]`)
        ).toHaveCount(0);
    });

    test('Rename a Trello card', async ({ boardPage, page }) => {
        const oldTitle = `Old_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        const newTitle = `New_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        await boardPage.addCardToList('To Do', oldTitle);
        await page.waitForTimeout(1000);
        await boardPage.renameCard(oldTitle, newTitle);
        await boardPage.assertCardExists(newTitle);
        await boardPage.deleteCard(newTitle);
    });

    test('Move card between lists and clean up', async ({
        boardPage,
        page,
    }) => {
        const cardTitle = `Move_${Date.now()}`;
        await boardPage.addCardToList('To Do', cardTitle);
        await page.waitForTimeout(1000);
        await boardPage.moveCard(cardTitle, 'Done');
        await boardPage.assertCardExists(cardTitle);
        await boardPage.deleteCard(cardTitle);
    });
});
