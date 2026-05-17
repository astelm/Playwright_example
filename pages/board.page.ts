import { Page, Locator, expect } from '@playwright/test';

export class BoardPage {
    page: Page;
    boardTitle: Locator;
    addListBtn: Locator;
    createListBtn: Locator;
    listNameInput: Locator;
    listNameLabel: Locator;
    textarea: Locator;
    boardCanvas: Locator;
    cardAddBtn: Locator;
    cardArchiveBtn: Locator;
    cardDeleteBtn: Locator;
    confirmDeleteBtn: Locator;
    cardDetailTitleInput: Locator;
    closeDialogBtn: Locator;
    listExtrasMenuBtn: Locator;
    archiveListBtn: Locator;
    archiveListNotification: Locator;

    constructor(page: Page) {
        this.page = page;
        this.boardTitle = page.locator('[data-testid="board-name-display"]');
        this.addListBtn = page.locator(
            '//button[@data-testid="list-composer-button"]'
        );
        this.createListBtn = page.locator(
            '//button[@data-testid="list-composer-add-list-button"]'
        );
        this.listNameInput = page.locator('//form//textarea');
        this.listNameLabel = page.locator(
            '(//h2[@data-testid="list-name"])[text()="To Do"]'
        );
        this.textarea = page.locator('//textarea');
        this.boardCanvas = page.locator('.board-canvas');
        this.cardAddBtn = page.locator('[data-testid=list-add-card-button]');
        this.cardArchiveBtn = page.locator(
            '[data-testid="card-back-archive-button"]'
        );
        this.cardDeleteBtn = page.locator(
            '[data-testid="card-back-delete-card-button"]'
        );
        this.confirmDeleteBtn = page.locator(
            '[data-testid="popover-confirm-button"]'
        );
        this.cardDetailTitleInput = page.locator(
            '[data-testid="card-back-title-input"]'
        );
        this.closeDialogBtn = page.locator('[aria-label="Close dialog"]');
        this.listExtrasMenuBtn = page.locator('.list-header-extras-menu');
        this.archiveListBtn = page.locator('text=Archive this list');
        this.archiveListNotification = page.locator('//div[@role="alert"]');
    }

    private getListContainer(listName: string): Locator {
        return this.page.locator(
            `//h2[text()="${listName}"]/ancestor::div[@data-testid="list"]`
        );
    }

    async addCardToList(listName: string, cardTitle: string) {
        const list: Locator = this.getListContainer(listName);
        await list.locator(this.cardAddBtn).click();
        await this.page.locator('//form//textarea').fill(cardTitle);
        await list.locator('text=Add card').click();
        await this.boardCanvas.click();
    }

    async assertCardExists(cardTitle: string) {
        const card: Locator = this.page.locator(
            `//div[@data-testid="list"]//ol//a[text()="${cardTitle}"]`
        );
        await expect(card).toBeVisible();
    }

    async deleteCard(cardTitle: string) {
        const card: Locator = this.page
            .locator(`//div[@data-testid="list"]//ol//a[text()="${cardTitle}"]`)
            .first();
        await card.click();
        await this.page.waitForTimeout(1000);
        await this.cardArchiveBtn.click();
        await this.cardDeleteBtn.click();
        await this.confirmDeleteBtn.click();
        await this.page.waitForTimeout(1000);
    }

    async renameCard(oldTitle: string, newTitle: string) {
        const card: Locator = this.page
            .locator(`//div[@data-testid="list"]//ol//a[text()="${oldTitle}"]`)
            .first();
        await card.click();
        await this.page.waitForTimeout(1000);
        await this.cardDetailTitleInput.fill(newTitle);
        await this.cardDetailTitleInput.press('Enter');
        await this.closeDialogBtn.click();
    }

    async createList(title: string) {
        if (await this.listNameInput.isVisible()) {
            await this.listNameInput.fill(title);
            await this.createListBtn.click();
        } else {
            await this.addListBtn.click();
            await this.listNameInput.fill(title);
            await this.createListBtn.click();
        }
    }

    async renameList(oldName: string, newName: string) {
        const listHeader: Locator = this.page
            .locator(
                `//div[@data-testid="list-header"]//h2[text()="${oldName}"]`
            )
            .first();
        await listHeader.click();

        const input: Locator = this.page.locator(
            `//div[@data-testid="list-header"]//textarea[text()="${oldName}"]`
        );
        await input.fill(newName, { timeout: 5000 });
        await this.boardCanvas.click();
    }

    async moveCard(cardTitle: string, targetListName: string) {
        const card: Locator = this.page
            .locator(`//div[@data-testid="list"]//ol//a[text()="${cardTitle}"]`)
            .first();
        const targetList: Locator = this.getListContainer(targetListName);
        await card.dragTo(targetList);
    }

    async archiveList(listName: string) {
        const list: Locator = this.getListContainer(listName);
        const menuBtn: Locator = list.locator(
            '//button[@data-testid="list-edit-menu-button"]'
        );
        await menuBtn.click();

        await this.archiveListBtn.click();
    }

    async checkListExists(listName: string) {
        const list: Locator = this.page.locator(
            `//div[@data-testid="list-header"]//h2[text()="${listName}"]`
        );

        return await list.isVisible();
    }

    async checkCardExists(cardTitle: string) {
        const card: Locator = this.page.locator(
            `//div[@data-testid="list"]//ol//a[text()="${cardTitle}"]`
        );
        return await card.isVisible();
    }

    async getArchiveNotificationText(): Promise<string> {
        const text = await this.archiveListNotification.textContent();
        return text || ''; // Ensure it returns an empty string if textContent is null
    }
}
