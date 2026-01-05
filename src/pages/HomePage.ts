import { BasePage } from './BasePage';
import config from '../config/Config';
import logger from '../utils/Logger';

export class HomePage extends BasePage {
    private readonly selectors = {
        cartIcon: 'a[href="/cart"]',
        cartCount: '.cart-count',
        searchField: '#search-field',
        searchSubmit: '#search-submit',
        catalogLink: 'a[href="/collections/all"]',
        loginLink: '#customer_login_link',
        signupLink: 'a[href="/account/register"]',
        logo: '.site-header__logo',
    };

    /**
     * Navigate to the homepage
     */
    public async navigate(): Promise<void> {
        const baseUrl = config.get().baseUrl;
        logger.info(`📍 Navigating to homepage: ${baseUrl}`);
        await this.navigateTo(baseUrl);
    }

    /**
     * Search for a product
     */
    public async searchProduct(searchTerm: string): Promise<void> {
        logger.info(`🔍 Searching for: ${searchTerm}`);
        await this.type(this.selectors.searchField, searchTerm);
        await this.click(this.selectors.searchSubmit);
        await this.sleep(2000);
        logger.info('✅ Search submitted');
    }

    /**
     * Get cart item count
     */
    public async getCartCount(): Promise<number> {
        try {
            const countText = await this.getText(this.selectors.cartCount);
            const count = Number.parseInt(countText) || 0;
            logger.info(`🛒 Cart count: ${count}`);
            return count;
        } catch (error) {
            logger.debug('Cart count not found, assuming 0', error);
            return 0;
        }
    }

    /**
     * Navigate to cart
     */
    public async goToCart(): Promise<void> {
        logger.info('🛒 Navigating to cart');
        await this.click(this.selectors.cartIcon);
        await this.sleep(2000);
    }

    /**
     * Navigate to catalog
     */
    public async goToCatalog(): Promise<void> {
        logger.info('📚 Navigating to catalog');
        await this.click(this.selectors.catalogLink);
        await this.sleep(2000);
    }

    /**
     * Navigate to login page
     */
    public async goToLogin(): Promise<void> {
        logger.info('🔐 Navigating to login');
        await this.click(this.selectors.loginLink);
        await this.sleep(2000);
    }

    /**
     * Navigate to signup page
     */
    public async goToSignup(): Promise<void> {
        logger.info('📝 Navigating to signup');
        await this.click(this.selectors.signupLink);
        await this.sleep(2000);
    }

    /**
     * Check if homepage is loaded
     */
    public async isLoaded(): Promise<boolean> {
        try {
            await this.waitForElement(this.selectors.logo, 5000);
            return await this.isVisible(this.selectors.logo);
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.logo}`, error);
            return false;
        }
    }
}
