import { Page, Locator, expect } from '@playwright/test';

export default class BasePage {
  protected page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
  }

  async type(el: Locator, text: string) {
    await el.fill('');
    await el.type(text);
  }

  async click(el: Locator) {
    await el.click();
  }

  async shouldContain(el: Locator, text: string) {
    await expect(el).toContainText(text);
  }
}
