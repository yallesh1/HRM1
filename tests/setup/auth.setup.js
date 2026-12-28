
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import config from '../../utils/envConfig.js';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    console.log('Username:', config.username);
    console.log('Password loaded:', Boolean(config.password));

    await loginPage.login(
        config.username,
        config.password
    );

    // Verify successful login
    await expect(page).toHaveURL(/dashboard\/index/, {
        timeout: 15000
    });

    // Save authenticated session
    await page.context().storageState({
        path: authFile
    });

    console.log('Authentication successful!');

});
