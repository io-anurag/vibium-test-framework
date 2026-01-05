# Vibium E2E Test Framework

A TypeScript-based end-to-end testing framework using [Vibium](https://github.com/VibiumDev/vibium) for browser automation. This framework supports multi-environment test execution and includes comprehensive test scenarios for e-commerce applications.

## 🎯 Features

- ✅ **Multi-Environment Support** - Run tests against different environments (qa, staging, prod) with a single command
- ✅ **Vibium Integration** - Modern browser automation using WebDriver BiDi
- ✅ **TypeScript** - Fully typed with excellent IDE support
- ✅ **Page Object Model** - Maintainable and reusable page abstractions
- ✅ **Parallel Execution** - Run tests concurrently to save time
- ✅ **Rich Reporting** - HTML reports with screenshots
- ✅ **Smart Logging** - Environment-specific log levels with file output
- ✅ **Screenshot on Failure** - Automatic screenshot capture for failed tests

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Windows/Mac/Linux

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd d:\Vibium
npm install
```

This will automatically:

- Install Vibium and all dependencies
- Download Chrome for Testing
- Set up the testing framework

### 2. Run Tests

**Run all tests in QA environment:**

```bash
npm run test:qa
```

**Run all tests in Staging:**

```bash
npm run test:staging
```

**Run all tests in Production:**

```bash
npm run test:prod
```

**Run tests in parallel (faster):**

```bash
npm run test:qa:parallel
```

**Run specific test suite:**

```bash
npm test -- src/tests/e2e/PurchaseFlow.test.ts
```

**Run with custom environment:**

```bash
cross-env TEST_ENV=qa npm test
```

## 📁 Project Structure

```
d:\Vibium\
├── src/
│   ├── browser/
│   │   └── BrowserManager.ts      # Browser lifecycle management
│   ├── config/
│   │   └── Config.ts              # Environment configuration
│   ├── pages/                     # Page Object Model
│   │   ├── BasePage.ts           # Base page class
│   │   ├── HomePage.ts
│   │   ├── CatalogPage.ts
│   │   ├── ProductDetailsPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── tests/
│   │   ├── BaseTest.ts           # Base test class
│   │   ├── e2e/
│   │   │   └── PurchaseFlow.test.ts
│   │   ├── cart/
│   │   │   └── CartManagement.test.ts
│   │   └── search/
│   │       └── SearchFunctionality.test.ts
│   └── utils/
│       └── Logger.ts              # Logging utility
├── .env.qa                        # QA environment config
├── .env.staging                   # Staging environment config
├── .env.prod                      # Production environment config
├── package.json
├── tsconfig.json
└── jest.config.js
```

## ⚙️ Configuration

### Environment Files

The framework uses environment-specific `.env` files:

- `.env.qa` - QA environment (default)
- `.env.staging` - Staging environment
- `.env.prod` - Production environment

Each file contains:

```env
BASE_URL=https://sauce-demo.myshopify.com
ENVIRONMENT=qa
ELEMENT_TIMEOUT=10000
PAGE_LOAD_TIMEOUT=30000
DEFAULT_WAIT=5000
BROWSER=chrome
HEADLESS=false
LOG_LEVEL=debug
```

### Switching Environments

Use the `TEST_ENV` environment variable:

```bash
# QA (default)
npm run test:qa

# Staging
npm run test:staging

# Production
npm run test:prod
```

Or set it manually:

```bash
cross-env TEST_ENV=staging npm test
```

## 🧪 Test Suites

### E2E Purchase Flow (`src/tests/e2e/PurchaseFlow.test.ts`)

- Complete purchase journey (search → product → cart → checkout)
- Multiple products addition
- Product details verification

### Cart Management (`src/tests/cart/CartManagement.test.ts`)

- Add to cart
- Update quantity
- Remove items
- Cart total calculation

### Search Functionality (`src/tests/search/SearchFunctionality.test.ts`)

- Product search
- Catalog navigation
- Product selection

## 📝 Writing New Tests

### 1. Create a new test file

```typescript
import { BaseTest } from '../BaseTest';
import { HomePage } from '../../pages/HomePage';
import logger from '../../utils/Logger';

describe('My New Test Suite', () => {
  const baseTest = new BaseTest();
  let homePage: HomePage;

  beforeAll(() => {
    baseTest.beforeAll();
  });

  beforeEach(async () => {
    await baseTest.beforeEach(expect.getState().currentTestName || 'Unknown Test');
    homePage = new HomePage(baseTest['browser']);
  });

  afterEach(async () => {
    const testState = expect.getState();
    const testPassed = !testState.isExpectingAssertions && testState.numPassingAsserts > 0;
    await baseTest.afterEach(testPassed);
  });

  afterAll(() => {
    baseTest.afterAll();
  });

  test('My test case', async () => {
    await homePage.navigate();
    expect(await homePage.isLoaded()).toBe(true);
    logger.info('✅ Test passed!');
  });
});
```

### 2. Create a new page object

```typescript
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  private readonly selectors = {
    myElement: '#my-element',
  };

  public async myMethod(): Promise<void> {
    await this.click(this.selectors.myElement);
  }

  public async isLoaded(): Promise<boolean> {
    return await this.isVisible(this.selectors.myElement);
  }
}
```

## 📊 Reports and Logs

### HTML Reports

After running tests, check:

- `reports/test-report.html` - Comprehensive HTML test report

### Logs

Logs are saved in the `logs/` directory:

- `test-execution.log` - All logs
- `errors.log` - Error logs only

### Screenshots

Failed test screenshots are saved in:

- `screenshots/failure-<test-name>-<timestamp>.png`

## 🎨 Best Practices

1. **Use Page Objects** - Always interact with pages through page object methods
2. **Meaningful Assertions** - Add clear assertion messages
3. **Logging** - Use logger to track test progress
4. **Wait Strategies** - Use `waitForElement()` instead of hard sleeps when possible
5. **Environment Variables** - Never hardcode URLs or credentials
6. **Test Independence** - Each test should be able to run independently

## 🔧 Troubleshooting

### Browser doesn't launch

- Ensure Vibium downloaded Chrome correctly
- Check if any Chrome processes are hung
- Try deleting `node_modules` and reinstalling

### Tests timeout

- Increase `ELEMENT_TIMEOUT` in `.env` file
- Check network connectivity
- Verify the website is accessible

### Element not found

- Use browser developer tools to verify selectors
- Add waits before interacting with elements
- Check if element is in an iframe

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Run linter
npm run lint

# Clean build artifacts
npm run clean

# Run tests with debugging
npm test -- --verbose
```

## 📚 Technology Stack

- **Vibium** - Browser automation via WebDriver BiDi
- **TypeScript** - Type-safe development
- **Jest** - Testing framework
- **Winston** - Logging
- **dotenv** - Environment configuration

## 🤝 Contributing

1. Create feature branch
2. Write tests
3. Ensure all tests pass
4. Submit pull request

## 📄 License

MIT

## 🙏 Acknowledgments

- [Vibium](https://github.com/VibiumDev/vibium) - Modern browser automation
- Sauce Demo - Test application

---

**Happy Testing! 🚀**
