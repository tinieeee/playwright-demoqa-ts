# DemoQA UI Test Automation (Playwright + TypeScript)

End-to-end UI test automation suite for [DemoQA](https://demoqa.com) built with **Playwright** and **TypeScript**, structured using the **Page Object Model (POM)** pattern and externalized test data.

## Automated Test Scenarios

1. **Elements — Web Tables (`tests/web-tables.spec.ts`)**
   - Verifies page headings, baseline employee records, action icons, and pagination controls on load.
   - Edits existing employee records using externalized data sets, submits changes, and validates table updates.
2. **Forms — Practice Form (`tests/practice-form.spec.ts`)**
   - Validates all form fields, radio buttons, checkboxes, and dropdowns on initial page load.
   - Executes data-driven form submissions across multiple student profiles (including date picker, subject autocomplete, file upload, and dependent State/City dropdowns) and verifies confirmation modal values.
3. **Widgets — Select Menu (`tests/select-menu.spec.ts`)**
   - Verifies visibility of all five dropdown components on load.
   - Selects and validates options across Grouped Select, Single Select, Old Style HTML Select, MultiSelect tags, and Standard HTML Multi-Select.

## Project Structure

```text
playwright-demoqa-ts/
├── page-object/
│   ├── commonActions.ts       # Shared navigation and URL/title assertion helpers
│   ├── WebTablesPage.ts       # Locators and actions for Web Tables
│   ├── PracticeFormPage.ts    # Locators and actions for Student Registration Form
│   └── SelectMenuPage.ts      # Locators and actions for Select Menu dropdowns
├── test-data/
│   ├── webTablesData.ts       # Baseline and updated employee test records
│   ├── studentData.ts         # Student registration profiles
│   ├── selectMenuData.ts      # Expected values for all five dropdown types
│   └── sample-avatar.png      # Sample image asset used for file upload tests
├── tests/
│   ├── web-tables.spec.ts
│   ├── practice-form.spec.ts
│   └── select-menu.spec.ts
└── playwright.config.ts
```

## Prerequisites

- **Node.js** (v18 or higher)
- **npm**

## Setup & Installation

```bash
npm install
npx playwright install chromium
```

## Running the Tests

- **Run all tests (headless mode):**
  ```bash
  npx playwright test
  ```

- **Run all tests in headed mode (visible browser):**
  ```bash
  npx playwright test --headed
  ```

- **Run a specific test file:**
  ```bash
  npx playwright test tests/web-tables.spec.ts
  npx playwright test tests/practice-form.spec.ts
  npx playwright test tests/select-menu.spec.ts
  ```

- **Open the HTML test report:**
  ```bash
  npx playwright show-report
  ```
