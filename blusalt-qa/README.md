# Blusalt QA Engineer Assessment
**Submitted by:** Feyipitan Igbowu  
**Email:** thetechsirius@gmail.com  
**Test Site:** https://osc-ultimate-demo.mageplaza.com/

---

## Project Structure

```
blusalt-qa/
├── cypress/
│   ├── e2e/
│   │   ├── features/          # BDD Feature files
│   │   │   ├── registration.feature
│   │   │   ├── login.feature
│   │   │   ├── cart.feature
│   │   │   └── account.feature
│   │   ├── step_definitions/  # Step definition files
│   │   │   ├── registration.steps.js
│   │   │   ├── login.steps.js
│   │   │   ├── cart.steps.js
│   │   │   └── account.steps.js
│   │   └── api/               # API test files
│   │       └── auth.api.cy.js
│   ├── pages/                 # Page Object Models
│   │   ├── RegistrationPage.js
│   │   ├── LoginPage.js
│   │   ├── CartPage.js
│   │   └── AccountPage.js
│   ├── fixtures/
│   │   └── testdata.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── .github/
│   └── workflows/
│       └── cypress.yml        # CI/CD Pipeline
├── cypress.config.js
└── package.json
```

---

## Prerequisites

- Node.js v18 or higher
- npm v9 or higher
- Git

---

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd blusalt-qa

# Install dependencies
npm install
```

---

## Running the Tests

### Run all tests headlessly
```bash
npm test
```

### Open Cypress Test Runner (interactive)
```bash
npm run cy:open
```

### Run tests in headed mode
```bash
npm run cy:run
```

---

## CI/CD Pipeline

This project uses **GitHub Actions** to automatically run tests on every push or pull request to the `main` branch.

The pipeline:
1. Checks out the code
2. Sets up Node.js v20
3. Installs dependencies
4. Runs Cypress tests in Chrome headless
5. Uploads screenshots on failure
6. Uploads videos on every run

---

## Test Coverage

### Task 1 — Functional Testing (Manual)
See attached test case report PDF for full test case documentation covering:
- Registration and Login
- Shopping Cart and Checkout
- My Account

### Task 2 — E2E Test Automation
BDD feature files with Cypress + Cucumber:
- Registration scenarios (success, password mismatch, empty fields)
- Login scenarios (success, invalid credentials, empty fields)
- Cart scenarios (add product, view cart, remove item, checkout)
- Account scenarios (dashboard, order history, address book)

### Task 3 — API Test Automation
Cypress API tests for:
- Registration API (success, duplicate email, missing fields)
- Login API (success, invalid credentials, empty credentials)

---

## Notes & Observations

### Blockers
- The test site occasionally has slow load times — `defaultCommandTimeout` has been set to 10000ms to account for this
- Registration tests use unique timestamped emails to avoid duplicate account conflicts on repeated runs

### Observations
- The site does not have a dedicated REST API documentation page — API endpoints were inferred from Magento 2 standard REST API structure
- Some UI selectors may need updating if the demo site's HTML structure changes

### Assumptions
- A valid registered account exists for login and account tests with email: `feyipitan.test@gmail.com` and password: `Test@1234` — **create this account manually on the site before running account tests**
- The site's REST API follows standard Magento 2 conventions

---

## Framework Design

### Page Object Model (POM)
Each page has a dedicated class in `cypress/pages/` that encapsulates all selectors and actions for that page. This keeps test logic clean and makes maintenance easy — if a selector changes, you only update it in one place.

### BDD with Cucumber
Feature files in `cypress/e2e/features/` are written in plain English using Gherkin syntax (Given/When/Then). This makes tests readable by non-technical stakeholders, not just developers.

### CI/CD
GitHub Actions automatically runs the full test suite on every push to main, ensuring regressions are caught before they reach production.
