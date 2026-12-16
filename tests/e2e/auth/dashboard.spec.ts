import { test } from '@playwright/test';
import DashboardPage from '../../../pages/DashboardPage';

test.describe('Dashboard - smoke', () => {
  test('loads dashboard header', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await page.goto('/dashboard');
    await dashboard.assertLoaded();
  });
});
