import logger from '../utils/Logger';
import config from '../config/Config';

export abstract class BasePage {
    protected browser: any;

    constructor(browser: any) {
        this.browser = browser;
    }

    /**
     * Navigate to a specific URL
     */
    public async navigateTo(url: string): Promise<void> {
        logger.info(`Navigating to: ${url}`);
        await this.browser.go(url);
    }

    /**
     * Find an element by CSS selector
     */
    protected async findElement(selector: string): Promise<any> {
        try {
            logger.debug(`Finding element: ${selector}`);
            const element = await this.browser.find(selector);
            return element;
        } catch (error) {
            logger.error(`Failed to find element: ${selector}`, error);
            throw new Error(`Element not found: ${selector}`);
        }
    }

    /**
     * Find multiple elements by CSS selector
     */
    protected async findElements(selector: string): Promise<any[]> {
        try {
            logger.debug(`Finding elements: ${selector}`);
            const elements = await this.browser.findAll(selector);
            return elements;
        } catch (error) {
            logger.error(`Failed to find elements: ${selector}`, error);
            throw new Error(`Elements not found: ${selector}`);
        }
    }

    /**
     * Click on an element
     */
    protected async click(selector: string): Promise<void> {
        try {
            logger.debug(`Clicking element: ${selector}`);
            const element = await this.findElement(selector);
            await element.click();
            logger.debug(`✅ Clicked: ${selector}`);
        } catch (error) {
            logger.error(`Failed to click element: ${selector}`, error);
            throw error;
        }
    }

    /**
     * Type text into an element
     */
    protected async type(selector: string, text: string, clearFirst: boolean = true): Promise<void> {
        try {
            logger.debug(`Typing into element: ${selector}`);
            const element = await this.findElement(selector);

            if (clearFirst) {
                await element.clear();
            }

            await element.type(text);
            logger.debug(`✅ Typed text into: ${selector}`);
        } catch (error) {
            logger.error(`Failed to type into element: ${selector}`, error);
            throw error;
        }
    }

    /**
     * Get text content from an element
     */
    protected async getText(selector: string): Promise<string> {
        try {
            logger.debug(`Getting text from: ${selector}`);
            const element = await this.findElement(selector);
            const text = await element.text();
            logger.debug(`✅ Got text: ${text}`);
            return text;
        } catch (error) {
            logger.error(`Failed to get text from element: ${selector}`, error);
            throw error;
        }
    }

    /**
     * Check if element is visible
     */
    protected async isVisible(selector: string): Promise<boolean> {
        try {
            const element = await this.findElement(selector);
            const visible = await element.isDisplayed();
            return visible;
        } catch (error) {
            logger.debug(`Element not visible: ${selector}`, error);
            return false;
        }
    }

    /**
     * Wait for element to be visible
     */
    protected async waitForElement(selector: string, timeout?: number): Promise<void> {
        const waitTimeout = timeout || config.get().elementTimeout;
        const startTime = Date.now();

        logger.debug(`Waiting for element: ${selector} (timeout: ${waitTimeout}ms)`);

        while (Date.now() - startTime < waitTimeout) {
            try {
                const element = await this.findElement(selector);
                if (await element.isDisplayed()) {
                    logger.debug(`✅ Element visible: ${selector}`);
                    return;
                }
            } catch (error) {
                logger.debug(`Element not visible: ${selector}`, error);
            }
            await this.sleep(500);
        }

        throw new Error(`Timeout waiting for element: ${selector}`);
    }

    /**
     * Wait for a specified amount of time
     */
    protected async sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Get current URL
     */
    public async getCurrentUrl(): Promise<string> {
        return await this.browser.evaluate('window.location.href');
    }

    /**
     * Get page title
     */
    public async getPageTitle(): Promise<string> {
        return await this.browser.evaluate('document.title');
    }

    /**
     * Abstract method to verify page is loaded
     * Each page should implement this
     */
    public abstract isLoaded(): Promise<boolean>;
}
