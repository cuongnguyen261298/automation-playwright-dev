# 🎭 Playwright Automation Framework

A comprehensive end-to-end testing framework built with [Playwright](https://playwright.dev/) and TypeScript. This project covers **GUI automation**, **API testing**, **visual regression testing**, **performance testing (K6)**, and **AI-powered testing** (ZeroStep & Ollama).

---

## 📑 Table of Contents

- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Reporters](#reporters)
- [Environment Configuration](#environment-configuration)
- [CI/CD](#cicd)
  - [GitHub Actions](#github-actions)
  - [Jenkins](#jenkins)
- [AI Integrations](#ai-integrations)
- [Performance Testing (K6)](#performance-testing-k6)
- [License](#license)

---

## Prerequisites

| Tool       | Version   | Notes                          |
|------------|-----------|--------------------------------|
| Node.js    | >= 20.x   | LTS recommended                |
| npm        | >= 10.x   | Bundled with Node.js           |
| Git        | >= 2.x    |                                |

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/cuongnguyen261298/automation-playwright-dev.git
cd automation-playwright-dev
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

```bash
npx playwright install --with-deps
```

### 4. Set up environment variables

The project uses `dotenv` to manage environment-specific variables. Environment files are stored in `src/env/`:

```
src/env/.env.production   # default environment
src/env/.env.develop       # development (create as needed)
src/env/.env.staging       # staging (create as needed)
```

To use a specific environment, set the `NODE_ENV` variable before running tests:

```bash
NODE_ENV=develop npx playwright test
```

If `NODE_ENV` is not set, the framework defaults to **production**.

### 5. Verify installation

```bash
npx playwright test --list
```

This should list all discovered test specs without executing them.

---

## Project Structure

```
playwright-demo/
├── .github/workflows/          # GitHub Actions CI workflow
│   └── playwright.yml
├── .husky/                     # Git hooks (pre-commit linting/formatting)
├── src/
│   ├── .auth/                  # Stored authentication states (git-ignored)
│   ├── constants/              # Shared constants
│   ├── core/                   # Framework core (base test, global setup, shared data)
│   │   ├── baseTest.ts
│   │   ├── env.ts              # loads src/env/.env.<NODE_ENV> once
│   │   ├── globalSetup.ts
│   │   └── sharedUserData.ts
│   ├── env/                    # Environment variable files (.env.*)
│   ├── fragments/              # Reusable page fragments / components
│   ├── interfaces/             # TypeScript interfaces
│   ├── pages/                  # Page Object Model (POM) classes
│   │   ├── BasePage/
│   │   ├── Saucedemo/
│   │   ├── GUI-Automation/
│   │   ├── Jsonplaceholder/
│   │   └── ...
│   ├── testData/               # Test data files
│   ├── tests/                  # Test specs organized by feature
│   │   ├── ApiTest/
│   │   ├── GUI_Automation/
│   │   ├── Saucedemo/
│   │   ├── VisualTestingExample/
│   │   ├── K6-Performance/
│   │   ├── Algorithm/
│   │   └── ...
│   └── utils/                  # Utility helpers
├── playwright.config.ts        # Default Playwright config (local)
├── ci.playwright.config.ts     # Same config with CI mode forced on
├── tsconfig.json               # TypeScript (strict) for `npm run typecheck`
├── Jenkinsfile                 # Jenkins pipeline definition
├── package.json
└── README.md
```

---

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run all tests in headed mode (visible browser)

Tests run **headless by default** (faster). To watch the browser:

```bash
npm run test:headed      # same as: npx playwright test --headed
```

### Handy npm scripts

| Script                  | What it does                                                        |
|-------------------------|---------------------------------------------------------------------|
| `npm test`              | All projects (api + chromium + firefox + webkit)                    |
| `npm run test:chromium` | Chromium + API/unit specs                                           |
| `npm run test:fast`     | Chromium + API, skipping tests tagged `@slow` (e.g. the 10K table)  |
| `npm run test:api`      | Only API/unit specs, without the Saucedemo login setup              |
| `npm run test:ci`       | Run with the CI config                                              |
| `npm run report`        | Open the last HTML report                                           |
| `npm run clean`         | Delete `allure-results`, `test-results`, `playwright-report`        |
| `npm run typecheck`     | TypeScript type check (`tsc --noEmit`)                              |

### Run a specific test file

```bash
npx playwright test src/tests/Saucedemo/login.test.ts
```

### Run a specific test file with debug mode

```bash
npx playwright test src/tests/Saucedemo/login.test.ts --debug
```

### Run tests by grep (test title)

```bash
npx playwright test --grep "login"
```

### Run tests on WebKit (Safari engine)

```bash
npm run test:webkit
# or directly with Playwright CLI:
npx playwright test --project=webkit
```

### Run with a specific config (CI config)

```bash
npx playwright test -c ci.playwright.config.ts
```

---

## Reporters

The framework is configured with three reporters:

| Reporter            | Description                                        |
|---------------------|----------------------------------------------------|
| `list` / `line`     | Terminal output (`list` locally, `line` on CI)     |
| `html`              | Built-in Playwright HTML report (`playwright-report/`) |
| `allure-playwright` | Rich HTML report via [Allure](https://allurereport.org/) |

> `allure-results/` is not cleaned between runs. Run `npm run clean` before a run if you want an Allure report of that run only.

### View the built-in Playwright HTML report

```bash
npx playwright show-report
```

### Generate & view Allure report

```bash
# Run tests with Allure reporter
npx playwright test --reporter=allure-playwright

# Generate and open the Allure report (requires Allure CLI)
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report
```

---

## Environment Configuration

| File                       | Purpose                                                     |
|----------------------------|-------------------------------------------------------------|
| `src/core/env.ts`          | Loads `src/env/.env.<NODE_ENV>` once and exposes typed `env` values |
| `playwright.config.ts`     | The single config (`createConfig()`); CI mode turns on when `CI` is set |
| `ci.playwright.config.ts`  | Same config with CI mode forced on (for Jenkins, where `CI` may be unset) |

What CI mode changes:

| Setting   | Local                | CI                 |
|-----------|----------------------|--------------------|
| `retries` | 0                    | 1                  |
| `workers` | half of the CPU cores| 2 (override with `--workers`) |
| `trace`   | `retain-on-failure`  | `on-first-retry`   |
| `video`   | `retain-on-failure`  | `on-first-retry`   |
| `forbidOnly` | false             | true               |

### Projects

| Project    | Runs                                                              |
|------------|-------------------------------------------------------------------|
| `api`      | Specs that need no browser (`Algorithm/`, `ApiTest/`), run **once** |
| `chromium`, `firefox`, `webkit` | All browser specs                             |

### Authentication (globalSetup)

`src/core/globalSetup.ts` logs in every Saucedemo user **in parallel** before the run and saves the sessions to `src/.auth/*.json`. Tests reuse them with `test.use({ storageState: UserCredential.X })`. All accounts are defined once in `src/core/sharedUserData.ts` (`USERS`).
Set `SKIP_AUTH_SETUP=1` to skip it when you only run tests that don't need Saucedemo.

---

## CI/CD

### GitHub Actions

The repository provides three GitHub Actions workflows:

1. **Default Test Suite**: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) — typecheck, then a parallel matrix job per browser (chromium + api, firefox, webkit)
2. **WebKit (Safari) Test Suite**: [`.github/workflows/playwright-webkit.yml`](.github/workflows/playwright-webkit.yml)
3. **Scheduled run (every 5h)**: [`.github/workflows/playwright-scheduled.yml`](.github/workflows/playwright-scheduled.yml)

#### WebKit Workflow Features
- **Triggers**: Push and PR on `develop` (main/master are covered by the default suite's matrix); weekly Saturday schedule; and manual runs via `workflow_dispatch`.
- **Custom Inputs**: Run specific test files (`test_path`), target environment (`production`, `develop`, `staging`), and customize parallel workers (`workers`).
- **Artifacts**: Uploads Playwright HTML report, Allure test results, and failure traces automatically.

#### Default Workflow Triggers

| Trigger    | Details                                          |
|------------|--------------------------------------------------|
| `push`     | Runs on every push to the `main` branch          |
| `pull_request` | PRs targeting `main` / `master`              |
| `schedule` | Runs automatically every **Saturday at 12:00 UTC** |
| `workflow_dispatch` | Manual run                              |

A newer push to the same branch cancels the run still in progress.

#### Pipeline steps

1. **Typecheck** — `npm run typecheck` (fails fast before any browser starts)
2. **Matrix per browser** (in parallel): checkout → Node.js 22 with npm cache → `npm ci` → cached Playwright browsers → install only the browser under test (+ chromium for globalSetup) → `npx playwright test --project=<browser>`
3. **Artifacts** — `playwright-report-<browser>` (30 days) and, on failure, `test-results-<browser>` with traces/videos (7 days)

#### 🔍 Where to trace testing output

You can trace CI test results in **three places** on GitHub:

1. **Live console logs (real-time)**
   - Go to your repository → **Actions** tab
   - Click the relevant workflow run → click the **`test`** job
   - Expand the **"Run Playwright tests"** step to see the full terminal output (pass/fail per test, error messages, stack traces)

2. **Downloadable Playwright HTML report (artifact)**
   - On the same workflow run page, scroll to the bottom → **Artifacts** section
   - Download the **`playwright-report-<browser>`** artifact (`.zip`)
   - Unzip and open `index.html` in your browser for a rich, interactive report with traces, screenshots, and videos

3. **GitHub Actions summary**
   - The workflow run summary page shows overall status (✅ passed / ❌ failed), duration, and any annotations

> **Tip:** The report artifact is retained for **30 days** (configured via `retention-days`). You can adjust this in the workflow file.

---

### Jenkins

The pipeline is defined in [`Jenkinsfile`](Jenkinsfile). It runs inside the official `mcr.microsoft.com/playwright` Docker image (browsers preinstalled — keep its tag in sync with `@playwright/test`) and provides **parameterized builds**:

| Parameter          | Options                              | Default      |
|--------------------|--------------------------------------|--------------|
| `TEST_ENVIRONMENT` | `develop`, `staging`, `production`   | `develop`    |
| `BROWSER`          | `chromium`, `webkit`, `firefox`      | `chromium`   |
| `BRANCH_NAME`      | Any branch name                      | `develop`    |
| `TEST_FILE`        | Test file or folder path             | `src/tests`  |

Uses `ci.playwright.config.ts` with 3 parallel workers. `TEST_ENVIRONMENT` is passed as `NODE_ENV`, so `src/env/.env.<TEST_ENVIRONMENT>` is loaded. Failed tests mark the build **UNSTABLE**, and reports/traces are archived as build artifacts.

---

## AI Integrations

### 1. ZeroStep

AI-powered test step generation using natural language.

- Install dependency: included in `package.json` (`@zerostep/playwright`)
- **Requires** a ZeroStep API key in `zerostep.config.json`
- Example test: `src/tests/playwright-zerostep-test.spec.ts`

### 2. Ollama

Local LLM integration for AI-powered assertions and image analysis.

```bash
# Install Ollama to your local machine
# Download from: https://ollama.com/download

# Verify Ollama is running
curl http://localhost:11434

# Pull the llava model (for image analysis)
ollama run llava
```

- npm dependency: included in `package.json` (`ollama`)
- Example test: `src/tests/playwright-ollama-tests.spec.ts`

---

## Performance Testing (K6)

Run K6 performance scripts:

```bash
k6 run <path-to-script>

# big-grid.ts needs an API key (never commit it):
k6 run -e GRIDLY_API_KEY=xxxx src/tests/K6-Performance/big-grid.ts
```

K6 test scripts are located in `src/tests/K6-Performance/`.

> **Note:** K6 must be installed separately. See [K6 installation guide](https://grafana.com/docs/k6/latest/set-up/install-k6/).

---

## Code Quality

- **TypeScript** — `npm run typecheck` (strict mode, see `tsconfig.json`)
- **Prettier** — `npm run format` / `npm run format:check`
- **Husky** + **lint-staged** config is present (`lint-staged` runs Prettier on staged `.ts` files). To enable the hook: `npm i -D lint-staged && echo "npx lint-staged" > .husky/pre-commit`.

---

## License

| Dependency              | License     |
|-------------------------|-------------|
| allure, typescript      | Apache-2.0  |
| dotenv, zerostep, ollama, husky, prettier | MIT |