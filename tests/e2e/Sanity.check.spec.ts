import { expect, test } from '@playwright/test';

const targetUrl = process.env.ENVIRONMENT_URL || process.env.PRODUCTION_URL;

if (!targetUrl) {
  throw new Error(
    'Please set the ENVIRONMENT_URL or PRODUCTION_URL environment variable'
  );
}

test.describe('Sanity', () => {
  test.describe('HRM Application', () => {
    test('should display the home page', async ({ page }) => {
      await page.goto(targetUrl);

      await expect(page.getByText('Hệ thống Quản lý Nhân viên')).toBeVisible();
      await expect(page.getByText('Quản trị viên')).toBeVisible();
      await expect(page.getByText('Nhân viên')).toBeVisible();
    });

    test('should have working navigation to login pages', async ({ page }) => {
      await page.goto(targetUrl);

      await page.getByText('Quản trị viên').first().click();
      await expect(page).toHaveURL(/adminLogin/);

      await page.goto(targetUrl);
      await page.getByText('Nhân viên').first().click();
      await expect(page).toHaveURL(/employeeLogin/);
    });
  });
});
