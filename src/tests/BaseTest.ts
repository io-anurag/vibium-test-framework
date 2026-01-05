import browserManager from '../browser/BrowserManager';
import logger from '../utils/Logger';
import config from '../config/Config';

export abstract class BaseTest {
    protected browser: any;
    protected testName: string = '';

    /**
     * Setup before all tests
     */
    beforeAll(): void {
        logger.info('='.repeat(80));
        logger.info('🚀 Starting test suite');
        logger.info(`Environment: ${config.get().environment}`);
        logger.info('='.repeat(80));
    }

    /**
     * Setup before each test
     */
    async beforeEach(testName: string): Promise<void> {
        this.testName = testName;
        logger.info('');
        logger.info('-'.repeat(80));
        logger.info(`▶️ Test: ${testName}`);
        logger.info('-'.repeat(80));

        this.browser = await browserManager.launch();
    }

    /**
     * Cleanup after each test
     */
    async afterEach(testPassed: boolean): Promise<void> {
        if (testPassed) {
            logger.info(`✅ Test passed: ${this.testName}`);
        } else {
            logger.error(`❌ Test failed: ${this.testName}`);

            try {
                const screenshotPath = await browserManager.takeScreenshot(
                    `failure-${this.testName.replaceAll(/\s+/g, '-')}`
                );
                logger.info(`📸 Failure screenshot saved: ${screenshotPath}`);
            } catch (error) {
                logger.error('Failed to capture screenshot', error);
            }
        }

        await browserManager.quit();
        logger.info('-'.repeat(80));
    }

    /**
     * Cleanup after all tests
     */
    afterAll(): void {
        logger.info('');
        logger.info('='.repeat(80));
        logger.info('🏁 Test suite completed');
        logger.info('='.repeat(80));
    }
}
