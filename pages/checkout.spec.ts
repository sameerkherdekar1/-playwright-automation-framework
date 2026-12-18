import { test } from '../fixtures/fixtures';
import { users } from '../utils/testData';

test('user can complete checkout', async ({ loginPage, inventoryPage, cartPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.expectLoaded();
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount('1');
  await inventoryPage.openCart();
  await cartPage.checkout('Sameer', 'Kherdekar', '411057');
  await cartPage.expectOrderComplete();
});
