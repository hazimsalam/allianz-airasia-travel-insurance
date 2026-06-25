/**
 * FlightSelectionPage.js
 * Page Object for AirAsia flight results / seat selection step.
 */
const { BasePage } = require('./BasePage');

class FlightSelectionPage extends BasePage {
  constructor(page) {
    super(page);

    // Flight cards
    this.flightCards   = page.locator('.flight-card, [data-testid="flight-option"], .flight-result-item');
    this.firstFlight   = this.flightCards.first();
    this.selectBtnFirst = page.locator('button:has-text("Select"), [data-testid="select-flight"]').first();

    // Fare class / bundle
    this.fareBundleCards  = page.locator('.fare-bundle, [data-testid="fare-option"], .bundle-card');
    this.premiumFlatbedBtn = page.locator('button:has-text("Premium Flatbed"), .premium-flatbed').first();
    this.businessBtn       = page.locator('button:has-text("Business"), .business-class').first();
    this.economyBtn        = page.locator('button:has-text("Economy"), .economy').first();

    // Continue button
    this.continueBtn = page.locator(
      'button:has-text("Continue"), button:has-text("Proceed"), [data-testid="continue-btn"]'
    ).first();

    // Price display
    this.priceDisplay = page.locator('[data-testid="price"], .price, .fare-price').first();

    // Filter/sort
    this.cheapestSortBtn  = page.locator('[aria-label*="cheapest" i], button:has-text("Cheapest")').first();
    this.earliestSortBtn  = page.locator('[aria-label*="earliest" i], button:has-text("Earliest")').first();
  }

  /** Select the first available flight on the results page. */
  async selectFirstFlight() {
    await this.firstFlight.waitFor({ state: 'visible', timeout: 20_000 });
    await this.firstFlight.click();
    await this.page.waitForTimeout(1000);
    // If a "Select" button appears, click it
    const selectVisible = await this.selectBtnFirst.isVisible().catch(() => false);
    if (selectVisible) await this.selectBtnFirst.click();
    await this.page.waitForTimeout(1500);
  }

  /** Choose the Economy / lowest fare bundle. */
  async selectEconomyBundle() {
    const visible = await this.economyBtn.isVisible().catch(() => false);
    if (visible) await this.economyBtn.click();
    await this.page.waitForTimeout(500);
  }

  async clickContinue() {
    await this.continueBtn.click();
    await this.page.waitForTimeout(2000);
  }

  async getDisplayedPrice() {
    try {
      return (await this.priceDisplay.textContent() || '').trim();
    } catch { return ''; }
  }
}

module.exports = { FlightSelectionPage };
