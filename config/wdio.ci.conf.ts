import { config as baseConfig } from './wdio.conf.js'

/**
 * CI-specific WebdriverIO configuration.
 *
 * Extends the base configuration with settings optimized for
 * continuous integration environments (GitHub Actions, Jenkins, etc.).
 */
export const config: WebdriverIO.Config = {
    ...baseConfig,

    // Reduce logging noise in CI
    logLevel: 'warn',

    // Run headless Chrome in CI
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                '--headless',
                '--disable-gpu',
                '--no-sandbox',
                '--disable-dev-shm-usage',
                '--window-size=1920,1080'
            ]
        }
    }],

    // Limit parallelism in CI to avoid resource exhaustion
    maxInstances: 2,

    // Bail after first failure to speed up feedback
    bail: 1,

    // Increase timeouts for potentially slower CI environments
    waitforTimeout: 15000,
    connectionRetryTimeout: 180000,

    // Add JUnit reporter for CI integration
    reporters: [
        'spec',
        ['junit', {
            outputDir: './logs/junit-results',
            outputFileFormat: function (options: { cid: string }) {
                return `results-${options.cid}.xml`
            }
        }]
    ]
}
