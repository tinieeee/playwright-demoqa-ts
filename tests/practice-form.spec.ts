import { test, expect } from '@playwright/test';
import { CommonActions } from '../page-object/commonActions';
import { PracticeFormPage } from '../page-object/PracticeFormPage';
// Instead of hardcoding student inputs inside the spec, we externalized multiple
// student data sets into a separate file for clean, maintainable data driven testing.
import { studentDataSets } from '../test-data/studentData';

test.describe('Forms: Student Registration Form with Multiple Data Sets', () => {
  let common: CommonActions;
  let formPage: PracticeFormPage;
  const picturePath = 'test-data/student-avatar.png';
  const pictureName = 'student-avatar.png';

  test.beforeEach(async ({ page }) => {
    common = new CommonActions(page);
    formPage = new PracticeFormPage(page);
    

    // Navigate to the Practice Form page and verify URL
    await page.goto('https://demoqa.com/automation-practice-form');
    await common.verifyUrl('https://demoqa.com/automation-practice-form');
  });

  // Test step verifying the default state of all form fields, options, and buttons on load
  test('Verify Practice Form page on load headings, fields, and controls', async () => {
    await formPage.verifyInitialPageState();
  });

  // Dynamically generates one isolated test per student profile from externalized test data
  for (const student of studentDataSets) {
    test(`Fill and submit student form for ${student.firstName} ${student.lastName}`, async () => {
      await formPage.fillAndSubmitForm(student, picturePath);
      await formPage.verifySubmission(student, pictureName);
    });
  }

});