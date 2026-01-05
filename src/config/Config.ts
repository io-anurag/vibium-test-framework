import * as dotenv from 'dotenv';
import * as path from 'node:path';
import * as fs from 'node:fs';

export interface TestConfig {
    baseUrl: string;
    environment: string;
    elementTimeout: number;
    pageLoadTimeout: number;
    defaultWait: number;
    browser: string;
    headless: boolean;
    testEmail?: string;
    testPassword?: string;
    logLevel: string;
}

class Config {
    private static instance: Config;
    private config: TestConfig;

    private constructor() {
        this.config = this.loadConfig();
    }

    public static getInstance(): Config {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }

    private loadConfig(): TestConfig {
        // Determine which environment to load
        const testEnv = process.env.TEST_ENV || 'qa';
        const envFile = `.env.${testEnv}`;
        const envPath = path.resolve(process.cwd(), envFile);

        // Check if environment file exists
        if (fs.existsSync(envPath)) {
            dotenv.config({ path: envPath });
        } else {
            console.warn(`Environment file ${envFile} not found, using default .env.qa`);
            dotenv.config({ path: path.resolve(process.cwd(), '.env.qa') });
        }

        // Load and validate configuration
        const config: TestConfig = {
            baseUrl: process.env.BASE_URL || 'https://sauce-demo.myshopify.com',
            environment: process.env.ENVIRONMENT || testEnv,
            elementTimeout: Number.parseInt(process.env.ELEMENT_TIMEOUT || '10000'),
            pageLoadTimeout: Number.parseInt(process.env.PAGE_LOAD_TIMEOUT || '30000'),
            defaultWait: Number.parseInt(process.env.DEFAULT_WAIT || '5000'),
            browser: process.env.BROWSER || 'chrome',
            headless: process.env.HEADLESS === 'true',
            testEmail: process.env.TEST_EMAIL,
            testPassword: process.env.TEST_PASSWORD,
            logLevel: process.env.LOG_LEVEL || 'info',
        };

        console.log(`🌍 Loaded configuration for environment: ${config.environment}`);
        console.log(`🔗 Base URL: ${config.baseUrl}`);
        console.log(`🌐 Browser: ${config.browser} (headless: ${config.headless})`);

        return config;
    }

    public get(): TestConfig {
        return this.config;
    }

    public reload(): void {
        this.config = this.loadConfig();
    }
}

export default Config.getInstance();
