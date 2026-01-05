import { BasePage } from './BasePage';
import logger from '../utils/Logger';

export interface CartItem {
    name: string;
    price: string;
    quantity: number;
}

export class CartPage extends BasePage {
    private readonly selectors = {
        cartItems: '.cart-item',
        cartItemTitle: '.cart-item__title',
        cartItemPrice: '.cart-item__price',
        cartItemQuantity: '.cart-item__quantity input',
        removeButton: '.cart-item__remove',
        checkoutButton: '#checkout',
        cartTotal: '.cart-total-price',
        emptyCart: '.cart-empty',
        updateCartButton: '[name="update"]',
    };

    /**
     * Get all items in cart
     */
    public async getCartItems(): Promise<CartItem[]> {
        logger.info('📦 Getting cart items');

        try {
            const items = await this.findElements(this.selectors.cartItems);
            const cartItems: CartItem[] = [];

            for (const item of items) {
                const nameElement = await item.find(this.selectors.cartItemTitle);
                const priceElement = await item.find(this.selectors.cartItemPrice);
                const quantityElement = await item.find(this.selectors.cartItemQuantity);

                const name = await nameElement.text();
                const price = await priceElement.text();
                const quantityValue = await quantityElement.getAttribute('value');

                cartItems.push({
                    name: name.trim(),
                    price: price.trim(),
                    quantity: Number.parseInt(quantityValue) || 1,
                });
            }

            logger.info(`✅ Found ${cartItems.length} items in cart`);
            return cartItems;
        } catch (error) {
            logger.warn('No items found in cart', error);
            return [];
        }
    }

    /**
     * Get cart total price
     */
    public async getCartTotal(): Promise<string> {
        logger.info('💰 Getting cart total');
        const total = await this.getText(this.selectors.cartTotal);
        logger.info(`✅ Cart total: ${total}`);
        return total;
    }

    /**
     * Update item quantity by index
     */
    public async updateQuantity(itemIndex: number, quantity: number): Promise<void> {
        logger.info(`🔢 Updating quantity for item ${itemIndex} to ${quantity}`);
        const quantityInputs = await this.findElements(this.selectors.cartItemQuantity);

        if (itemIndex >= quantityInputs.length) {
            throw new Error(`Item index ${itemIndex} out of bounds`);
        }

        await quantityInputs[itemIndex].clear();
        await quantityInputs[itemIndex].type(quantity.toString());

        try {
            await this.click(this.selectors.updateCartButton);
            await this.sleep(2000);
        } catch (error) {
            logger.error('No update button found, quantity might update automatically', error instanceof Error ? error : new Error(String(error)));
        }

        logger.info('✅ Quantity updated');
    }

    /**
     * Remove item from cart by index
     */
    public async removeItem(itemIndex: number): Promise<void> {
        logger.info(`🗑️ Removing item ${itemIndex} from cart`);
        const removeButtons = await this.findElements(this.selectors.removeButton);

        if (itemIndex >= removeButtons.length) {
            throw new Error(`Item index ${itemIndex} out of bounds`);
        }

        await removeButtons[itemIndex].click();
        await this.sleep(2000);
        logger.info('✅ Item removed');
    }

    /**
     * Proceed to checkout
     */
    public async proceedToCheckout(): Promise<void> {
        logger.info('💳 Proceeding to checkout');
        await this.click(this.selectors.checkoutButton);
        await this.sleep(3000);
        logger.info('✅ Navigated to checkout');
    }

    /**
     * Check if cart is empty
     */
    public async isCartEmpty(): Promise<boolean> {
        try {
            return await this.isVisible(this.selectors.emptyCart);
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.emptyCart}`, error);
            return false;
        }
    }

    /**
     * Check if cart page is loaded
     */
    public async isLoaded(): Promise<boolean> {
        try {
            const hasItems = await this.isVisible(this.selectors.cartItems);
            const isEmpty = await this.isCartEmpty();
            return hasItems || isEmpty;
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.cartItems}`, error);
            return false;
        }
    }
}
