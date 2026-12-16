import { Locator, Page, expect } from '@playwright/test';
import BasePage from './BasePage';

export default class DashboardPage extends BasePage {
  readonly header: Locator;
  readonly userMenu: Locator;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.locator('h1');
    this.userMenu = page.getByTestId('user-menu');
    this.logoutBtn = page.getByRole('button', { name: /logout/i });
  }

  async assertLoaded() {
    await expect(this.header).toContainText('Dashboard');
  }
}
