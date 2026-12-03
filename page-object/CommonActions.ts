import { Locator, Page, expect } from '@playwright/test'

export class CommonActions {
    
    readonly title: Locator


    constructor(private page: Page) {
        this.title = page.locator('h5')
    }

    //verify correctURL
    async verifyUrl(expectedUrl: string | RegExp) {
        await expect(this.page).toHaveURL(expectedUrl)
    }
}
