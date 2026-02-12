import { browser, expect } from '@wdio/globals'
import DocsPage from '../pageobjects/docs.page.js'

/**
 * Test suite for the WebdriverIO documentation page.
 *
 * Demonstrates testing page structure and navigation elements
 * using the Page Object pattern with the WDIO testrunner.
 */
describe('WebdriverIO Documentation Page', () => {
    before(async () => {
        await DocsPage.open()
    })

    it('should have the correct page title', async () => {
        await expect(browser).toHaveTitle(
            expect.stringContaining('Getting Started')
        )
    })

    it('should display the main heading', async () => {
        await expect(DocsPage.heading).toBeDisplayed()
    })

    it('should display the sidebar navigation', async () => {
        await expect(DocsPage.sidebar).toBeExisting()
    })

    it('should have breadcrumb navigation', async () => {
        await expect(DocsPage.breadcrumbs).toBeExisting()
    })
})
