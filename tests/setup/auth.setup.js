import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import config from '../../utils/envConfig.js';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(config.username, config.password);

    // Wait for successful login
    await page.waitForURL('**/dashboard/index');

    // Save signed-in state
    await page.context().storageState({ path: authFile });
});
