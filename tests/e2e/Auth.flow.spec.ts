import { expect, test } from '@playwright/test';

test.describe('Auth Flow', () => {
  test('should login as admin and see dashboard', async ({ page }) => {
    await page.goto('/adminLogin');

    await page.getByPlaceholder('Nhập tên đăng nhập').fill('admin');
    await page.getByPlaceholder('Nhập mật khẩu').fill('admin123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    await expect(page).toHaveURL(/\/admin/);
    await expect(page.getByText('Dashboard')).toBeVisible();
  });

  test('should login as employee and redirect to employee page', async ({
    page,
  }) => {
    await page.goto('/employeeLogin');

    await page.getByPlaceholder('Nhập tên đăng nhập').fill('employee');
    await page.getByPlaceholder('Nhập mật khẩu').fill('employee123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    await expect(page).toHaveURL(/\/employee/);
  });

  test('should show validation errors on empty login', async ({ page }) => {
    await page.goto('/adminLogin');

    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    await expect(
      page.getByText('Tên đăng nhập là bắt buộc').or(page.getByText('Mật khẩu là bắt buộc'))
    ).toBeVisible();
  });
});
