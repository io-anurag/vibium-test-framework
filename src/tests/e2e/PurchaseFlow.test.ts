import browserManager from '../../browser/BrowserManager';
import { HomePage } from '../../pages/HomePage';
import { CatalogPage } from '../../pages/CatalogPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import logger from '../../utils/Logger';
import config from '../../config/Config';

describe('E2E Purchase Flow Tests', () => {
    let browser: any;
    let homePage: HomePage;
    let catalogPage: CatalogPage;
    let productPage: ProductDetailsPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    beforeAll(() => {
        logger.info('='.repeat(80));
        logger.info('🚀 Starting E2E Purchase Flow Test Suite');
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
        productPage = new ProductDetailsPage(browser);
        cartPage = new CartPage(browser);
        checkoutPage = new CheckoutPage(browser);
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
        logger.info('🏁 E2E Purchase Flow Test Suite Completed');
        logger.info('='.repeat(80));
    });

    test('Complete purchase flow - navigate, search, add to cart, checkout', async () => {
        logger.info('🎯 Starting complete purchase flow test');

        await homePage.navigate();
        expect(await homePage.isLoaded()).toBe(true);
        logger.info('✅ Homepage loaded successfully');

        await homePage.searchProduct('jacket');
        await new Promise(resolve => setTimeout(resolve, 2000));
        logger.info('✅ Search completed');

        await catalogPage.clickProduct(0);
        expect(await productPage.isLoaded()).toBe(true);
        logger.info('✅ Product details page loaded');

        const productTitle = await productPage.getProductTitle();
        const productPrice = await productPage.getProductPrice();
        logger.info(`Product: ${productTitle} - ${productPrice}`);
        expect(productTitle).toBeTruthy();
        expect(productPrice).toBeTruthy();

        await productPage.addToCart();
        logger.info('✅ Product added to cart');

        await homePage.goToCart();
        expect(await cartPage.isLoaded()).toBe(true);
        logger.info('✅ Cart page loaded');

        const cartItems = await cartPage.getCartItems();
        expect(cartItems.length).toBeGreaterThan(0);
        logger.info(`✅ Cart contains ${cartItems.length} item(s)`);
        await cartPage.proceedToCheckout();
        expect(await checkoutPage.isLoaded()).toBe(true);
        logger.info('✅ Checkout page loaded');

        logger.info('🎉 Complete purchase flow test passed!');
    });

    test('Add multiple products to cart', async () => {
        logger.info('🎯 Starting multiple products test');

        await homePage.navigate();
        await homePage.goToCatalog();
        expect(await catalogPage.isLoaded()).toBe(true);
        await catalogPage.clickProduct(0);
        await productPage.addToCart();
        logger.info('✅ First product added');

        await homePage.goToCatalog();

        await catalogPage.clickProduct(1);
        await productPage.addToCart();
        logger.info('✅ Second product added');

        await homePage.goToCart();
        const cartItems = await cartPage.getCartItems();
        expect(cartItems.length).toBe(2);
        logger.info(`✅ Cart contains ${cartItems.length} items as expected`);

        logger.info('🎉 Multiple products test passed!');
    });

    test('Verify product details are displayed correctly', async () => {
        logger.info('🎯 Starting product details verification test');

        await homePage.navigate();
        await homePage.goToCatalog();
        await catalogPage.clickProduct(0);
        expect(await productPage.isLoaded()).toBe(true);
        const title = await productPage.getProductTitle();
        const price = await productPage.getProductPrice();

        expect(title).toBeTruthy();
        expect(price).toBeTruthy();
        expect(price).toMatch(/[$£€]/);

        logger.info(`Product details verified: ${title} - ${price}`);
        logger.info('🎉 Product details verification test passed!');
    });
});
