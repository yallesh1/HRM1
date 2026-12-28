
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    test('DASH_001 - Verify Dashboard page', async ({ page }) => {
        await expect(page.locator('h6').filter({
            hasText: 'Dashboard'
        })).toBeVisible();
    });

    test('DASH_002 - Verify logged-in username', async ({ page }) => {
        await expect(page.getByText('John Doe')).toBeVisible();
    });

    test('DASH_003 - Verify Time at Work widget', async ({ page }) => {
        await expect(page.getByText('Time at Work', {
            exact: true
        })).toBeVisible();
    });

    test('DASH_004 - Verify This Week widget', async ({ page }) => {
        await expect(page.getByText('This Week', {
            exact: true
        })).toBeVisible();
    });

    test('DASH_005 - Verify My Actions widget', async ({ page }) => {
        await expect(page.getByText('My Actions', {
            exact: true
        })).toBeVisible();

        await expect(page.getByText('Pending Self Review')).toBeVisible();
    });

    test('DASH_006 - Verify Quick Launch widget', async ({ page }) => {
        await expect(page.getByText('Quick Launch', {
            exact: true
        })).toBeVisible();
    });

    test('DASH_007 - Verify Buzz Latest Posts widget', async ({ page }) => {
        await expect(page.getByText('Buzz Latest Posts', {
            exact: true
        })).toBeVisible();

        await expect(page.getByText('No Posts Added')).toBeVisible();
    });

    test('DASH_008 - Verify Employees on Leave Today', async ({ page }) => {
        await expect(page.getByText(
            'Employees on Leave Today'
        )).toBeVisible();

        await expect(page.getByText(
            'No Employees are on Leave Today'
        )).toBeVisible();
    });

    test('DASH_009 - Verify Employee Distribution by Sub Unit',
        async ({ page }) => {
            await expect(page.getByText(
                'Employee Distribution by Sub Unit'
            )).toBeVisible();

            await expect(page.getByText('Engineering')).toBeVisible();
            await expect(page.getByText('Human Resources')).toBeVisible();
        }
    );

    test('DASH_010 - Verify Employee Distribution by Location',
        async ({ page }) => {
            await expect(page.getByText(
                'Employee Distribution by Location'
            )).toBeVisible();

            await expect(page.getByText('Texas R&D')).toBeVisible();
        }
    );

});


test.describe('Dashboard Quick Launch Navigation', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    test('DASH_011 - Verify Assign Leave navigation', async ({ page }) => {

        await page.getByText('Assign Leave', { exact: true }).click();

        await expect(page).toHaveURL(/assignLeave/);
    });

    test('DASH_012 - Verify Leave List navigation', async ({ page }) => {

        await page.getByText('Leave List', { exact: true }).click();

        await expect(page).toHaveURL(/viewLeaveList/);
    });

    test('DASH_013 - Verify Apply Leave navigation', async ({ page }) => {

        await page.getByText('Apply Leave', { exact: true }).click();

        await expect(page).toHaveURL(/applyLeave/);
    });

    test('DASH_014 - Verify My Leave navigation', async ({ page }) => {

        await page.getByText('My Leave', { exact: true }).click();

        await expect(page).toHaveURL(/viewMyLeaveList/);
    });

    test('DASH_015 - Verify My Timesheet navigation', async ({ page }) => {

        await page.getByText('My Timesheet', { exact: true }).click();

        await expect(page).toHaveURL(/viewMyTimesheet/);
    });

});
