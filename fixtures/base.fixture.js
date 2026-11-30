const { test: base, expect } = require('@playwright/test');
const { InventoryPage } = require('../pages/inventory.page');
const { LoginPage } = require('../pages/login.page');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  }
});

module.exports = { test, expect };
