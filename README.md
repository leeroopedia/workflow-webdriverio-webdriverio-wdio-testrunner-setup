# WDIO Testrunner Setup

> Set up and run structured browser-based end-to-end tests using the WebdriverIO testrunner with Mocha.

## Overview

### What is this?

A ready-to-use project template for running end-to-end (E2E) browser tests with [WebdriverIO](https://webdriver.io). It uses the WDIO testrunner to orchestrate test execution, the Mocha framework for test structure (`describe`/`it` blocks), and the Page Object pattern for maintainable element selectors.

### Why use this?

Setting up browser-based E2E testing from scratch involves configuring a test runner, connecting to browser drivers, choosing assertion libraries, and establishing project conventions. This workflow provides a working foundation so you can write your first test immediately instead of spending time on boilerplate.

### When to use this?

Use this when you need to:

- Add browser-based E2E tests to an existing project
- Start a new test automation suite for a web application
- Set up WebdriverIO with Mocha as the test framework

**Example use cases:**
- Verifying critical user flows (login, checkout, form submission) across browsers
- Smoke-testing a deployed web application in CI/CD pipelines
- Regression testing after frontend changes

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+
- Chrome browser installed (or modify `config/wdio.conf.ts` for your browser)

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-webdriverio-webdriverio-wdio-testrunner-setup.git
cd workflow-webdriverio-webdriverio-wdio-testrunner-setup
npm install
```

Or use the setup script which validates your environment first:

```bash
node scripts/setup.mjs
```

### Basic Usage

```bash
# Run all tests
npm test

# Run a specific spec file
npm run test:spec -- test/specs/homepage.spec.ts

# Validate your configuration before running
npm run validate
```

---

## Project Structure

```
workflow-webdriverio-webdriverio-wdio-testrunner-setup/
├── config/
│   ├── wdio.conf.ts          # Base WDIO configuration
│   └── wdio.ci.conf.ts       # CI-optimized configuration (extends base)
├── test/
│   ├── specs/                 # Test specification files
│   │   ├── homepage.spec.ts   # Homepage E2E tests
│   │   └── docs.spec.ts       # Documentation page tests
│   └── pageobjects/           # Page Object classes
│       ├── page.ts            # Base Page class
│       ├── home.page.ts       # Homepage page object
│       └── docs.page.ts       # Docs page object
├── scripts/
│   ├── setup.mjs              # Environment setup and dependency install
│   └── validate-config.mjs    # Configuration validation utility
├── .github/
│   └── workflows/
│       └── test.yml           # GitHub Actions CI pipeline
├── package.json
├── tsconfig.json
└── .gitignore
```

**Why this structure?**

This layout follows WebdriverIO's recommended conventions. Configuration lives in `config/` to support multiple environments (local, CI). Tests are separated into `specs/` (test logic) and `pageobjects/` (element selectors and page actions), which is the standard Page Object pattern for E2E test maintainability. Scripts in `scripts/` provide entry points for setup and validation tasks.

---

## Configuration

The WDIO configuration is in `config/wdio.conf.ts`. A CI-specific override is in `config/wdio.ci.conf.ts`.

### Key Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `specs` | Glob patterns for test files | `test/specs/**/*.ts` |
| `capabilities` | Browser list to test against | `[{ browserName: 'chrome' }]` |
| `framework` | Test framework | `mocha` |
| `baseUrl` | Base URL for `browser.url()` calls | `https://webdriver.io` |
| `maxInstances` | Max parallel browser sessions | `5` |
| `logLevel` | Logging verbosity | `info` |
| `reporters` | Output format(s) | `['spec']` |
| `bail` | Stop after N failures (0 = run all) | `0` |
| `waitforTimeout` | Default `waitFor*` timeout (ms) | `10000` |
| `mochaOpts.timeout` | Mocha test timeout (ms) | `30000` |

---

## Detailed Usage

### Step-by-Step Guide

#### 1. Initialize the Project

Clone this repository and install dependencies:

```bash
npm install
```

This installs `@wdio/cli`, `@wdio/local-runner`, `@wdio/mocha-framework`, and `@wdio/spec-reporter`.

#### 2. Configure the Test Suite

Edit `config/wdio.conf.ts` to match your application:

```typescript
// Point to your application's URL
baseUrl: 'https://your-app.example.com',

// Choose browsers to test
capabilities: [{
    browserName: 'chrome'
}, {
    browserName: 'firefox'
}],
```

#### 3. Write Test Specs

Create test files in `test/specs/` using Mocha's `describe`/`it` syntax:

```typescript
import { browser, expect } from '@wdio/globals'

describe('My App Login', () => {
    it('should log in with valid credentials', async () => {
        await browser.url('/login')
        await $('#username').setValue('testuser')
        await $('#password').setValue('password123')
        await $('button[type="submit"]').click()
        await expect(browser).toHaveUrl(expect.stringContaining('/dashboard'))
    })
})
```

Key globals provided by the testrunner:
- `browser` - the browser session instance
- `$` / `$$` - element selectors (single / multiple)
- `expect` - assertion library with WebdriverIO matchers

#### 4. Run Tests

```bash
# Run all specs
npm test

# Run specific spec
npm run test:spec -- test/specs/homepage.spec.ts

# Run with a specific browser
npm run test:chrome
npm run test:firefox
```

The WDIO testrunner reads the configuration, starts browser drivers, spawns worker processes for each capability, and streams results to configured reporters.

#### 5. Review Results

The spec reporter prints a hierarchical pass/fail summary to the terminal. For CI, the `wdio.ci.conf.ts` config adds JUnit XML output to `logs/junit-results/`.

### Advanced Options

**Run in watch mode:**
```bash
npx wdio run ./config/wdio.conf.ts --watch
```

**Run a named suite:**
```bash
npx wdio run ./config/wdio.conf.ts --suite smoke
```

**Override config from CLI:**
```bash
npx wdio run ./config/wdio.conf.ts --logLevel=debug --bail=1
```

**Environment variables:**

| Variable | Purpose |
|----------|---------|
| `BASE_URL` | Override the base URL at runtime |
| `BROWSER` | Override the browser to test with |
| `MAX_INSTANCES` | Override parallel session limit |

---

## Development

### Adding a New Page Object

1. Create a file in `test/pageobjects/` extending the base `Page` class
2. Define element getters using `$()` selectors
3. Override `open()` with the page-specific path
4. Export a singleton instance

```typescript
import { $ } from '@wdio/globals'
import Page from './page.js'

class LoginPage extends Page {
    get username() { return $('#username') }
    get password() { return $('#password') }
    get submitBtn() { return $('button[type="submit"]') }

    async login(user: string, pass: string) {
        await this.username.setValue(user)
        await this.password.setValue(pass)
        await this.submitBtn.click()
    }

    open() { return super.open('/login') }
}

export default new LoginPage()
```

### Adding a New Test Spec

Create a `.spec.ts` file in `test/specs/`. It will be automatically picked up by the `specs` glob in the configuration.

---

## References

- [WebdriverIO Documentation](https://webdriver.io)
- [WebdriverIO Getting Started](https://webdriver.io/docs/gettingstarted)
- [WebdriverIO Configuration File](https://webdriver.io/docs/configurationfile)
- [WebdriverIO GitHub Repository](https://github.com/webdriverio/webdriverio)
- [Mocha Framework](https://mochajs.org/)
- [expect-webdriverio Matchers](https://webdriver.io/docs/api/expect-webdriverio)

---

## License

MIT
