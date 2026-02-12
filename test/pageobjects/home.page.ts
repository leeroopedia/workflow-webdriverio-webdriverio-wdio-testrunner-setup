import { $ } from '@wdio/globals'
import Page from './page.js'

/**
 * Page object for the WebdriverIO homepage.
 *
 * Encapsulates element selectors and page-specific actions so that
 * test specs remain clean and focused on assertions.
 */
class HomePage extends Page {
    /** The main hero heading element */
    get heading() {
        return $('h1.hero__title')
    }

    /** The "Get Started" call-to-action link */
    get getStartedLink() {
        return $('a.getStarted')
    }

    /** The tagline subtitle text */
    get subtitle() {
        return $('p.hero__subtitle')
    }

    /** The search button in the navigation bar */
    get searchButton() {
        return $('button.DocSearch')
    }

    /**
     * Navigate to the WebdriverIO homepage.
     */
    open(): Promise<string> {
        return super.open('/')
    }
}

export default new HomePage()
