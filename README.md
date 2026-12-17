# Sauce Demo UI tests

Playwright + TypeScript tests for the main flows of [Sauce Demo](https://www.saucedemo.com/): login, cart and checkout.

Documents:

- [Test plan](docs/Saucedemo%20test%20plan.pdf), including the list of automated and manual tests
- [Bug report](docs/Saucedemo%20bug%20report.pdf)

## Run

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install chromium
npm test
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs all tests |
| `npm run test:smoke` | Runs only the critical path (`@smoke`) |
| `npm run test:headed` | Runs with a visible browser |
| `npm run test:ui` | Opens Playwright UI mode |
| `npm run report` | Opens the last HTML report |

A failed test keeps a screenshot and a trace in the HTML report.

## Structure

| Folder | Contents |
| --- | --- |
| `tests/` | Test scenarios |
| `pages/` | Page Objects: locators, user actions and checks |
| `fixtures/` | Ready-to-use states: `app` (login page open), `shop` (standard_user logged in) |
| `data/` | Users, products, customer data, expected totals, datasets for parameterised tests |
| `docs/` | Test plan and bug report |
| `decorators/` | `@Step`, which shows page actions as named steps in the report |

## Design decisions

- **Locators and assertions live in the Page Objects**, in methods that start with `verify`. A test reads like a scenario, and a changed element is fixed in one place.
- **Expected totals are calculated in the tests** (in cents, with 8% tax), not read from the page.
- **Known bugs are separate tests** marked with `test.fail()`. The run stays green, and Playwright reports when a bug is fixed.
- **No fixed waits.** The tests rely on Playwright's auto-waiting assertions.
- **Deep links are not checked by HTTP status.** The site returns 404 for them and then loads the page in the browser.
- **The password is in the code** because it is public and shown on the login page. In a real project it would be a CI secret.

## Known bugs covered

| ID | Bug |
| --- | --- |
| BUG-01 | An order can be placed with an empty cart |
| BUG-02 | Item total is shown as `$57.980000000000004` |
| BUG-03 | The cart survives logout and is shown to the next user |
| BUG-04 | `problem_user` cannot enter a last name, so cannot check out |
