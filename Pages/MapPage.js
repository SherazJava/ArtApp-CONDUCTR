export class MapPage {
  constructor(page) {
    this.page = page;

    this.deckButton = (deckName) =>
        page.getByRole('button', { name: deckName });

    this.painting = (paintingName) =>
        page.locator(`[alt="${paintingName}"]`);

    this.deckSelector = page.locator('[alt="Deck Selector"]');
    this.title = page.locator('.header');
    this.footerButtonCurrent = page.locator('.nav-link.active');
    this.footerButtons = page.locator('.nav-link');
    this.navigation = page.locator('.navigation');
    this.artist = page.locator('[alt="Morgan"]');
    this.playVideoButton = page.locator('[alt="Play Video"]');
    this.video = page.locator('#film')

  }

  async goto() {
    await this.page.goto('https://allura.oceania-artexperience.com/map');
  }

  async selectDeck(deckName) {
    await this.deckButton(deckName).click();
  }

  async selectPainting(paintingName) {
    await this.painting(paintingName).click();
  }

  async toggleDeckSelector() {
    await this.deckSelector.click();
  }
};