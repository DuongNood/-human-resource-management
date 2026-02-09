import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test.describe('Home page', () => {
    test('should display the home page with role selection', async ({ page }) => {
      await page.goto('/');

      await expect(page.getByText('Hệ thống Quản lý Nhân viên')).toBeVisible();
      await expect(page.getByText('Chọn vai trò để đăng nhập')).toBeVisible();
      await expect(page.getByText('Quản trị viên')).toBeVisible();
      await expect(page.getByText('Nhân viên')).toBeVisible();
    });

    test('should navigate to admin login when clicking Quản trị viên', async ({
      page,
    }) => {
      await page.goto('/');

      await page.getByText('Quản trị viên').first().click();

      await expect(page).toHaveURL(/adminLogin/);
      await expect(page.getByText('Đăng nhập Quản trị viên')).toBeVisible();
    });

    test('should navigate to employee login when clicking Nhân viên', async ({
      page,
    }) => {
      await page.goto('/');

      await page.getByText('Nhân viên').first().click();

      await expect(page).toHaveURL(/employeeLogin/);
      await expect(page.getByText('Đăng nhập Nhân viên')).toBeVisible();
    });
  });

  test.describe('Auth pages', () => {
    test('should show login form on admin login page', async ({ page }) => {
      await page.goto('/adminLogin');

      await expect(page.getByPlaceholder('Nhập tên đăng nhập')).toBeVisible();
      await expect(page.getByPlaceholder('Nhập mật khẩu')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Đăng nhập' })).toBeVisible();
    });

    test('should redirect to signin when accessing protected route', async ({
      page,
    }) => {
      await page.goto('/admin');

      await expect(page).toHaveURL(/signin/);
    });
  });
});
