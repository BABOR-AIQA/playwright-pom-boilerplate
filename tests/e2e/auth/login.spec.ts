import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage';
import DashboardPage from '../../../pages/DashboardPage';
import users from '../../../fixtures/users.json' assert { type: 'json' };

test.describe('Login - POM', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
  });

  test('logs in with valid credentials (fixture)', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.login(users.valid.username, users.valid.password);
    await expect(page).toHaveURL(/.*dashboard/);
    await dashboard.assertLoaded();
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(users.invalid.username, users.invalid.password);
    await expect(login.errorMessage).toBeVisible();
  });
});
