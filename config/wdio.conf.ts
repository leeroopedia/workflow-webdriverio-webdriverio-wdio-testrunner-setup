import url from 'node:url'
import path from 'node:path'

const __dirname = url.fileURLToPath(new URL('.', import.meta.url))

export const config: WebdriverIO.Config = {
    // ===================
    // Test Specifications
    // ===================
    // Define which test specs should run. The pattern is relative to the
    // directory of the configuration file being run.
    specs: [
        path.resolve(__dirname, '../test/specs/**/*.ts')
    ],

    // Patterns to exclude
    exclude: [],

    // ============
    // Capabilities
    // ============
    // Define which browsers to test against. WebdriverIO can run multiple
    // capabilities at the same time. Each capability launches a separate
    // worker process.
    maxInstances: 5,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: ['--headless', '--disable-gpu', '--no-sandbox']
        }
    }],

    // ===================
    // Test Configurations
    // ===================
    // Level of logging verbosity: trace | debug | info | warn | error | silent
    logLevel: 'info',

    // Set a base URL for the `browser.url()` command. If your `url` parameter
    // starts with `/`, the base url gets prepended.
    baseUrl: 'https://webdriver.io',

    // Default timeout for all waitFor* commands.
    waitforTimeout: 10000,

    // Default timeout in milliseconds for request if browser driver or grid
    // doesn't send response.
    connectionRetryTimeout: 120000,

    // Default request retries count.
    connectionRetryCount: 3,

    // If you only want to run your tests until a specific amount of tests have
    // failed, use bail (default is 0 - don't bail, run all tests).
    bail: 0,

    // Framework you want to run your specs with.
    framework: 'mocha',

    // The number of times to retry the entire specfile when it fails as a whole.
    specFileRetries: 0,

    // Test reporter for stdout.
    reporters: ['spec'],

    // Options to be passed to Mocha.
    // See the full list at: http://mochajs.org/
    mochaOpts: {
        ui: 'bdd',
        timeout: 30000
    },

    // =====
    // Hooks
    // =====
    // WebdriverIO provides lifecycle hooks to intercept the test process.

    /**
     * Gets executed once before all workers get launched.
     */
    onPrepare: function (_config, _capabilities) {
        console.log('Starting test execution...')
    },

    /**
     * Gets executed before test execution begins. At this point you can
     * access all global variables like `browser`.
     */
    before: function (_capabilities, _specs, _browser) {
        // Add custom commands or configure the browser here
    },

    /**
     * Function to be executed before a test (in Mocha/Jasmine only).
     */
    beforeTest: function (_test, _context) {
        // Runs before each test
    },

    /**
     * Function to be executed after a test (in Mocha/Jasmine only).
     */
    afterTest: function (_test, _context, { error, _result, _duration, passed, _retries }) {
        if (!passed) {
            console.error(`Test failed: ${error?.message}`)
        }
    },

    /**
     * Gets executed after all workers got shut down and the process is
     * about to exit.
     */
    onComplete: function (_exitCode, _config, _capabilities, _results) {
        console.log('Test execution completed.')
    }
}
