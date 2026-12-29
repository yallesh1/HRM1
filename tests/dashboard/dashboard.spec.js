import { test, expect } from '@playwright/test';

test.describe('Dashboard Tests (Using Storage State)', () => {

    test('should be logged in already', async ({ page }) => {
        // Navigate to dashboard - should already be logged in!
        await page.goto('/web/index.php/dashboard/index');

        // Verify we're on dashboard without logging in
        await expect(page).toHaveURL(/.*dashboard/);

        // Check for dashboard heading
        const dashboardHeading = page.locator('h6.oxd-topbar-header-breadcrumb-module');
        await expect(dashboardHeading).toBeVisible();

        console.log('✅ Logged in using storage state!');
    });

    test('should see user dropdown', async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');

        // Check if user dropdown is visible (proves we're logged in)
        const userDropdown = page.locator('.oxd-userdropdown-tab');
        await expect(userDropdown).toBeVisible();
    });
});
