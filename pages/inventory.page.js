class InventoryPage {
  constructor(page) {
    this.productsHeading = page.getByText('Products', { exact: true });
  }
}

module.exports = { InventoryPage };
