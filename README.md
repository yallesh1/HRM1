# OrangeHRM Playwright Automation Framework

A comprehensive end-to-end test automation framework for OrangeHRM application using Playwright with TypeScript/JavaScript.

## 🎯 Features

- ✅ **Page Object Model (POM)** - Maintainable and reusable code
- ✅ **Data-Driven Testing (DDT)** - Test data externalized in JSON files
- ✅ **Custom Fixtures** - Reusable test setup and teardown
- ✅ **Utility Functions** - Helper functions for common operations
- ✅ **Storage State** - Session management for faster test execution
- ✅ **Environment Variables** - Configurable test environment
- ✅ **Cross-Browser Testing** - Chromium, Firefox, WebKit support
- ✅ **HTML Reports** - Detailed test execution reports
- ✅ **Screenshots & Videos** - Captured on test failures
- ✅ **CI/CD Ready** - GitHub Actions workflow included

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🚀 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ORANGEHRM_PW
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env file with your credentials
```

## 🏗️ Project Structure

```
ORANGEHRM_PW/
├── pages/              # Page Object Models
│   └── LoginPage.js
├── tests/              # Test files
│   ├── setup/
│   │   └── auth.setup.js
│   ├── login.spec.js
│   ├── login-extended.spec.js
│   ├── utils.spec.js
│   └── dashboard.spec.js
├── fixtures/           # Custom fixtures
│   └── baseFixtures.js
├── utils/              # Utility functions
│   ├── helpers.js
│   └── envConfig.js
├── test-data/          # Test data (JSON)
│   └── loginData.json
├── playwright.config.js
├── .env.example
├── .gitignore
└── package.json
```

## 🧪 Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run specific test file:
```bash
npx playwright test tests/login.spec.js
```

### Run tests in headed mode:
```bash
npx playwright test --headed
```

### Run tests in UI mode:
```bash
npx playwright test --ui
```

### Run tests in a specific browser:
```bash
npx playwright test --project=chromium
```

### Run specific project:
```bash
npx playwright test --project=login-tests
```

## 📊 View Test Reports

### HTML Report:
```bash
npx playwright show-report
```

### Open last HTML report:
```bash
npx playwright show-report
```

## 🎯 Test Projects

The framework is organized into multiple projects:

1. **setup** - Authentication setup (runs first)
2. **login-tests** - Login functionality tests (without storage state)
3. **utils-tests** - Utility function tests
4. **chromium** - All other tests (with storage state - already logged in)

## 🔧 Configuration

### Environment Variables (.env):

```env
BASE_URL=https://opensource-demo.orangehrmlive.com/
USERNAME=Admin
PASSWORD=admin123
HEADLESS=false
TIMEOUT=60000
BROWSER=chromium
SCREENSHOT_ON_FAILURE=true
VIDEO_ON_FAILURE=true
```

### Playwright Config:

Edit `playwright.config.js` to customize:
- Timeout
- Retries
- Workers (parallel execution)
- Browsers
- Screenshots/Videos
- Reports

## 📝 Test Coverage

### Login Module (10 tests):
- ✅ Valid login
- ✅ Invalid credentials (3 scenarios)
- ✅ UI elements validation
- ✅ Password masking
- ✅ Field validations
- ✅ Forgot password link
- ✅ Logout and re-login

### Utils Module (8 tests):
- ✅ Random email generation
- ✅ Random string generation
- ✅ Date functions
- ✅ Username generation
- ✅ Title case conversion

### Dashboard Module (2 tests):
- ✅ Logged in state validation
- ✅ User dropdown visibility

## 🛠️ Utilities

The framework includes helper functions in `utils/helpers.js`:

- `generateRandomEmail()` - Generate unique email addresses
- `generateRandomString(length)` - Generate random strings
- `generateRandomNumber(min, max)` - Generate random numbers
- `getCurrentDate(format)` - Get current date in various formats
- `getFutureDate(days)` - Get future date
- `getPastDate(days)` - Get past date
- `generateRandomUsername()` - Generate unique usernames
- `captureScreenshot(page, name)` - Capture custom screenshots

## 🚀 CI/CD

GitHub Actions workflow is configured in `.github/workflows/playwright.yml`

Runs on:
- Push to main branch
- Pull requests
- Scheduled runs (daily)

## 📸 Screenshots and Videos

- Screenshots: Captured on test failure
- Videos: Retained on test failure
- Location: `test-results/` directory

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## 📄 License

ISC

## 👨‍💻 Author

Your Name

## 🔗 Links

- [Playwright Documentation](https://playwright.dev)
- [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/)

## 📞 Support

For issues and questions, please create an issue in the repository.
