
import { test, expect } from '../../fixtures/baseFixtures.js';
import { AdminPage } from '../../pages/AdminPage.js';

test.describe('OrangeHRM Admin Module', () => {

    // ADMIN_001 - Verify Admin page navigation
    test('ADMIN_001 - Verify Admin page navigation', async ({ page }) => {

        await page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
        );

        await page.getByRole('link', { name: 'Admin' }).click();

        await expect(page).toHaveURL(/admin\/viewSystemUsers/);

        await expect(
            page.getByRole('heading', { name: 'User Management' })
        ).toBeVisible();
    });


    // ADMIN_002 - Verify System Users section
    test('ADMIN_002 - Verify System Users section', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await expect(
            page.getByText('System Users')
        ).toBeVisible();
    });


    // ADMIN_003 - Verify Search and Add buttons
    test('ADMIN_003 - Verify Search and Add buttons', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await expect(adminPage.searchButton).toBeVisible();

        await expect(
            page.getByRole('button', { name: 'Add' })
        ).toBeVisible();
    });


    // ADMIN_004 - Search user by Username
    test('ADMIN_004 - Search user by Username', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.searchByUsername('Admin');

        await adminPage.verifyUserDisplayed('Admin');
    });


    // ADMIN_005 - Search user by User Role
    test('ADMIN_005 - Search user by User Role', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.searchByUserRole('Admin');

        await expect(
            adminPage.tableRecords.first()
        ).toBeVisible();
    });


    // ADMIN_006 - Search user by Employee Name
    test.skip('ADMIN_006 - Search user by Employee Name', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.searchByEmployeeName('John Doe');

        await expect(
            adminPage.tableRecords.first()
        ).toBeVisible();
    });


    // ADMIN_007 - Search user by Status
    test('ADMIN_007 - Search user by Status', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.searchByStatus('Enabled');

        await expect(
            adminPage.tableRecords.first()
        ).toBeVisible();
    });


    // ADMIN_008 - Verify Reset functionality
    test('ADMIN_008 - Verify Reset functionality', async ({ page }) => {

        const adminPage = new AdminPage(page);

        await adminPage.navigateToAdmin();

        await adminPage.searchByUsername('Admin');

        await adminPage.resetSearch();

        await expect(
            adminPage.usernameField
        ).toHaveValue('');

        await expect(
            adminPage.employeeNameField
        ).toHaveValue('');

    });


    // ADMIN_009 - Search with invalid Username
    
test('ADMIN_009 - Search with invalid Username', async ({ page }) => {

    const adminPage = new AdminPage(page);

    await adminPage.navigateToAdmin();

    await adminPage.searchInvalidUsername('InvalidUser123');

    // Verify table empty-state message
    await expect(
        page.locator('span.oxd-text--span')
            .filter({ hasText: 'No Records Found' })
    ).toBeVisible();

    // Verify no user records
    await expect(
        adminPage.tableRecords
    ).toHaveCount(0);

});


});
