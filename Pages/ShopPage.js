export class ShopPage {
  constructor(page) {
    this.page = page;

    this.shopButton = page.locator('.shop-button');
    this.orderButton = page.locator('.order-button');
    this.paintingName = page.locator('.art-piece');
  }

  async goToShop() {
    await this.shopButton.click();
  }

  async orderPainting() {
    await this.orderButton.click();
  }

  async getPaintingName() {
    return await this.paintingName.textContent();
  }
};