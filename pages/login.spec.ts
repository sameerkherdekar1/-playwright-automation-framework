import { test } from '../fixtures/fixtures';
import { users } from '../utils/testData';

test.describe('Login', () => {
  test('valid user can login', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked user sees error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectError('locked out');
  });

  test('invalid user sees error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError('do not match');
  });
});
