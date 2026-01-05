import { BasePage } from './BasePage';
import logger from '../utils/Logger';

export class CheckoutPage extends BasePage {
    private readonly selectors = {
        emailInput: '#checkout_email',
        firstNameInput: '#checkout_shipping_address_first_name',
        lastNameInput: '#checkout_shipping_address_last_name',
        addressInput: '#checkout_shipping_address_address1',
        cityInput: '#checkout_shipping_address_city',
        postalCodeInput: '#checkout_shipping_address_zip',
        continueButton: '#continue_button',
        orderSummary: '.order-summary',
        checkoutHeading: '.main-header',
    };

    /**
     * Fill contact information
     */
    public async fillContactInfo(email: string): Promise<void> {
        logger.info(`📧 Filling contact email: ${email}`);
        await this.type(this.selectors.emailInput, email);
        logger.info('✅ Contact info filled');
    }

    /**
     * Fill shipping address
     */
    public async fillShippingAddress(address: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        postalCode: string;
    }): Promise<void> {
        logger.info('📮 Filling shipping address');

        await this.type(this.selectors.firstNameInput, address.firstName);
        await this.type(this.selectors.lastNameInput, address.lastName);
        await this.type(this.selectors.addressInput, address.address);
        await this.type(this.selectors.cityInput, address.city);
        await this.type(this.selectors.postalCodeInput, address.postalCode);

        logger.info('✅ Shipping address filled');
    }

    /**
     * Click continue button
     */
    public async clickContinue(): Promise<void> {
        logger.info('▶️ Clicking continue button');
        await this.click(this.selectors.continueButton);
        await this.sleep(3000);
        logger.info('✅ Continued to next step');
    }

    /**
     * Get order summary text
     */
    public async getOrderSummary(): Promise<string> {
        logger.info('📋 Getting order summary');
        const summary = await this.getText(this.selectors.orderSummary);
        logger.info('✅ Order summary retrieved');
        return summary;
    }

    /**
     * Check if checkout page is loaded
     */
    public async isLoaded(): Promise<boolean> {
        try {
            await this.waitForElement(this.selectors.emailInput, 5000);
            return await this.isVisible(this.selectors.emailInput);
        } catch (error) {
            logger.debug(`Element not visible: ${this.selectors.emailInput}`, error);
            return false;
        }
    }
}
