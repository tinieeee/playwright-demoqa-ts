import { Locator, Page, expect } from '@playwright/test';
import { StudentProfile } from '../test-data/studentData';
import { CommonActions } from './commonActions';

export class PracticeFormPage {
  private commonAction: CommonActions
  // Text & Date Input Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly mobileInput: Locator;
  readonly dobInput: Locator;
  readonly subjectsInput: Locator;
  readonly uploadPictureInput: Locator;
  readonly addressInput: Locator;

  // Radio & Checkbox Label Locators
  readonly maleRadioLabel: Locator;
  readonly femaleRadioLabel: Locator;
  readonly otherRadioLabel: Locator;
  readonly sportsCheckboxLabel: Locator;
  readonly readingCheckboxLabel: Locator;
  readonly musicCheckboxLabel: Locator;

  // Dropdown & Submit Locators
  readonly stateContainer: Locator;
  readonly cityContainer: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly submitButton: Locator;

  // Confirmation Modal Locators
  readonly modalTitle: Locator;
  readonly modalTable: Locator;


  constructor(private page: Page) {
    this.commonAction = new CommonActions(page)
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.mobileInput = page.locator('#userNumber');
    this.dobInput = page.locator('#dateOfBirthInput');
    this.subjectsInput = page.locator('#subjectsInput');
    this.uploadPictureInput = page.locator('#uploadPicture');
    this.addressInput = page.locator('#currentAddress');

    // Visible labels for custom styled radio buttons and checkboxes
    this.maleRadioLabel = page.locator('label[for="gender-radio-1"]');
    this.femaleRadioLabel = page.locator('label[for="gender-radio-2"]');
    this.otherRadioLabel = page.locator('label[for="gender-radio-3"]');
    this.sportsCheckboxLabel = page.locator('label[for="hobbies-checkbox-1"]');
    this.readingCheckboxLabel = page.locator('label[for="hobbies-checkbox-2"]');
    this.musicCheckboxLabel = page.locator('label[for="hobbies-checkbox-3"]');

    // Select containers (for visibility checks) and combobox inputs (for typing)
    this.stateContainer = page.locator('#state');
    this.cityContainer = page.locator('#city');
    this.stateInput = page.locator('#react-select-3-input');
    this.cityInput = page.locator('#react-select-4-input');
    this.submitButton = page.locator('#submit');

    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
    this.modalTable = page.locator('.table-responsive');
  }

  // Verifies every form field/control is displayed on page load
  async verifyInitialPageState() {
    await expect(this.commonAction.title).toHaveText('Student Registration Form');

    // Text & Date fields
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.mobileInput).toBeVisible();
    await expect(this.dobInput).toBeVisible();
    await expect(this.subjectsInput).toBeVisible();
    await expect(this.uploadPictureInput).toBeVisible();
    await expect(this.addressInput).toBeVisible();

    // Gender radio options
    await expect(this.maleRadioLabel).toBeVisible();
    await expect(this.femaleRadioLabel).toBeVisible();
    await expect(this.otherRadioLabel).toBeVisible();

    // Hobbies checkbox options
    await expect(this.sportsCheckboxLabel).toBeVisible();
    await expect(this.readingCheckboxLabel).toBeVisible();
    await expect(this.musicCheckboxLabel).toBeVisible();

    // State/City dropdowns and Submit button
    await expect(this.stateContainer).toBeVisible();
    await expect(this.cityContainer).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  // Fills out all student registration fields and submits the form
  async fillAndSubmitForm(student: StudentProfile, picturePath: string) {
    await this.firstNameInput.fill(student.firstName);
    await this.lastNameInput.fill(student.lastName);
    await this.emailInput.fill(student.email);

    // Click the visible label since the raw radio input is hidden by custom Bootstrap styling
    await this.page.locator('label', { hasText: new RegExp(`^${student.gender}$`) }).click();

    await this.mobileInput.fill(student.mobile);

    // Select all existing text before typing to avoid breaking React's datepicker state
    await this.dobInput.click();
    await this.dobInput.press('ControlOrMeta+a');
    await this.dobInput.fill(student.dob);
    // Use Escape instead of Enter to close the calendar popup without submitting the form early
    await this.dobInput.press('Escape');

    // Type each subject into the React autocomplete input and press Enter to confirm
    for (const subject of student.subjects) {
      await this.subjectsInput.click();
      await this.subjectsInput.pressSequentially(subject, { delay: 50 });
      await this.page.getByRole('option', { name: subject, exact: true }).click();
    }

    // Select each hobby checkbox via its visible label
    for (const hobby of student.hobbies) {
      await this.page.locator('label', { hasText: hobby }).click();
    }

    // Upload the sample image directly from the test-data folder
    await this.uploadPictureInput.setInputFiles(picturePath);

    await this.addressInput.fill(student.address);

    // Type State and City into their React-Select combobox inputs and press Enter
    await this.stateContainer.scrollIntoViewIfNeeded();
    await this.stateContainer.click();
    await this.stateContainer.getByText(student.state, { exact: true }).click();

    await this.cityContainer.click();
    await this.cityContainer.getByText(student.city, { exact: true }).click();

    await this.submitButton.click();
  }

  // Verifies the confirmation modal appears and displays all submitted student details
  async verifySubmission(student: StudentProfile, expectedFileName: string) {
    await expect(this.modalTitle).toBeVisible();
    await expect(this.modalTitle).toHaveText('Thanks for submitting the form');

    await expect(this.modalTable).toContainText(`${student.firstName} ${student.lastName}`);
    await expect(this.modalTable).toContainText(student.email);
    await expect(this.modalTable).toContainText(student.gender);
    await expect(this.modalTable).toContainText(student.mobile);
    await expect(this.modalTable).toContainText(student.subjects.join(', '));
    await expect(this.modalTable).toContainText(student.hobbies.join(', '));
    await expect(this.modalTable).toContainText(expectedFileName);
    await expect(this.modalTable).toContainText(student.address);
    await expect(this.modalTable).toContainText(`${student.state} ${student.city}`);
  }

}
