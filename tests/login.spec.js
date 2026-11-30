const { test, expect } = require('../fixtures/base.fixture');
const loginData = require('../test-data/login.data');

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('logs in with valid credentials', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login(loginData.users.standard.username, loginData.users.standard.password);

  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(inventoryPage.productsHeading).toBeVisible();
});

test('shows an error for invalid credentials', async ({ loginPage }) => {
  await loginPage.login(loginData.users.invalid.username, loginData.users.invalid.password);

  await expect(loginPage.errorMessage).toContainText(loginData.errors.invalidCredentials);
});

test('shows an error for a locked out user', async ({ loginPage }) => {
  await loginPage.login(loginData.users.lockedOut.username, loginData.users.lockedOut.password);

  await expect(loginPage.errorMessage).toContainText(loginData.errors.lockedOutUser);
});

test('requires a username', async ({ loginPage }) => {
  await loginPage.enterPassword(loginData.users.standard.password);
  await loginPage.submit();

  await expect(loginPage.errorMessage).toContainText(loginData.errors.usernameRequired);
});

test('requires a password', async ({ loginPage }) => {
  await loginPage.enterUsername(loginData.users.standard.username);
  await loginPage.submit();

  await expect(loginPage.errorMessage).toContainText(loginData.errors.passwordRequired);
});
