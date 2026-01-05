import { browser } from 'vibium';
import * as fs from 'node:fs';
import * as path from 'node:path';
import config from '../config/Config';
import logger from '../utils/Logger';

export class BrowserManager {
    private static instance: BrowserManager;
    private browserInstance: any = null;
    private screenshotCounter: number = 0;

    private constructor() {
        const screenshotsDir = path.resolve(process.cwd(), 'screenshots');
        if (!fs.existsSync(screenshotsDir)) {
            fs.mkdirSync(screenshotsDir, { recursive: true });
        }
    }

    public static getInstance(): BrowserManager {
        if (!BrowserManager.instance) {
            BrowserManager.instance = new BrowserManager();
        }
        return BrowserManager.instance;
    }

    /**
     * Launch a new browser instance
     */
    public async launch(): Promise<any> {
        try {
            const cfg = config.get();
            logger.info(`🚀 Launching ${cfg.browser} browser (headless: ${cfg.headless})`);
            this.browserInstance = await browser.launch({
                headless: cfg.headless,
            });

            logger.info('✅ Browser launched successfully');
            return this.browserInstance;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            logger.error('❌ Failed to launch browser', error);
            throw new Error(`Browser launch failed: ${errorMessage}`);
        }
    }

    /**
     * Get the current browser instance
     */
    public getBrowser(): any {
        if (!this.browserInstance) {
            throw new Error('Browser not launched. Call launch() first.');
        }
        return this.browserInstance;
    }

    /**
     * Navigate to a URL
     */
    public async navigateTo(url: string): Promise<void> {
        try {
            logger.info(`🔗 Navigating to: ${url}`);
            await this.browserInstance.go(url);
            logger.info('✅ Navigation successful');
        } catch (error) {
            logger.error(`❌ Failed to navigate to ${url}`, error);
            throw error;
        }
    }

    /**
     * Take a screenshot
     */
    public async takeScreenshot(name?: string): Promise<string> {
        try {
            const timestamp = new Date().toISOString().replaceAll(':', '-').replace(/\..+/, '');
            const screenshotName = name || `screenshot-${this.screenshotCounter++}`;
            const filename = `${screenshotName}-${timestamp}.png`;
            const filepath = path.resolve(process.cwd(), 'screenshots', filename);

            logger.info(`📸 Taking screenshot: ${filename}`);
            const png = await this.browserInstance.screenshot();
            fs.writeFileSync(filepath, png);

            logger.info(`✅ Screenshot saved: ${filepath}`);
            return filepath;
        } catch (error) {
            logger.error('❌ Failed to take screenshot', error);
            throw error;
        }
    }

    /**
     * Quit the browser
     */
    public async quit(): Promise<void> {
        if (this.browserInstance) {
            try {
                logger.info('🛑 Closing browser');
                await this.browserInstance.quit();
                this.browserInstance = null;
                logger.info('✅ Browser closed successfully');
            } catch (error) {
                logger.error('❌ Error closing browser', error);
                this.browserInstance = null;
            }
        }
    }

    /**
     * Restart the browser
     */
    public async restart(): Promise<any> {
        await this.quit();
        return await this.launch();
    }
}

export default BrowserManager.getInstance();
