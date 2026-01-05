import { BasePage } from './BasePage';
import logger from '../utils/Logger';

export class CatalogPage extends BasePage {
    private readonly selectors = {
        productGrid: '.product-grid',
        productItems: '.product-item',
        productTitle: '.product-item__title',
        productLink: '.product-item__link',
        pageHeading: '.page-heading',
    };

    /**
     * Get all products on the page
     */
    public async getAllProducts(): Promise<any[]> {
        logger.info('📦 Getting all products from catalog');
        await this.waitForElement(this.selectors.productGrid, 5000);
        const products = await this.findElements(this.selectors.productItems);
        logger.info(`✅ Found ${products.length} products`);
        return products;
    }

    /**
     * Click on a product by index
     */
    public async clickProduct(index: number): Promise<void> {
        logger.info(`🖱️ Clicking on product at index: ${index}`);
        const products = await this.findElements(this.selectors.productLink);

        if (index >= products.length) {
            throw new Error(`Product index ${index} out of bounds. Only ${products.length} products found.`);
        }

        await products[index].click();
        await this.sleep(2000);
        logger.info('✅ Product clicked');
    }

    /**
     * Click on a product by name
     */
    public async clickProductByName(productName: string): Promise<void> {
        logger.info(`🖱️ Searching for product: ${productName}`);
        const products = await this.findElements(this.selectors.productItems);

        for (const product of products) {
            try {
                const titleElement = await product.find(this.selectors.productTitle);
                const title = await titleElement.text();

                if (title.toLowerCase().includes(productName.toLowerCase())) {
                    logger.info(`✅ Found product: ${title}`);
                    const linkElement = await product.find(this.selectors.productLink);
                    await linkElement.click();
                    await this.sleep(2000);
                    return;
                }
            } catch (error) {
                logger.debug(`Element not visible: ${this.selectors.productTitle}`, error);
                continue;
            }
        }
        throw new Error(`Product not found: ${productName}`);
    }

    /**
     * Get product names
     */
    public async getProductNames(): Promise<string[]> {
        logger.info('📝 Getting product names');
        const titles = await this.findElements(this.selectors.productTitle);
        const names: string[] = [];

        for (const title of titles) {
            const text = await title.text();
            names.push(text);
        }

        logger.info(`✅ Retrieved ${names.length} product names`);
        return names;
    }

    /**
     * Check if catalog page is loaded
     */
    public async isLoaded(): Promise<boolean> {
        try {
            await this.waitForElement(this.selectors.productGrid, 5000);
            return await this.isVisible(this.selectors.productGrid);
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.productGrid}`, error);
            return false;
        }
    }
}
