
import { expect } from '@playwright/test';

export class AdminPage {

    constructor(page) {
        this.page = page;

        // =================================
        // SYSTEM USERS - SEARCH LOCATORS
        // =================================

        this.usernameField = page.locator('.oxd-form').locator('input').nth(0);

        this.employeeNameField = page.locator(
            '.oxd-autocomplete-text-input input'
        );

        this.userRoleDropdown = page.locator('.oxd-select-text').nth(0);
        this.statusDropdown = page.locator('.oxd-select-text').nth(1);

        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.resetButton = page.getByRole('button', {
            name: 'Reset'
        });

        this.tableRecords = page.locator('.oxd-table-card');

        // =================================
        // ADD USER - LOCATORS
        // =================================

        this.addButton = page.getByRole('button', {
            name: 'Add'
        });

        this.addUserRoleDropdown = page.locator(
            '.oxd-select-text'
        ).nth(0);

        this.addUserStatusDropdown = page.locator(
            '.oxd-select-text'
        ).nth(1);

        this.addEmployeeNameField = page.locator(
            '.oxd-autocomplete-text-input input'
        );

        // Locate inputs using their form-group labels
        this.addUsernameField = page.locator(
            '.oxd-input-group'
        ).filter({ hasText: 'Username' }).locator('input');

        // Password field
        this.addPasswordField = page.locator(
            'input[type="password"]'
        ).nth(0);

        // Confirm Password field
        this.confirmPasswordField = page.locator(
            'input[type="password"]'
        ).nth(1);

        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });

        this.cancelButton = page.getByRole('button', {
            name: 'Cancel'
        });

        this.successToast = page.locator(
            '.oxd-toast-content'
        );
    }

    // =================================
    // ADMIN NAVIGATION
    // =================================

    async navigateToAdmin() {
        await this.page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers'
        );
    }

    // =================================
    // SEARCH USER METHODS
    // =================================

    async searchByUsername(username) {
        await this.usernameField.fill(username);
        await this.searchButton.click();
    }

    async searchByUserRole(role) {
        await this.userRoleDropdown.click();

        await this.page.locator('.oxd-select-option')
            .filter({ hasText: role })
            .click();

        await this.searchButton.click();
    }

    async searchByEmployeeName(employeeName) {
        await this.employeeNameField.fill(employeeName);

        const suggestions = this.page.locator(
            '.oxd-autocomplete-option'
        );

        await expect(
            suggestions.filter({ hasText: employeeName }).first()
        ).toBeVisible();

        await suggestions.filter({ hasText: employeeName })
            .first().click();

        await this.searchButton.click();
    }

    async searchByStatus(status) {
        await this.statusDropdown.click();

        await this.page.locator('.oxd-select-option')
            .filter({ hasText: status })
            .click();

        await this.searchButton.click();
    }

    async resetSearch() {
        await this.resetButton.click();
    }

    async searchInvalidUsername(username) {
        await this.usernameField.fill(username);
        await this.searchButton.click();
    }

    async verifyUserDisplayed(username) {
        const record = this.tableRecords.filter({
            hasText: username
        });

        await expect(record.first()).toBeVisible();
    }

    // =================================
    // ADD USER METHODS
    // =================================

    // ADD_001 - Open Add User form
    async clickAddButton() {
        await this.addButton.click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Add User'
            })
        ).toBeVisible();
    }

    // Select User Role
    async selectAddUserRole(role) {
        await this.addUserRoleDropdown.click();

        await this.page.locator('.oxd-select-option')
            .filter({ hasText: role })
            .click();
    }

    // Select Status
    async selectAddUserStatus(status) {
        await this.addUserStatusDropdown.click();

        await this.page.locator('.oxd-select-option')
            .filter({ hasText: status })
            .click();
    }

    // Select Employee Name
    async selectAddEmployeeName(employeeName) {

    await this.addEmployeeNameField.fill(employeeName);

    const suggestions = this.page.locator(
        '.oxd-autocomplete-option'
    );

    // Wait for autocomplete suggestions
    await expect(suggestions.first()).toBeVisible({
        timeout: 10000
    });

    // Print available suggestions
    const count = await suggestions.count();

    for (let i = 0; i < count; i++) {
        console.log(
            'Employee suggestion:',
            await suggestions.nth(i).innerText()
        );
    }

    // Select matching employee
    const employee = suggestions.filter({
        hasText: employeeName
    });

    await expect(employee.first()).toBeVisible();

    await employee.first().click();
}
    // Enter Username
    async enterNewUsername(username) {
        await this.addUsernameField.fill(username);
    }

    // Enter Password
    async enterNewPassword(password) {
        await this.addPasswordField.fill(password);
    }

    // Enter Confirm Password
    async enterConfirmPassword(password) {
        await this.confirmPasswordField.fill(password);
    }

    // Click Save
    async clickSaveButton() {
        await this.saveButton.click();
    }

    // Click Cancel
    async clickCancelButton() {
        await this.cancelButton.click();
    }

    // Verify successful user creation
    async verifySuccessMessage() {
        await expect(this.successToast).toBeVisible();
        await expect(this.successToast).toContainText(
            'Successfully Saved'
        );
    }

}
