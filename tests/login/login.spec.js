import { test, expect } from '../../fixtures/baseFixtures.js';
import { LoginPage } from '../../pages/LoginPage.js';
import loginData from '../../test-data/loginData.json' assert { type: 'json' };

test.describe('Login Tests', () => {
    
    test('should login successfully with valid credentials', async ({ loginPage, page }) => {
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);
        
        await page.waitForURL('**/dashboard/index');
        expect(page.url()).toContain('/dashboard/index');
    });

    for (const invalidUser of loginData.invalidUsers) {
        test(`should show error for user: ${invalidUser.username || 'empty'}`, async ({ page }) => {
            // Don't use fixture - create fresh LoginPage for each invalid test
            const loginPage = new LoginPage(page);
            await loginPage.navigate();
            await loginPage.login(invalidUser.username, invalidUser.password);
            
            const errorMsg = await loginPage.getErrorMessage();
            expect(errorMsg).toContain(invalidUser.expectedError);
        });
    }
});