# QA Assessment - Playwright Setup

This repository uses Playwright Test for end-to-end UI automation.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browser binaries:

```bash
npx playwright install
```

3. If you need environment variables, create a `.env` file in the project root.
   Example:

```env
STANDARD_USER=standard_user
PROBLEM_USER=problem_user
PERFORMANCE_GLITCH_USER=performance_glitch_user
LOCKED_OUT_USER=locked_out_user
PASSWORD=secret_sauce
```

> Your project already includes `dotenv` and `@types/node`, so `.env` support is available.

## Playwright configuration

The main config is `playwright.config.ts`.

Key settings:

- `testDir: './tests'` — test files are loaded from the `tests` folder.
- `fullyParallel: true` — tests can run in parallel.
- `workers: 1` — serial execution in this config.
- `reporter: 'html'` — HTML report generation.
- `use.baseURL: 'https://www.saucedemo.com/'` — base URL for navigations.
- `projects` — currently configured for `chromium` using Desktop Chrome.

## Running tests

Run all tests:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/login.spec.ts
```

Run a subset of tests by title:

```bash
npx playwright test --grep "Login Tests"
```

Generate the HTML report after a run:

```bash
npx playwright show-report
```

## Recommended files and folders

- `package.json` — npm package and dev dependency definitions.
- `playwright.config.ts` — Playwright Test configuration.
- `tests/` — test files.
- `pages/` — page object models.
- `config/` — shared test configuration and credential helpers.

## Notes

- If you add a `scripts` section in `package.json`, you can simplify the commands, for example:

```json
"scripts": {
  "test": "playwright test",
  "report": "playwright show-report"
}
```

- Make sure `.env` is excluded from version control if it contains real secrets.

```gitignore
.env
```

## Useful resources

- Playwright docs: https://playwright.dev/docs/intro
- Playwright config: https://playwright.dev/docs/test-configuration
- Playwright test API: https://playwright.dev/docs/test-api
