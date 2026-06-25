/**
 * PassengerDetailsPage.js
 * Page Object for the passenger details / traveller info step.
 */
const { BasePage } = require('./BasePage');

class PassengerDetailsPage extends BasePage {
  constructor(page) {
    super(page);

    // ── Passenger form fields (first adult) ───────────────────────────────
    this.titleDropdown    = page.locator('select[name*="title"], [data-testid="pax-title"]').first();
    this.firstNameInput   = page.locator('input[name*="firstName"], input[placeholder*="First Name" i]').first();
    this.lastNameInput    = page.locator('input[name*="lastName"], input[placeholder*="Last Name" i]').first();
    this.dobInput         = page.locator('input[name*="dob"], input[type="date"], input[placeholder*="Date of Birth" i]').first();
    this.nationalityDropdown = page.locator('select[name*="nationality"], [data-testid="nationality"]').first();
    this.passportInput    = page.locator('input[name*="passport"], input[placeholder*="Passport" i]').first();
    this.emailInput       = page.locator('input[type="email"], input[name*="email"]').first();
    this.phoneInput       = page.locator('input[type="tel"], input[name*="phone"], input[name*="mobile"]').first();

    // ── Contact info ──────────────────────────────────────────────────────
    this.countryCodeDropdown = page.locator('select[name*="countryCode"]').first();

    // ── Continue / Next ───────────────────────────────────────────────────
    this.continueBtn = page.locator(
      'button:has-text("Continue"), button:has-text("Proceed"), [data-testid="continue-btn"]'
    ).first();

    // ── Validation ────────────────────────────────────────────────────────
    this.errorMessages = page.locator('[class*="error"], [role="alert"], .field-error');
  }

  async fillPassengerDetails(passenger) {
    const { title, firstName, lastName, dob, nationality, passport, email, phone } = passenger;

    if (title) {
      await this.titleDropdown.selectOption({ label: title }).catch(() => {});
    }
    await this.firstNameInput.fill(firstName || '');
    await this.lastNameInput.fill(lastName || '');
    if (dob) await this.dobInput.fill(dob).catch(() => {});
    if (nationality) await this.nationalityDropdown.selectOption({ label: nationality }).catch(() => {});
    if (passport) await this.passportInput.fill(passport).catch(() => {});
    if (email) await this.emailInput.fill(email).catch(() => {});
    if (phone) await this.phoneInput.fill(phone).catch(() => {});
  }

  async clickContinue() {
    await this.continueBtn.click();
    await this.page.waitForTimeout(2000);
  }

  async hasErrors() {
    const count = await this.errorMessages.count();
    for (let i = 0; i < count; i++) {
      if (await this.errorMessages.nth(i).isVisible()) return true;
    }
    return false;
  }
}

module.exports = { PassengerDetailsPage };
