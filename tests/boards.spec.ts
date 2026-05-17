import { test, expect } from '../fixtures/baseTest';

test.describe('Board tests', () => {
    test('Create new board', async ({ boardsPage }) => {
        const boardName = `Test_Board_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;
        await boardsPage.createBoard(boardName);
        await boardsPage.assertBoardExists(boardName);
        await boardsPage.deleteBoard(boardName); // Cleanup
    });

    test('Rename board', async ({ boardsPage }) => {
        const boardName = `Test_Board_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;
        const updatedBoardName = `${boardName}_Renamed`;

        await boardsPage.createBoard(boardName);
        await boardsPage.renameBoard(boardName, updatedBoardName);
        await boardsPage.assertBoardExists(updatedBoardName);
        await boardsPage.deleteBoard(updatedBoardName); // Cleanup
    });

    test('Open existing board', async ({ boardsPage, boardPage }) => {
        const boardName = `Test_Board_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        await boardsPage.createBoard(boardName);
        await boardsPage.selectBoard(boardName);
        await expect(boardPage.boardTitle).toContainText(boardName);
        await boardsPage.deleteBoard(boardName); // Cleanup
    });

    test('Rename list and revert', async ({ boardPage, boardsPage, page }) => {
        const boardName = `Test_Board_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        await boardsPage.createBoard(boardName);
        await boardsPage.selectBoard(boardName);
        await page.waitForTimeout(1000);

        const defaultListExists = await boardPage.checkListExists('To Do');
        if (!defaultListExists) {
            await boardPage.createList('To Do');
        }
        await page.waitForTimeout(1000);

        const newName = `List_${Date.now()}`;
        await boardPage.renameList('To Do', newName);
        await page.waitForTimeout(1000);
        const createdListExists = await boardPage.checkListExists(newName);
        expect(createdListExists).toBe(true);

        await boardPage.renameList(newName, 'To Do');
        await boardsPage.deleteBoard(boardName); // Cleanup
    });

    test('Archive a list from the board', async ({
        boardPage,
        boardsPage,
        page,
    }) => {
        const boardName = `Test_Board_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        await boardsPage.createBoard(boardName);
        await boardsPage.selectBoard(boardName);

        const tempList = 'To Do';
        if (!(await boardPage.checkListExists(tempList))) {
            await boardPage.createList(tempList);
        }
        await page.waitForTimeout(1000);
        await boardPage.archiveList(tempList);
        const archiveNotificationText =
            await boardPage.getArchiveNotificationText();
        expect(archiveNotificationText).toContain('List archived');

        await boardsPage.deleteBoard(boardName); // Cleanup
    });

    test('Delete board (archive from workspace)', async ({ boardsPage }) => {
        const boardName = `Board_to_delete_${new Date()
            .toISOString()
            .replace(/[:.]/g, '-')}`;

        await boardsPage.createBoard(boardName);
        await boardsPage.deleteBoard(boardName);
        await boardsPage.assertBoardNotExists(boardName);
    });
});
