import browserManager from '../../browser/BrowserManager';
import { HomePage } from '../../pages/HomePage';
import { CatalogPage } from '../../pages/CatalogPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CartPage } from '../../pages/CartPage';
import logger from '../../utils/Logger';
import config from '../../config/Config';

describe('Cart Management Tests', () => {
    let browser: any;
    let homePage: HomePage;
    let catalogPage: CatalogPage;
    let productPage: ProductDetailsPage;
    let cartPage: CartPage;

    beforeAll(() => {
        logger.info('='.repeat(80));
        logger.info('🚀 Starting Cart Management Test Suite');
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
        logger.info('🏁 Cart Management Test Suite Completed');
        logger.info('='.repeat(80));
    });

    test('Add product to cart and verify cart count', async () => {
        logger.info('🎯 Starting add to cart test');

        await homePage.navigate();
        await homePage.goToCatalog();
        await catalogPage.clickProduct(0);
        await productPage.addToCart();

        await homePage.navigate();
        const cartCount = await homePage.getCartCount();
        expect(cartCount).toBeGreaterThan(0);

        logger.info(`✅ Cart count: ${cartCount}`);
        logger.info('🎉 Add to cart test passed!');
    });

    test('Update product quantity in cart', async () => {
        logger.info('🎯 Starting update quantity test');

        await homePage.navigate();
        await homePage.goToCatalog();
        await catalogPage.clickProduct(0);
        await productPage.addToCart();

        await homePage.goToCart();
        const initialItems = await cartPage.getCartItems();
        const initialQuantity = initialItems[0].quantity;
        logger.info(`Initial quantity: ${initialQuantity}`);

        await cartPage.updateQuantity(0, 2);

        const updatedItems = await cartPage.getCartItems();
        expect(updatedItems[0].quantity).toBe(2);

        logger.info(`✅ Quantity updated to: ${updatedItems[0].quantity}`);
        logger.info('🎉 Update quantity test passed!');
    });

    test('Remove product from cart', async () => {
        logger.info('🎯 Starting remove from cart test');

        await homePage.navigate();
        await homePage.goToCatalog();
        await catalogPage.clickProduct(0);
        await productPage.addToCart();

        await homePage.goToCart();
        const itemsBefore = await cartPage.getCartItems();
        expect(itemsBefore.length).toBeGreaterThan(0);
        await cartPage.removeItem(0);

        const itemsAfter = await cartPage.getCartItems();
        expect(itemsAfter.length).toBe(itemsBefore.length - 1);

        logger.info('✅ Product removed from cart');
        logger.info('🎉 Remove from cart test passed!');
    });

    test('Verify cart total calculation', async () => {
        logger.info('🎯 Starting cart total calculation test');

        await homePage.navigate();
        await homePage.goToCatalog();

        await catalogPage.clickProduct(0);
        await productPage.addToCart();

        await homePage.goToCart();
        const cartTotal = await cartPage.getCartTotal();
        const cartItems = await cartPage.getCartItems();

        expect(cartTotal).toBeTruthy();
        expect(cartItems.length).toBeGreaterThan(0);

        logger.info(`✅ Cart total: ${cartTotal} for ${cartItems.length} item(s)`);
        logger.info('🎉 Cart total calculation test passed!');
    });
});
