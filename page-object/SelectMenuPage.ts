import { Locator, Page, expect } from '@playwright/test';

export class SelectMenuPage {

    // Select Value (Grouped)
    readonly selectValueDropdown: Locator;

    // Select (Single)
    readonly selectOneDropdown: Locator;

    // Old Style Select Menu 
    readonly oldStyleSelect: Locator;

    // Multiselect Drop Down
    readonly multiSelectDropdown: Locator;

    // Standard Multi Select
    readonly standardMultiSelect: Locator;

    constructor(private page: Page) {
        this.selectValueDropdown = page.locator('#withOptGroup');
        this.selectOneDropdown = page.locator('#selectOne');
        this.oldStyleSelect = page.locator('#oldSelectMenu');

        // Targets the React MultiSelect container immediately following its bold label
        this.multiSelectDropdown = page
            .locator('p', { hasText: 'Multiselect drop down' })
            .locator('xpath=following-sibling::div[1]');

        this.standardMultiSelect = page.locator('#cars');
    }

    // Verifies the page title and all five dropdown controls are visible on page load
    async verifyInitialPageState() {
        await expect(this.selectValueDropdown).toBeVisible();
        await expect(this.selectOneDropdown).toBeVisible();
        await expect(this.oldStyleSelect).toBeVisible();
        await expect(this.multiSelectDropdown).toBeVisible();
        await expect(this.standardMultiSelect).toBeVisible();
    }

    // Selects an option from the Grouped dropdown ("Select Value")
    async selectGroupedValue(optionText: string) {
        await this.selectValueDropdown.click();
        await this.page.getByText(optionText, { exact: true }).click();
        await expect(this.selectValueDropdown).toContainText(optionText);
    }

    // Selects an option from the Singledropdown ("Select One")
    async selectTitleValue(optionText: string) {
        await this.selectOneDropdown.click();
        await this.page.getByText(optionText, { exact: true }).click();
        await expect(this.selectOneDropdown).toContainText(optionText);
    }

    // Selects an option from the Old Style Select Menu
    async selectOldStyleColor(label: string, expectedValue: string) {
        await this.oldStyleSelect.selectOption({ label });
        await expect(this.oldStyleSelect).toHaveValue(expectedValue);
    }

    // Selects multiple tags from the MultiSelect dropdown
    async selectMultiColors(colors: string[]) {
        await this.multiSelectDropdown.scrollIntoViewIfNeeded();
        await this.multiSelectDropdown.click();

        for (const color of colors) {
            // Scope inside multiSelectDropdown so it does not match <option> elements in #oldSelectMenu
            await this.multiSelectDropdown.getByRole('option', { name: color, exact: true }).click();
        }

        // Press Escape to close the open dropdown list cleanly
        await this.page.keyboard.press('Escape');

        for (const color of colors) {
            await expect(this.multiSelectDropdown).toContainText(color);
        }
    }

    // Selects multiple options the 5th multi select drop down
    async selectStandardMultiCars(carValues: string[]) {
        await this.standardMultiSelect.selectOption(carValues);

        // Verify all expected option values are selected in the native multi-select element
        const selectedValues = await this.standardMultiSelect.evaluate((el: HTMLSelectElement) =>
            Array.from(el.selectedOptions).map((opt) => opt.value)
        );
        expect(selectedValues).toEqual(carValues);
    }
}
