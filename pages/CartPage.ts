import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async checkout(firstName: string, lastName: string, zip: string) {
    await this.page.locator('[data-test="checkout"]').click();
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(zip);
    await this.page.locator('[data-test="continue"]').click();
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectOrderComplete() {
    await expect(this.page.locator('[data-test="complete-header"]'))
      .toHaveText('Thank you for your order!');
  }
}
