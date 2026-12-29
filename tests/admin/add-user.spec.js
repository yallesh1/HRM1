
import { test, expect } from '../../fixtures/baseFixtures.js';
import { AdminPage } from '../../pages/AdminPage.js';

test.describe('OrangeHRM - Add User Module', () => {

    // ADD_001 - Verify Add User form opens
    test('ADD_001 - Verify Add User form opens', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.clickAddButton();

        await expect(page).toHaveURL(/saveSystemUser/);

        await expect(
            page.getByRole('heading', { name: 'Add User' })
        ).toBeVisible();

        await expect(adminPage.saveButton).toBeVisible();

        await expect(adminPage.cancelButton).toBeVisible();

    });


    // ADD_002 - Verify all Add User fields
    test('ADD_002 - Verify all Add User fields', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.clickAddButton();

        await expect(adminPage.addUserRoleDropdown).toBeVisible();

        await expect(adminPage.addEmployeeNameField).toBeVisible();

        await expect(adminPage.addUserStatusDropdown).toBeVisible();

        await expect(adminPage.addUsernameField).toBeVisible();

        await expect(adminPage.addPasswordField).toBeVisible();

        await expect(adminPage.confirmPasswordField).toBeVisible();

    });


    // ADD_003 - Add ESS user successfully
    test.skip('ADD_003 - Add ESS user successfully', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.clickAddButton();

        // Generate unique username for every execution
        const username = `ess_user_${Date.now()}`;

        // Select User Role
        await adminPage.selectAddUserRole('ESS');

        // Select Employee Name
        await adminPage.selectAddEmployeeName('Linda Anderson');

        // Select Status
        await adminPage.selectAddUserStatus('Enabled');

        // Enter Username
        await adminPage.enterNewUsername(username);

        // Enter Password
        await adminPage.enterNewPassword('Test@12345');

        // Confirm Password
        await adminPage.enterConfirmPassword('Test@12345');

        // Save User
        await adminPage.clickSaveButton();

        // Verify success message
        await adminPage.verifySuccessMessage();

        // Verify created user in System Users table
        await adminPage.searchByUsername(username);

        await adminPage.verifyUserDisplayed(username);

    });


    // ADD_004 - Verify Cancel functionality
    test('ADD_004 - Verify Cancel functionality', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.clickAddButton();

        await adminPage.clickCancelButton();

        // Verify navigation back to System Users
        await expect(page).toHaveURL(/viewSystemUsers/);

        await expect(
            page.getByRole('heading', { name: 'System Users' })
        ).toBeVisible();

    });

});
