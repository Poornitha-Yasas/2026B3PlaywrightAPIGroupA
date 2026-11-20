# 2026B3 Playwright API and UI Automation

This TypeScript project keeps the existing API automation and adds a Playwright UI suite based on the working `2026B3SeleniumUIGroupA` project. The UI suite covers sign-in and the 29 My Profile scenarios. Playwright Test manages browser and page lifecycles; credentials are read from `.env`.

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
  ui/MyProfile.spec.ts     My Profile UI scenarios
  *-api-test.spec.ts       Existing API tests
```

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env` and fill in the test account credentials. Keep `.env` local and do not commit it.
3. Install the Playwright browsers with `npx playwright install chromium firefox`.
4. To automate Microsoft Edge, install Edge on the machine running the tests. Playwright uses the installed Edge browser through its `msedge` channel.

The UI settings default to the test site, `/signin`, and `/profile`. Override them with `APP_BASE_URL`, `LOGIN_PATH`, and `PROFILE_PATH` when needed. UI credentials can use `PROFILE_EMAIL` and `PROFILE_PASSWORD`; `EMAIL` and `PASSWORD` remain the fallback names used by the existing API tests.

## Run

```bash
npm test                 # UI and API tests
npm run test:ui          # UI tests in Chromium, Edge, and Firefox
npm run test:chromium    # UI tests in Chromium only
npm run test:edge        # UI tests in Microsoft Edge only
npm run test:firefox     # UI tests in Firefox only
npm run test:auth        # Sign-in test
npm run test:profile     # TC_001 through TC_029
npm run test:headed      # UI tests in a visible browser
npm run test:debug       # Playwright Inspector
npm run test:api         # Existing API tests
npm run typecheck        # TypeScript check
npm run report           # Open the HTML report
```

Run one profile case with `npx playwright test tests/ui/MyProfile.spec.ts --grep "TC_001" --headed`.

Every completed test prints a PASS, FAIL, timeout, or SKIP reason in the terminal. The same per-test entries are written to `test-results/test-results.log` on each run; detailed failures are taken from Playwright's error and email addresses/password text are redacted.

## Test data and repeatability

UI profile data is in `src/data/myprofile-test-data.json`; image fixtures are in `src/images`. For TC_010, change `serviceLocationName` to any place and set `serviceLocationCountry` as needed. The test geocodes that name to set the browser location and map pin. The two work-limit tests require two entries in the relevant section. Removal scenarios require an existing entry. Profile tests sign in independently, so use a dedicated test account and reset its data when repeatable results are needed.

The Selenium project’s custom TestNG listener maps to Playwright’s built-in list and HTML reporters. Selenium browser lifecycle setup maps to `playwright.config.ts` and `src/core/UiTest.ts`.
