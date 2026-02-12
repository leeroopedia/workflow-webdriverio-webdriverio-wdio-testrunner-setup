import { browser } from '@wdio/globals'

/**
 * Base Page class that all page objects inherit from.
 *
 * Provides a common `open()` method for navigation. Subclasses override
 * this method with their page-specific path.
 */
export default class Page {
    /**
     * Navigate to a sub-path relative to the baseUrl.
     * @param path - The URL path to navigate to.
     * @returns The current URL after navigation.
     */
    open(path: string): Promise<string> {
        return browser.url(path)
    }
}
