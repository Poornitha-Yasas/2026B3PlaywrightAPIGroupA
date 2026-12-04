# 2026B3 Playwright API and UI Automation

This TypeScript project keeps the existing API automation and adds a Playwright UI suite based on the working `2026B3SeleniumUIGroupA` project. The UI suite covers sign-in and the 15 My Profile scenarios. Playwright Test manages browser and page lifecycles; credentials are read from `.env`.

## Project layout

```text
src/
  client/                  API client
  config/                  API configuration
  core/                    Shared Playwright fixtures
  custom-fixtures/         API fixtures
  data/                    API and UI JSON test data
  functions/               User-level UI actions
  images/                  UI upload fixtures
  models/                  TypeScript test-data models
  pages/                   UI page objects
  services/                API services
  util/                    Relative XPath locator helpers
  utils/                   Config and JSON utilities
tests/
  ui/authentication/       Sign-in UI tests
  ui/myprofile/            My Profile UI scenarios
  *-api-test.spec.ts       Existing API tests
```

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env` and fill in the test account credentials. Keep `.env` local and do not commit it.
3. Install the Playwright browser with `npx playwright install chromium`.

The UI settings default to the test site, `/signin`, and `/profile`. Override them with `APP_BASE_URL`, `LOGIN_PATH`, and `PROFILE_PATH` when needed. UI credentials can use `PROFILE_EMAIL` and `PROFILE_PASSWORD`; `EMAIL` and `PASSWORD` remain fallback names.

## Run

```bash
npm test                 # Full UI and API suite
npm run test:ui          # UI tests in Chromium
npm run test:chromium    # UI tests in Chromium only
npm run test:auth        # Sign-in test
npm run test:profile     # TC_001 through TC_015
npm run test:headed      # UI tests in a visible browser
npm run test:debug       # Playwright Inspector
npm run test:api         # API tests with HTTP status annotations
npm run typecheck        # TypeScript check
npm run report           # Open the HTML report
npm run report:api       # Open the API HTML report
npm run allure:clean     # Clear previous Allure result files before a fresh run
npm run report:allure    # Open the UI Allure report
npm run report:allure:api # Open the API Allure report
```

Run one profile case with `npx playwright test tests/ui/myprofile/MyProfile.spec.ts --grep "TC_001" --headed`.

Every completed test prints a PASS, FAIL, timeout, or SKIP reason in the terminal. The same per-test entries are written to `test-results/test-results.log` on each run; detailed failures are taken from Playwright's error and email addresses/password text are redacted.

State-changing `/api/` responses (`POST`, `PUT`, `PATCH`, `DELETE`) from testcase actions are recorded with their actual method, path, and status code. Shared login and initial profile-load responses, plus read-only GETs from reloads, are excluded from profile test results. Responses appear as annotations in the Playwright HTML report and in `test-results/test-results.log` (for example, `PATCH /api/me -> HTTP 200`); `none observed during testcase actions` means the testcase did not trigger a state-changing API response.

Allure reporting is enabled for both UI and API tests. UI results are written to `allure-results`; API results are written to `allure-api-results`. Run the tests with the existing commands, then use the matching `report:allure` command above to view an interactive Allure report. Run `npm run allure:clean` before a fresh run to remove previous Allure results.

## Test data and repeatability

UI profile data is in `src/data/myprofile-test-data.json`; image fixtures are in `src/images`. For TC_010, change `serviceLocationName` to any place and set `serviceLocationCountry` as needed. The test geocodes that name to set the browser location and map pin. The two work-limit tests require two entries in the relevant section. Removal scenarios require an existing entry. Profile tests sign in independently, so use a dedicated test account and reset its data when repeatable results are needed.

The Selenium project’s custom TestNG listener maps to Playwright’s built-in list and HTML reporters. Selenium browser lifecycle setup maps to `playwright.config.ts` and `src/core/UiTest.ts`.

## Jenkins

The root `Jenkinsfile` runs the full suite by default, with optional UI-only or API-only runs. It installs npm dependencies and Chromium, type-checks the project, publishes JUnit results, builds the Allure report, and archives Playwright reports and test artifacts. CI runs browsers headlessly; local runs remain headed by default.

The pipeline downloads and checksum-verifies Node.js 22.18.0, so no Jenkins NodeJS tool installation is required. Install the Pipeline, GitHub, JUnit, Timestamper, and Allure plugins, and configure the Allure Commandline tool as `allure`. The Linux agent needs `curl`, `tar`, `sha256sum`, and Playwright's Chromium system dependencies installed.

Add these Jenkins credentials:

| Credential ID | Type | Values used |
|---|---|---|
| `playwright-test-account` | Username with password | Test account email and password |
| `playwright-app-base-url` | Secret text | UI application base URL |
| `playwright-api-base-url` | Secret text | API base URL, including `/api/` |

Create a Pipeline job using “Pipeline script from SCM” and `Jenkinsfile`. Configure the GitHub webhook to trigger push builds; the pipeline also schedules a nightly run. `TEST_SCOPE` selects `all` (default), `ui`, or `api`; `RETRY_COUNT` defaults to 2.
