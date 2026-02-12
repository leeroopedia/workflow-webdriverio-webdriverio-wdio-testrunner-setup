import { $ } from '@wdio/globals'
import Page from './page.js'

/**
 * Page object for the WebdriverIO "Getting Started" documentation page.
 *
 * Provides element selectors for the documentation layout so tests
 * can verify documentation page structure and content.
 */
class DocsPage extends Page {
    /** The main article heading */
    get heading() {
        return $('article h1')
    }

    /** The sidebar navigation container */
    get sidebar() {
        return $('aside.theme-doc-sidebar-container')
    }

    /** The breadcrumb navigation */
    get breadcrumbs() {
        return $('nav.theme-doc-breadcrumbs')
    }

    /**
     * Navigate to the Getting Started documentation page.
     */
    open(): Promise<string> {
        return super.open('/docs/gettingstarted')
    }
}

export default new DocsPage()
