---
name: scaffolding-playwright-framework
description: Scaffolds a complete Playwright automation framework using Page Object Model (POM), custom reporters, and TypeScript best practices. Use when the user wants to start a new automation project or create a framework from scratch.
---

# Scaffolding Playwright Framework

## When to use this skill
- When the user says "Create a Playwright framework for [Domain]".
- When starting a new end-to-end (E2E) testing project.
- When the user needs a production-ready POM structure with custom reporting.

## Workflow
1.  **Requirement Gathering**: Ask the user for the **Domain URL** and the **Core Business Flow** they want to automate if not already provided.
2.  **Project Initialization**:
    - [ ] Initialize `npm` and install Playwright dependencies.
    - [ ] Create folder structure: `pages/`, `tests/`, `utils/`, `reporters/`, `data/`.
3.  **Core Configuration**:
    - [ ] Generate `playwright.config.ts` with multi-browser support and custom reporter linking.
    - [ ] Create a `BasePage` in `pages/base.page.ts` for common utilities.
4.  **POM Implementation**:
    - [ ] Map the Domain's landing/login page to a Page Object.
    - [ ] Implement robust locators using `getBy*` patterns.
5.  **Custom Reporting**:
    - [ ] Implement a custom reporter in `reporters/custom-reporter.ts`.
6.  **Finalization**: Run test installation and provide a "Get Started" guide.

## Instructions

### 1. Folder Structure (Standard)
```text
/
├── tests/               # Test scripts
├── pages/               # Page Object Models
├── reporters/           # Custom reporter logic
├── utils/               # Common helper functions
├── data/                # Test data (JSON/Env)
├── playwright.config.ts # Playwright settings
└── package.json         # Dependencies
```

### 2. Base Configuration Pattern
Always use TypeScript. Use `baseURL` in the config to avoid hardcoding URLs in tests.

### 3. Custom Reporter Template
```typescript
import { FullConfig, FullResult, Reporter, Suite, TestCase, TestError, TestStep } from '@playwright/test/reporter';

class MyCustomReporter implements Reporter {
  onBegin(config: FullConfig, suite: Suite) {
    console.log(`Starting the run with ${suite.allTests().length} tests`);
  }
  onTestEnd(test: TestCase, result: FullResult) {
    console.log(`Finished test ${test.title}: ${result.status}`);
  }
}
export default MyCustomReporter;
```

### 4. Page Object Best Practices
- **Visibility**: Keep locators `private` or `readonly`.
- **Naming**: Use `[PageName]Page` (e.g., `LoginPage`).
- **Actions**: Methods should return `this` for chaining or a new Page Object if a navigation occurs.

## Validation Loop
Before handing off:
1.  Verify the `package.json` contains `@playwright/test`.
2.  Check that the `playwright.config.ts` references the custom reporter path correctly.

## Resources
- [See Framework Guidelines](resources/guidelines.md)
