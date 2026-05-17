import { expect, Page, Locator } from '@playwright/test';

export class BoardsPage {
    readonly page: Page;
    readonly createButton: Locator;
    readonly boardTitleInput: Locator;
    readonly createBoardSubmitButton: Locator;
    readonly boardNameDisplay: Locator;
    readonly boardNameInput: Locator;
    readonly showMenuButton: Locator;
    readonly closeBoardButton: Locator;
    readonly closeBoardConfirmButton: Locator;
    readonly permanentlyDeleteBoardButton: Locator;
    readonly deleteBoardConfirmButton: Locator;
    readonly boardsList: Locator;

    constructor(page: Page) {
        this.page = page;
        this.createButton = page.locator('[data-testid="create-board-tile"]');
        this.boardTitleInput = page.locator(
            '[data-testid="create-board-title-input"]'
        );
        this.createBoardSubmitButton = page.locator(
            '[data-testid="create-board-submit-button"]'
        );
        this.boardNameDisplay = page.locator(
            '[data-testid="board-name-display"]'
        );
        this.boardNameInput = page.locator('[data-testid="board-name-input"]');
        this.showMenuButton = page.getByRole('button', { name: 'Show menu' });
        this.closeBoardButton = page.getByText('Close board');
        this.closeBoardConfirmButton = page.getByTestId(
            'popover-close-board-confirm'
        );
        this.permanentlyDeleteBoardButton = page.getByText(
            'Permanently delete board'
        );
        this.deleteBoardConfirmButton = page.getByTestId(
            'close-board-delete-board-confirm-button'
        );
        this.boardsList = page.locator('//section//li/div');
    }

    async selectBoard(name: string) {
        await this.page.locator(`//div[@title="${name}"]`).click();
    }

    async createBoard(name: string) {
        await this.createButton.click();
        await this.boardTitleInput.fill(name);
        await this.createBoardSubmitButton.click();
        await this.page.waitForURL('**/b/**');
        await this.page.goto('https://trello.com/my/boards');
    }

    async assertBoardExists(name: string) {
        await expect(
            this.page.locator(`//div[@title="${name}"]`)
        ).toBeVisible();
    }

    async renameBoard(oldName: string, newName: string) {
        await this.selectBoard(oldName);
        await this.boardNameDisplay.click();
        await this.boardNameInput.fill(newName);
        await this.boardNameInput.press('Enter');
        await this.page.goto('https://trello.com/my/boards');
    }

    async deleteBoard(name: string) {
        if (
            this.page.url().includes('w/') ||
            this.page.url().includes('boards')
        ) {
            await this.selectBoard(name);
        }
        await this.showMenuButton.click();
        await this.closeBoardButton.click();
        await this.closeBoardConfirmButton.click();
        await this.permanentlyDeleteBoardButton.click();
        await this.deleteBoardConfirmButton.click();
        await this.page.goto('https://trello.com/my/boards');
    }

    async assertBoardNotExists(name: string) {
        await expect(this.page.locator(`//div[@title="${name}"]`)).toHaveCount(
            0
        );
    }

    async archiveAllBoards() {
        const boards = this.boardsList;
        const count = await boards.count();
        for (let i = 0; i < count; i++) {
            const boardName = await boards
                .nth(i)
                .locator('//div[@class="LinesEllipsis  "]')
                .textContent();
            if (boardName) {
                await this.deleteBoard(boardName);
            }
        }
    }
}
