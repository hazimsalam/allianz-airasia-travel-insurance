/**
 * FlightSearchPage.js
 * Page Object for the AirAsia flight search / home page.
 * Handles: trip type selection, origin/destination, date, passengers.
 */
const { BasePage } = require('./BasePage');

class FlightSearchPage extends BasePage {
  constructor(page) {
    super(page);

    // ── Trip type ──────────────────────────────────────────────────────────
    this.oneWayBtn      = page.locator('[data-testid="one-way"], label:has-text("One Way"), input[value="oneway"]').first();
    this.roundTripBtn   = page.locator('[data-testid="round-trip"], label:has-text("Round Trip"), input[value="roundtrip"]').first();

    // ── Origin / Destination ───────────────────────────────────────────────
    this.originInput      = page.locator('[data-testid="origin-input"], input[placeholder*="From" i], input[placeholder*="Origin" i], #originInput').first();
    this.destinationInput = page.locator('[data-testid="destination-input"], input[placeholder*="To" i], input[placeholder*="Destination" i], #destinationInput').first();
    this.swapBtn          = page.locator('[data-testid="swap-btn"], button[aria-label*="swap" i], .swap-btn').first();

    // ── Date pickers ───────────────────────────────────────────────────────
    this.departureDateBtn = page.locator('[data-testid="departure-date"], [aria-label*="departure" i], .departure-date').first();
    this.returnDateBtn    = page.locator('[data-testid="return-date"], [aria-label*="return" i], .return-date').first();
    this.nextMonthBtn     = page.locator('[aria-label*="next month" i], button.next-month, .calendar-nav-next').first();

    // ── Passengers ─────────────────────────────────────────────────────────
    this.passengersBtn   = page.locator('[data-testid="passengers"], [aria-label*="passenger" i], .pax-selector').first();
    this.adultPlusBtn    = page.locator('[data-testid="adult-plus"], button[aria-label*="add adult" i]').first();
    this.adultMinusBtn   = page.locator('[data-testid="adult-minus"], button[aria-label*="remove adult" i]').first();
    this.childPlusBtn    = page.locator('[data-testid="child-plus"], button[aria-label*="add child" i]').first();
    this.infantPlusBtn   = page.locator('[data-testid="infant-plus"], button[aria-label*="add infant" i]').first();

    // ── Search button ──────────────────────────────────────────────────────
    this.searchBtn = page.locator(
      'button:has-text("Search"), button[type="submit"]:has-text("Search"), ' +
      '[data-testid="search-btn"], button[aria-label*="search" i]'
    ).first();

    // ── Search results ─────────────────────────────────────────────────────
    this.flightResultsList = page.locator('[data-testid="flight-result"], .flight-card, .result-item');
    this.loadingSpinner    = page.locator('.loading, [aria-label="Loading"], .spinner').first();
  }

  async open() {
    await this.navigate('/en/my');
    await this.dismissCookieBanner();
    await this.page.waitForTimeout(2000);
  }

  async selectOneWay() {
    await this.oneWayBtn.click();
    await this.page.waitForTimeout(300);
  }

  async selectRoundTrip() {
    await this.roundTripBtn.click();
    await this.page.waitForTimeout(300);
  }

  /**
   * Type an origin airport and select from autocomplete.
   * @param {string} code  e.g. "KUL"
   * @param {string} label e.g. "Kuala Lumpur"
   */
  async setOrigin(code, label) {
    await this.originInput.click();
    await this.originInput.fill(code);
    await this.page.waitForTimeout(800);
    // Select first matching dropdown option
    const option = this.page.locator(
      `[role="option"]:has-text("${code}"), li:has-text("${label}"), .autocomplete-item:has-text("${code}")`
    ).first();
    await option.click({ timeout: 8_000 }).catch(async () => {
      // Fallback: press Enter to accept typed value
      await this.originInput.press('Enter');
    });
  }

  async setDestination(code, label) {
    await this.destinationInput.click();
    await this.destinationInput.fill(code);
    await this.page.waitForTimeout(800);
    const option = this.page.locator(
      `[role="option"]:has-text("${code}"), li:has-text("${label}"), .autocomplete-item:has-text("${code}")`
    ).first();
    await option.click({ timeout: 8_000 }).catch(async () => {
      await this.destinationInput.press('Enter');
    });
  }

  /**
   * Pick a departure date from the calendar widget.
   * @param {number} daysFromToday
   */
  async selectDepartureDate(daysFromToday = 30) {
    await this.departureDateBtn.click();
    await this.page.waitForTimeout(500);

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysFromToday);
    const day = targetDate.getDate().toString();

    // Click the day number in the calendar
    const dayCell = this.page.locator(
      `[data-date], td[aria-label*="${day}"], button:has-text("${day}"):not([disabled])`
    ).filter({ hasText: new RegExp(`^${day}$`) }).first();

    try {
      await dayCell.click({ timeout: 5_000 });
    } catch {
      // Navigate forward a month and retry
      await this.nextMonthBtn.click();
      await this.page.waitForTimeout(500);
      await dayCell.click({ timeout: 5_000 }).catch(() => {});
    }
  }

  async clickSearch() {
    await this.searchBtn.click();
    await this.page.waitForTimeout(3000);
  }

  /** Returns true when at least one flight result card is visible. */
  async hasFlightResults() {
    try {
      await this.flightResultsList.first().waitFor({ state: 'visible', timeout: 20_000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { FlightSearchPage };
