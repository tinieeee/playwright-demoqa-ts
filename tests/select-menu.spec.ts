import {test} from '@playwright/test'
import { SelectMenuPage } from '../page-object/SelectMenuPage'
import { CommonActions } from '../page-object/commonActions'
import { selectMenuTestData } from '../test-data/selectMenuData'

test.describe('Widgets: Select Menu Dropdowns', () => {
  let common: CommonActions;
  let selectMenuPage: SelectMenuPage;

  test.beforeEach(async ({ page }) => {
    common = new CommonActions(page);
    selectMenuPage = new SelectMenuPage(page);


    // Navigate to the Select Menu page and verify URL
    await page.goto('https://demoqa.com/select-menu');
    await common.verifyUrl('https://demoqa.com/select-menu');
  });

  // Test step verifying the heading and all five dropdown controls render on load
  test('Verify Select Menu page on load headings and dropdown controls', async () => {
    await selectMenuPage.verifyInitialPageState();
  });

  // Test step selecting and verifying a value from each of the five dropdown types
  test('Select a value from each type of dropdown', async () => {
    await selectMenuPage.selectGroupedValue(selectMenuTestData.groupedOption);
    await selectMenuPage.selectTitleValue(selectMenuTestData.selectOneOption);
    await selectMenuPage.selectOldStyleColor(
      selectMenuTestData.oldStyleColorLabel,
      selectMenuTestData.oldStyleColorValue
    );
    await selectMenuPage.selectMultiColors(selectMenuTestData.multiSelectColors);
    await selectMenuPage.selectStandardMultiCars(selectMenuTestData.standardMultiCars);
  });
});