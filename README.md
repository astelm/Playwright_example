# TS_Playwright_Appraisal

A TypeScript-based end-to-end testing framework for Trello using Playwright.

## Project Structure

-   `package.json` – Project dependencies and scripts
-   `playwright.config.ts` – Playwright configuration (testDir, browsers, baseURL, etc.)
-   `auth/auth.json` – Credentials for authentication (do not share this file)
-   `fixtures/` – Custom Playwright test fixtures
-   `pages/` – Page Object Model classes for Trello pages
-   `tests/` – Test suites for login, boards, and cards
-   `playwright-report/` – HTML test reports (auto-generated)
-   `test-results/` – Test result artifacts (auto-generated)

## Setup

1. **Install dependencies:**
    ```zsh
    npm install
    ```
2. **Configure credentials:**
    - Edit `auth/auth.json` with your Trello email and password.

## Running Tests

-   **All tests:**
    ```zsh
    npx playwright test
    ```
-   **Specific test file:**
    ```zsh
    npx playwright test tests/logIn.spec.ts
    ```
-   **View HTML report:**
    ```zsh
    npx playwright show-report
    ```

## Project Highlights

-   Uses Playwright's test runner and fixtures for browser, context, and page management
-   Page Object Model for maintainable test code
-   Tests for login, board, and card management
-   Automatic cleanup of test data after each run

## Customization

-   Update `playwright.config.ts` for baseURL, timeouts, browsers, and more
-   Add new tests in the `tests/` directory
-   Extend page objects in `pages/` for new Trello features

## Security

-   **Never commit real credentials to public repositories.**
-   Use environment variables or `.env` for sensitive data in production.
