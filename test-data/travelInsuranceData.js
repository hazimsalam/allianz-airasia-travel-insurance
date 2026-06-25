/**
 * travelInsuranceData.js
 * Test data for AirAsia Travel Insurance integration tests.
 * Externalised for data-driven testing and easy maintenance.
 *
 * Author  : Hazim – Allianz Technology Assessment
 */

const FLIGHT_ROUTES = {
  DOMESTIC: {
    origin:      { code: 'KUL', label: 'Kuala Lumpur' },
    destination: { code: 'KCH', label: 'Kuching' },
    departureDaysFromToday: 30,
    returnDaysFromToday: 37,
    tripType: 'one-way',
  },
  INTERNATIONAL: {
    origin:      { code: 'KUL', label: 'Kuala Lumpur' },
    destination: { code: 'SIN', label: 'Singapore' },
    departureDaysFromToday: 30,
    returnDaysFromToday: 37,
    tripType: 'one-way',
  },
  LONG_HAUL: {
    origin:      { code: 'KUL', label: 'Kuala Lumpur' },
    destination: { code: 'LHR', label: 'London' },
    departureDaysFromToday: 60,
    tripType: 'one-way',
  },
};

const PASSENGER_VALID = {
  title:       'Mr',
  firstName:   'Ahmad',
  lastName:    'Hazim',
  dob:         '1990-06-15',
  nationality: 'Malaysian',
  passport:    'A12345678',
  email:       'ahmad.hazim@testmail.com',
  phone:       '0123456789',
};

const PASSENGER_CHILD = {
  title:       'Mstr',
  firstName:   'Dani',
  lastName:    'Hazim',
  dob:         '2018-01-20',
  nationality: 'Malaysian',
};

const PASSENGER_INFANT = {
  title:       'Miss',
  firstName:   'Aisha',
  lastName:    'Hazim',
  dob:         '2023-03-10',
  nationality: 'Malaysian',
};

const INSURANCE_PLANS = {
  NONE:     'no-coverage',
  BASIC:    'basic',
  STANDARD: 'standard',
  PREMIUM:  'premium',
};

// Expected benefits by plan (reference for assertion)
const EXPECTED_BENEFITS = {
  basic: {
    medicalCoverage:     'RM 100,000',
    tripCancellation:    'RM 5,000',
    baggageLoss:         'RM 1,000',
    flightDelay:         'RM 200',
    personalAccident:    'RM 50,000',
  },
  standard: {
    medicalCoverage:     'RM 250,000',
    tripCancellation:    'RM 10,000',
    baggageLoss:         'RM 3,000',
    flightDelay:         'RM 400',
    personalAccident:    'RM 100,000',
  },
  premium: {
    medicalCoverage:     'RM 500,000',
    tripCancellation:    'RM 15,000',
    baggageLoss:         'RM 5,000',
    flightDelay:         'RM 600',
    personalAccident:    'RM 200,000',
  },
};

module.exports = {
  FLIGHT_ROUTES,
  PASSENGER_VALID,
  PASSENGER_CHILD,
  PASSENGER_INFANT,
  INSURANCE_PLANS,
  EXPECTED_BENEFITS,
};
