import browserManager from '../../browser/BrowserManager';
import { HomePage } from '../../pages/HomePage';
import { CatalogPage } from '../../pages/CatalogPage';
import logger from '../../utils/Logger';
import config from '../../config/Config';

describe('Search Functionality Tests', () => {
    let browser: any;
    let homePage: HomePage;
    let catalogPage: CatalogPage;

    beforeAll(() => {
        logger.info('='.repeat(80));
        logger.info('🚀 Starting Search Functionality Test Suite');
        logger.info(`Environment: ${config.get().environment}`);
        logger.info('='.repeat(80));
    });

    beforeEach(async () => {
        const testName = expect.getState().currentTestName || 'Unknown Test';
        logger.info('');
        logger.info('-'.repeat(80));
        logger.info(`▶️  Test: ${testName}`);
        logger.info('-'.repeat(80));

        browser = await browserManager.launch();
        homePage = new HomePage(browser);
        catalogPage = new CatalogPage(browser);
    });

    afterEach(async () => {
        const testState = expect.getState();
        const testPassed = testState.numPassingAsserts > 0;

        if (testPassed) {
            logger.info(`✅ Test passed`);
        } else {
            logger.error(`❌ Test failed`);
            await browserManager.takeScreenshot('failure');
        }

        await browserManager.quit();
        logger.info('-'.repeat(80));
    });

    afterAll(() => {
        logger.info('');
        logger.info('='.repeat(80));
        logger.info('🏁 Search Functionality Test Suite Completed');
        logger.info('='.repeat(80));
    });

    test('Search for product by name returns results', async () => {
        logger.info('🎯 Starting product search test');

        await homePage.navigate();
        await homePage.searchProduct('jacket');

        await new Promise(resolve => setTimeout(resolve, 2000));

        const products = await catalogPage.getAllProducts();
        expect(products.length).toBeGreaterThan(0);

        logger.info(`✅ Found ${products.length} products for search term 'jacket'`);
        logger.info('🎉 Product search test passed!');
    });

    test('Navigate through catalog and view products', async () => {
        logger.info('🎯 Starting catalog navigation test');

        await homePage.navigate();
        await homePage.goToCatalog();

        expect(await catalogPage.isLoaded()).toBe(true);

        const products = await catalogPage.getAllProducts();
        expect(products.length).toBeGreaterThan(0);
        const productNames = await catalogPage.getProductNames();
        expect(productNames.length).toBeGreaterThan(0);

        logger.info(`✅ Catalog contains ${products.length} products`);
        logger.info(`Product names: ${productNames.slice(0, 3).join(', ')}...`);
        logger.info('🎉 Catalog navigation test passed!');
    });

    test('Click on product from catalog opens product details', async () => {
        logger.info('🎯 Starting product click test');

        await homePage.navigate();
        await homePage.goToCatalog();

        await catalogPage.clickProduct(0);

        await new Promise(resolve => setTimeout(resolve, 2000));

        const currentUrl = await homePage.getCurrentUrl();
        expect(currentUrl).toContain('/products/');

        logger.info(`✅ Product page URL: ${currentUrl}`);
        logger.info('🎉 Product click test passed!');
    });
});
