# AirAsia Travel Insurance – Automation Test Suite

**Assessment:** Automation Test Engineer – Allianz Technology (via Times Management Consultancy)  
**Author:** Hazim | QA / Automation Test Engineer  
**Framework:** Playwright (JavaScript) + Allure Reports + Page Object Model

---

## 📋 Overview

This repository contains a test automation framework for **Airlines Integrated Travel Insurance Testing**, targeting the AirAsia flight booking portal (`airasia.com`).

The mission is to ensure the travel insurance plan is working correctly when a customer books a flight from the AirAsia Airline Tickets Portal.

---

## 📁 Folder Structure

```
automation-script/
├── pages/                         # Page Object Model (POM)
│   ├── BasePage.js                # Base class – shared helpers
│   ├── FlightSearchPage.js        # Flight search / home page
│   ├── FlightSelectionPage.js     # Flight results & selection
│   ├── TravelInsurancePage.js     # ★ Travel Insurance add-on page (primary UUT)
│   └── PassengerDetailsPage.js    # Passenger info form
├── test-data/
│   └── travelInsuranceData.js     # Flight routes, passenger data, plan expectations
├── tests/
│   └── travelInsurance.spec.js    # 16 test cases across 5 test suites
├── utils/
│   └── helpers.js                 # Currency parser, date utilities
├── reports/
│   └── screenshots/               # Auto-captured failure screenshots
├── playwright.config.js           # Multi-browser + Allure reporter config
└── package.json                   # npm scripts
```

---

## 🧪 Test Suites

| Suite | Focus                          | Test Cases     |
|-------|--------------------------------|----------------|
| 1     | Navigation & Page Load         | TC-INS-001 to 003 |
| 2     | Insurance Plan Selection       | TC-INS-004 to 009 |
| 3     | Order Summary & Price Impact   | TC-INS-010 to 011 |
| 4     | Coverage Details & Policy Info | TC-INS-012 to 014 |
| 5     | Responsive & UI Validation     | TC-INS-015 to 016 |

---

## ⚙️ Prerequisites

| Tool     | Version  | Notes                            |
|----------|----------|----------------------------------|
| Node.js  | ≥ 18.x   | [nodejs.org](https://nodejs.org) |
| npm      | ≥ 9.x    | Bundled with Node                |
| Java 11+ | Optional | Required for Allure HTML report  |

---

## 🚀 Setup & Installation

```bash
# 1. Clone this repository
git clone https://github.com/YOUR_USERNAME/allianz-airasia-travel-insurance.git
cd allianz-airasia-travel-insurance/automation-script

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium firefox webkit
```

---

## ▶️ Running Tests

```bash
# Run all tests (headless)
npm test

# Run with visible browser
npm run test:headed

# Run specific suite
npm run test:suite2

# Run on Chrome only
npm run test:chrome

# Run on mobile viewport
npm run test:mobile

# Debug mode (step through)
npm run test:debug
```

---

## 📊 Reports

### Playwright HTML Report
```bash
npm test
npm run report:html
```

### Allure Report (requires Java 11+)
```bash
npm test
npm run allure:generate
npm run allure:open
```

---

## 🏗️ Why Playwright?

1. **Multi-browser out of the box** – Chromium, Firefox, WebKit (Safari) from one config
2. **Auto-wait** – no explicit waits for most interactions, reducing flakiness
3. **Network interception** – can mock/stub insurance API responses for isolated testing
4. **Parallel execution** – speeds up regression suite
5. **Built-in tracing** – timeline + screenshots + network logs on failure
6. **Mobile emulation** – validates AirAsia mobile responsiveness without a real device
7. **Allure + HTML reporters** – dual reporting satisfies both dev teams and managers

---

## 📝 Written Assessment Answers

See the companion document: `Item2-TestCases-WrittenAnswers.docx`

---

## 📬 Contact

**Muhammad Hazim bin Abdul Salam**  
QA / Automation Test Engineer  
Selangor, Malaysia
