/**
 * BasePage.js
 * Base class providing shared navigation, wait, and utility helpers
 * for all Page Object Model classes.
 *
 * Author  : Hazim – Allianz Technology Assessment
 * Project : AirAsia Travel Insurance Integration Testing
 */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45_000 });
  }

  async waitForVisible(selector, timeout = 15_000) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  async dismissCookieBanner() {
    const selectors = [
      'button:has-text("Accept All")',
      'button:has-text("Accept Cookies")',
      'button:has-text("I Accept")',
      '#onetrust-accept-btn-handler',
      '[aria-label*="accept" i]',
    ];
    for (const sel of selectors) {
      try {
        await this.page.locator(sel).first().click({ timeout: 4_000 });
        await this.page.waitForTimeout(500);
        return;
      } catch { /* not found – try next */ }
    }
  }

  async getTitle() { return this.page.title(); }
  getCurrentUrl() { return this.page.url(); }

  async takeScreenshot(name) {
    await this.page.screenshot({
      path: `reports/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  async scrollToElement(locator) {
    await locator.scrollIntoViewIfNeeded();
  }
}

module.exports = { BasePage };
