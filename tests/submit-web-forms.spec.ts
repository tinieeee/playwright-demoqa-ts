import { test, expect } from '@playwright/test'
import { CommonActions } from '../page-object/commonActions'
import { WebTablesPage } from '../page-object/WebTablePage'
// Instead of hardcoding existing and updated values directly inside the test spec,
// we externalized the test data into a separate file to keep test logic clean,
// reusable, and easy to maintain.
import { defaultEmployees, updatedEmployees } from '../test-data/webTablesData';

test.describe('Web Tables: Edit Record and Verify changes are saved', () => {
  let common: CommonActions;
  let webTables: WebTablesPage;

  test.beforeEach(async ({ page }) => {
    common = new CommonActions(page);
    webTables = new WebTablesPage(page);

    // Navigating to Web Tables page and verify the expected URL
    await page.goto('https://demoqa.com/webtables');
    await common.verifyUrl('https://demoqa.com/webtables');
  });


  // Test step verifying the default state of the Web Tables page on load
  test('Verify Web Tables page on load default records, action icons, and pagination controls', async () => {
    await webTables.verifyInitialPageState(defaultEmployees);
  });

  // Test step updating all 3 existing records and verifying changes are reflected in the table after saving
  test('Modify existing records and verify changes are saved', async () => {
    // we are using the webTableData.ts data 
    for (const emp of updatedEmployees) {
      await webTables.editRecord(
        emp.currentName,
        emp.firstName,
        emp.lastName,
        emp.email,
        emp.age,
        emp.salary,
        emp.department
      );

      await webTables.verifyRecordInTable(
        emp.firstName,
        emp.lastName,
        emp.email,
        emp.age,
        emp.salary,
        emp.department
      );
    }
  });
});