/**
 * helpers.js
 * Shared utility functions for the Allianz/AirAsia automation framework.
 */

/** Parse a currency string like "RM 1,234.50" → 1234.50 */
function parseCurrency(text) {
  return parseFloat((text || '').replace(/[^0-9.]/g, '')) || 0;
}

/** Format a date as YYYY-MM-DD for N days from today */
function futureDateStr(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().split('T')[0];
}

/** Generate a timestamp string for filenames */
function timestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

/** Wait helper – use sparingly, prefer Playwright waitFor* */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = { parseCurrency, futureDateStr, timestamp, sleep };
