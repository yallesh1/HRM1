import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import loginData from '../../test-data/loginData.json' assert { type: 'json' };

test.describe('Login Extended Tests', () => {

    // Test #1: UI Elements Validation
    test('should display all login page elements', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // Verify all essential elements are visible
        await expect(loginPage.username).toBeVisible();
        await expect(loginPage.password).toBeVisible();
        await expect(loginPage.button).toBeVisible();
        await expect(loginPage.forgotPasswordLink).toBeVisible();
        await expect(loginPage.loginBranding).toBeVisible();

        // Verify page title or heading
        const heading = page.locator('h5').filter({ hasText: 'Login' });
        await expect(heading).toBeVisible();

        console.log('✅ All login page elements are visible');
    });

    // Test #2: Password Masking
    test('password field should mask input', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // Fill password
        await loginPage.password.fill('admin123');

        // Check if password is masked
        const isMasked = await loginPage.isPasswordMasked();
        expect(isMasked).toBe(true);

        // Additional check: input value should not be visible in DOM
        const inputType = await loginPage.password.getAttribute('type');
        expect(inputType).toBe('password');

        console.log('✅ Password field is properly masked');
    });

    // Test #3a: Individual Field Validation - Username Only
    test('should show Required for empty username only', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // Fill password but leave username empty
        await loginPage.password.fill('admin123');
        await loginPage.button.click();

        // Wait for validation message
        await page.waitForTimeout(1000);

        // Should show error only for username field
        const usernameError = await loginPage.getFieldError(0);
        expect(usernameError).toContain('Required');

        console.log('✅ Username field validation working');
    });

    // Test #3b: Individual Field Validation - Password Only
    test('should show Required for empty password only', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // Fill username but leave password empty
        await loginPage.username.fill('Admin');
        await loginPage.button.click();

        // Wait for validation message
        await page.waitForTimeout(1000);

        // Should show error only for password field
        const passwordError = await loginPage.getFieldError(1);
        expect(passwordError).toContain('Required');

        console.log('✅ Password field validation working');
    });

    // Test #4: Forgot Password Link
    test('should navigate to forgot password page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // Click forgot password link
        await loginPage.clickForgotPassword();

        // Verify navigation to forgot password page
        await expect(page).toHaveURL(/.*requestPasswordResetCode/);

        // Verify forgot password page elements
        const resetHeading = page.locator('h6').filter({ hasText: 'Reset Password' });
        await expect(resetHeading).toBeVisible();

        console.log('✅ Forgot password navigation working');
    });

    // Test #10: Logout and Re-login
    test('should allow login after logout', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        // First login
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);
        await page.waitForURL('**/dashboard/index');
        console.log('✅ First login successful');

        // Logout
        await loginPage.logout();
        await page.waitForURL('**/login');
        await expect(page).toHaveURL(/.*login/);
        console.log('✅ Logout successful');

        // Login again
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);
        await page.waitForURL('**/dashboard/index');
        await expect(page).toHaveURL(/.*dashboard/);
        
        console.log('✅ Re-login successful after logout');
    });

});
