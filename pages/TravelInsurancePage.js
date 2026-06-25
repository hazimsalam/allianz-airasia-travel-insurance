/**
 * TravelInsurancePage.js
 * Page Object for the Travel Insurance add-on step during AirAsia booking.
 *
 * This is the PRIMARY page under test for this assessment.
 * It covers the integrated travel insurance upsell that appears during checkout.
 *
 * Author  : Hazim – Allianz Technology Assessment
 * Project : AirAsia Travel Insurance Integration Testing
 */
const { BasePage } = require('./BasePage');

class TravelInsurancePage extends BasePage {
  constructor(page) {
    super(page);

    // ── Insurance Plan Options ─────────────────────────────────────────────
    // AirAsia offers Tune Protect / Allianz integrated travel insurance
    this.insuranceSection = page.locator(
      '[data-testid*="insurance"], [id*="insurance"], [class*="insurance"], ' +
      'section:has-text("Travel Insurance"), div:has-text("Tune Protect")'
    ).first();

    this.basicPlanOption = page.locator(
      '[data-testid="plan-basic"], .plan-basic, label:has-text("Basic"), ' +
      '[aria-label*="basic plan" i]'
    ).first();

    this.standardPlanOption = page.locator(
      '[data-testid="plan-standard"], .plan-standard, label:has-text("Standard"), ' +
      '[aria-label*="standard plan" i]'
    ).first();

    this.premiumPlanOption = page.locator(
      '[data-testid="plan-premium"], .plan-premium, label:has-text("Premium"), ' +
      '[aria-label*="premium plan" i]'
    ).first();

    this.noCoverageOption = page.locator(
      '[data-testid="no-insurance"], label:has-text("No, thank"), ' +
      'button:has-text("No, I don\'t need"), label:has-text("No, I\'ll travel"), ' +
      '[aria-label*="no insurance" i], .decline-insurance'
    ).first();

    // ── Plan detail elements ───────────────────────────────────────────────
    this.planPriceDisplay   = page.locator('[data-testid="insurance-price"], .insurance-price, .plan-price');
    this.planCoverageDetail = page.locator('[data-testid="coverage-detail"], .coverage-detail, .plan-benefit');
    this.viewDetailsLink    = page.locator('a:has-text("View Details"), button:has-text("View Details"), .view-details');
    this.termsLink          = page.locator('a:has-text("Terms"), a:has-text("Policy Wording"), [href*="terms"]').first();
    this.learnMoreBtn       = page.locator('a:has-text("Learn More"), button:has-text("Learn More")').first();

    // ── Coverage benefit items ─────────────────────────────────────────────
    this.medicalCoverageRow      = page.locator('[data-testid="medical"], :text("Medical")').first();
    this.tripCancellationRow     = page.locator('[data-testid="cancellation"], :text("Cancellation")').first();
    this.baggageLossRow          = page.locator('[data-testid="baggage"], :text("Baggage")').first();
    this.flightDelayRow          = page.locator('[data-testid="delay"], :text("Flight Delay")').first();
    this.personalAccidentRow     = page.locator('[data-testid="accident"], :text("Personal Accident")').first();
    this.emergencyEvacuationRow  = page.locator('[data-testid="evacuation"], :text("Evacuation")').first();

    // ── Action buttons ─────────────────────────────────────────────────────
    this.addInsuranceBtn = page.locator(
      'button:has-text("Add"), button:has-text("Select Plan"), [data-testid="add-insurance"]'
    ).first();

    this.continueBtn = page.locator(
      'button:has-text("Continue"), button:has-text("Proceed"), [data-testid="continue-btn"]'
    ).first();

    // ── Validation / error messages ────────────────────────────────────────
    this.errorMessages = page.locator('[class*="error"], [role="alert"], .alert-danger, .validation-error');
    this.successBadge  = page.locator('[class*="success"], .badge-success, [data-testid="insurance-added"]').first();

    // ── Order summary / price update ──────────────────────────────────────
    this.orderSummaryInsurance = page.locator(
      '[data-testid="order-insurance"], .order-summary .insurance, ' +
      '.booking-summary:has-text("Insurance")'
    ).first();

    this.totalPriceDisplay = page.locator(
      '[data-testid="total-price"], .total-price, .grand-total'
    ).first();
  }

  // ── State checks ───────────────────────────────────────────────────────

  async isInsuranceSectionVisible() {
    try {
      await this.insuranceSection.waitFor({ state: 'visible', timeout: 15_000 });
      return true;
    } catch { return false; }
  }

  async isNoCoverageOptionPresent() {
    return this.noCoverageOption.isVisible().catch(() => false);
  }

  // ── Interactions ───────────────────────────────────────────────────────

  async selectNoCoverage() {
    await this.noCoverageOption.click();
    await this.page.waitForTimeout(500);
  }

  async selectBasicPlan() {
    await this.basicPlanOption.waitFor({ state: 'visible', timeout: 10_000 });
    await this.basicPlanOption.click();
    await this.page.waitForTimeout(500);
  }

  async selectStandardPlan() {
    await this.standardPlanOption.waitFor({ state: 'visible', timeout: 10_000 });
    await this.standardPlanOption.click();
    await this.page.waitForTimeout(500);
  }

  async selectPremiumPlan() {
    await this.premiumPlanOption.waitFor({ state: 'visible', timeout: 10_000 });
    await this.premiumPlanOption.click();
    await this.page.waitForTimeout(500);
  }

  async clickAddInsurance() {
    const btnVisible = await this.addInsuranceBtn.isVisible().catch(() => false);
    if (btnVisible) await this.addInsuranceBtn.click();
    await this.page.waitForTimeout(1000);
  }

  async clickContinue() {
    await this.continueBtn.click();
    await this.page.waitForTimeout(2000);
  }

  async clickViewDetails() {
    await this.viewDetailsLink.first().click();
    await this.page.waitForTimeout(1000);
  }

  // ── Data retrieval ─────────────────────────────────────────────────────

  async getInsurancePrices() {
    const prices = [];
    const count = await this.planPriceDisplay.count();
    for (let i = 0; i < count; i++) {
      prices.push((await this.planPriceDisplay.nth(i).textContent() || '').trim());
    }
    return prices;
  }

  async getTotalPrice() {
    return (await this.totalPriceDisplay.textContent() || '').trim();
  }

  async hasVisibleErrors() {
    const count = await this.errorMessages.count();
    for (let i = 0; i < count; i++) {
      if (await this.errorMessages.nth(i).isVisible()) return true;
    }
    return false;
  }
}

module.exports = { TravelInsurancePage };
