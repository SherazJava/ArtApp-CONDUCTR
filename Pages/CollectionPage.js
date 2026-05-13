export class CollectionPage {
  constructor(page) {
    this.page = page;

    this.title = page.locator('.header');
    this.artworks = page.locator('.art-piece-text');
  }

  async getTitle() {
    return await this.title.textContent();
  }

  async getArtworkCount() {
    return await this.artworks.count();
  }
};