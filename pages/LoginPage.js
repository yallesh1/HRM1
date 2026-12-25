export class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator('//input[@name="username"]');
        this.password = page.locator('//input[@name="password"]');
        this.button = page.getByRole('button', { name: 'Login' });
        // Alert error message (for Invalid credentials)
        this.alertError = page.locator('.oxd-alert-content-text');
        // Inline error message (for Required fields)
        this.inlineError = page.locator('.oxd-input-group .oxd-text--span');
        // Additional elements for comprehensive testing
        this.forgotPasswordLink = page.getByText('Forgot your password?');
        this.loginBranding = page.locator('.orangehrm-login-branding');
        this.usernameLabel = page.locator('.oxd-input-group').nth(0);
        this.passwordLabel = page.locator('.oxd-input-group').nth(1);
    }

    async navigate() {
        await this.page.goto('/');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.button.click();
    }

    async getErrorMessage() {
        // Wait for network to be idle first
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        
        // Additional wait for error to render
        await this.page.waitForTimeout(1000);
        
        // Check both error types and return whichever is visible
        const alertVisible = await this.alertError.isVisible().catch(() => false);
        const inlineVisible = await this.inlineError.first().isVisible().catch(() => false);
        
        if (alertVisible) {
            return await this.alertError.textContent();
        } else if (inlineVisible) {
            return await this.inlineError.first().textContent();
        } else {
            // Debug: log what's on the page
            console.log('Alert count:', await this.alertError.count());
            console.log('Inline count:', await this.inlineError.count());
            console.log('Current URL:', this.page.url());
            throw new Error('No error message found on page');
        }
    }

    async getFieldError(fieldIndex) {
        // Get specific field error message (0 = username, 1 = password)
        const fieldError = this.page.locator('.oxd-input-group').nth(fieldIndex).locator('.oxd-text--span');
        return await fieldError.textContent();
    }

    async isPasswordMasked() {
        // Check if password field is of type 'password'
        const inputType = await this.password.getAttribute('type');
        return inputType === 'password';
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
    }

    async logout() {
        // Click user dropdown
        const userDropdown = this.page.locator('.oxd-userdropdown-tab');
        await userDropdown.click();
        
        // Click Logout
        await this.page.getByText('Logout').click();
    }
}
