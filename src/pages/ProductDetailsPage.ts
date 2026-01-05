import { BasePage } from './BasePage';
import logger from '../utils/Logger';

export class ProductDetailsPage extends BasePage {
    private readonly selectors = {
        productTitle: '.product-title',
        productPrice: '.product-price',
        addToCartButton: '#add',
        quantityInput: '#quantity',
        sizeSelect: 'select[name="Size"]',
        colorSelect: 'select[name="Color"]',
        addedConfirmation: '.added-to-cart',
    };

    /**
     * Get product title
     */
    public async getProductTitle(): Promise<string> {
        logger.info('📝 Getting product title');
        const title = await this.getText(this.selectors.productTitle);
        logger.info(`✅ Product title: ${title}`);
        return title;
    }

    /**
     * Get product price
     */
    public async getProductPrice(): Promise<string> {
        logger.info('💰 Getting product price');
        const price = await this.getText(this.selectors.productPrice);
        logger.info(`✅ Product price: ${price}`);
        return price;
    }

    /**
     * Select size option
     */
    public async selectSize(size: string): Promise<void> {
        try {
            logger.info(`👕 Selecting size: ${size}`);
            const sizeSelect = await this.findElement(this.selectors.sizeSelect);
            await sizeSelect.select(size);
            logger.info('✅ Size selected');
        } catch (error) {
            logger.warn('Size selector not found, product might not have size options', error);
        }
    }

    /**
     * Select color option
     */
    public async selectColor(color: string): Promise<void> {
        try {
            logger.info(`🎨 Selecting color: ${color}`);
            const colorSelect = await this.findElement(this.selectors.colorSelect);
            await colorSelect.select(color);
            logger.info('✅ Color selected');
        } catch (error) {
            logger.warn('Color selector not found, product might not have color options', error);
        }
    }

    /**
     * Set quantity
     */
    public async setQuantity(quantity: number): Promise<void> {
        logger.info(`🔢 Setting quantity to: ${quantity}`);
        await this.type(this.selectors.quantityInput, quantity.toString());
        logger.info('✅ Quantity set');
    }

    /**
     * Add product to cart
     */
    public async addToCart(): Promise<void> {
        logger.info('🛒 Adding product to cart');
        await this.click(this.selectors.addToCartButton);
        await this.sleep(2000);
        logger.info('✅ Product added to cart');
    }

    /**
     * Complete product selection and add to cart
     */
    public async selectAndAddToCart(options?: {
        size?: string;
        color?: string;
        quantity?: number;
    }): Promise<void> {
        if (options?.size) {
            await this.selectSize(options.size);
        }

        if (options?.color) {
            await this.selectColor(options.color);
        }

        if (options?.quantity) {
            await this.setQuantity(options.quantity);
        }

        await this.addToCart();
    }

    /**
     * Check if product details page is loaded
     */
    public async isLoaded(): Promise<boolean> {
        try {
            await this.waitForElement(this.selectors.productTitle, 5000);
            return await this.isVisible(this.selectors.productTitle);
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.productTitle}`, error);
            return false;
        }
    }
}
