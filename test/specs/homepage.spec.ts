import { browser, expect } from '@wdio/globals'
import HomePage from '../pageobjects/home.page.js'

/**
 * Test suite for the WebdriverIO homepage.
 *
 * Demonstrates basic E2E testing patterns with the WDIO testrunner:
 * - Navigation using page objects
 * - Title and element assertions with expect-webdriverio matchers
 * - Element visibility checks
 */
describe('WebdriverIO Homepage', () => {
    it('should have the correct page title', async () => {
        await HomePage.open()
        await expect(browser).toHaveTitle(
            expect.stringContaining('WebdriverIO')
        )
    })

    it('should display the hero heading', async () => {
        await HomePage.open()
        await expect(HomePage.heading).toBeDisplayed()
    })

    it('should have a Get Started link', async () => {
        await HomePage.open()
        await expect(HomePage.getStartedLink).toBeDisplayed()
        await expect(HomePage.getStartedLink).toHaveText(
            expect.stringContaining('Get Started')
        )
    })

    it('should navigate to docs when clicking Get Started', async () => {
        await HomePage.open()
        await HomePage.getStartedLink.click()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/docs/')
        )
    })
})
