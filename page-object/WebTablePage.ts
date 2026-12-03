import { Locator, Page, expect } from '@playwright/test'
import { CommonActions } from './commonActions'


export class WebTablesPage {
  private commonActions: CommonActions

  // Page & Toolbar Locators
  readonly pageHeading: Locator
  readonly addButton: Locator
  readonly searchBox: Locator
  readonly table: Locator
  readonly tableRows: Locator

  // Pagination Locators
  readonly paginationContainer: Locator
  readonly previousButton: Locator
  readonly nextButton: Locator
  readonly pageSizeSelect: Locator
  readonly firstButton: Locator
  readonly lastButton: Locator

  // Registration Modal Form Locators
  readonly firstNameInput: Locator
  readonly lastNameInput: Locator
  readonly emailInput: Locator
  readonly ageInput: Locator
  readonly salaryInput: Locator
  readonly departmentInput: Locator
  readonly submitButton: Locator

  constructor(private page: Page) {
    this.commonActions = new CommonActions(page)

    this.pageHeading = page.locator('h1')
    this.addButton = page.locator('#addNewRecordButton')
    this.searchBox = page.locator('#searchBox')
    this.table = page.locator('table')
    this.tableRows = page.locator('tbody tr')

    // Pagination controls below the table
    this.paginationContainer = page.locator('.pagination')
    this.previousButton = page.getByRole('button', { name: 'Previous' })
    this.nextButton = page.getByRole('button', { name: 'Next' })
    this.firstButton = page.getByRole('button', { name: 'First' })
    this.lastButton = page.getByRole('button', { name: 'Last' })
    this.pageSizeSelect = page.locator('select.form-control', { hasText: 'Show 10' })

    // Modal inputs
    this.firstNameInput = page.locator('#firstName')
    this.lastNameInput = page.locator('#lastName')
    this.emailInput = page.locator('#userEmail')
    this.ageInput = page.locator('#age')
    this.salaryInput = page.locator('#salary')
    this.departmentInput = page.locator('#department')
    this.submitButton = page.locator('#submit')

  }



  // Verifies page heading, toolbar, initial records, action icons, and pagination on load
  async verifyInitialPageState(expectedNames: string[]) {
    await expect(this.pageHeading).toHaveText('Web Tables')
    await expect(this.addButton).toBeVisible()
    await expect(this.searchBox).toBeVisible()
    await expect(this.table).toBeVisible()

    // Verify each default person is listed and has visible Edit & Delete icons
    for (const name of expectedNames) {
      const row = this.tableRows.filter({ hasText: name })
      await expect(row).toBeVisible()
      await expect(row.locator('span[title="Edit"]')).toBeVisible()
      await expect(row.locator('span[title="Delete"]')).toBeVisible()
    }

    // Verify pagination controls are displayed
    await expect(this.previousButton).toBeVisible()
    await expect(this.firstButton).toBeVisible()
    await expect(this.nextButton).toBeVisible()
    await expect(this.lastButton).toBeVisible()
    await expect(this.pageSizeSelect).toBeVisible()
  }


  // Helper to fill and submit the modal form (reused for both Add and Edit)
  async fillAndSubmitForm(
    firstName: string,
    lastName: string,
    email: string,
    age: string,
    salary: string,
    department: string
  ) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.ageInput.fill(age);
    await this.salaryInput.fill(salary);
    await this.departmentInput.fill(department);
    await this.submitButton.click();
  }



  // Verifies a updated record exists in the table with all expected values
  async verifyRecordInTable(
    firstName: string,
    lastName: string,
    email: string,
    age: string,
    salary: string,
    department: string
  ) {
    const row = this.tableRows.filter({ hasText: email });
    await expect(row).toBeVisible();
    await expect(row).toContainText(firstName);
    await expect(row).toContainText(lastName);
    await expect(row).toContainText(age);
    await expect(row).toContainText(salary);
    await expect(row).toContainText(department);
  }

    //Edit an existing record
  async editRecord(
    currentName: string,
    firstName: string,
    lastName: string,
    email: string,
    age: string,
    salary: string,
    department: string
  ) {
    const row = this.tableRows.filter({ hasText: currentName });
    await row.locator('span[title="Edit"]').click();
    await this.fillAndSubmitForm(firstName, lastName, email, age, salary, department);
  }

}
