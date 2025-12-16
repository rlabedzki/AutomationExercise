# AutomationExercise – E2E Test Suite

End-to-end tests for a sample e-commerce application https://automationexercise.com

Built with **TypeScript + Playwright**, focused on real user flows rather than synthetic UI checks.

---

## Scope & Testing Strategy

This project validates core business-critical paths of an e-commerce platform:

- **Product discovery** (listing, search, category navigation)
- **Cart management** (add, remove & quantity)
- **User registration, login, and session persistence**
- **Basic negative scenarios** (e.g., duplicate email registration, empty search results)

The goal is **signal over coverage** — testing what actually matters for a user, not every DOM node.

---

## Architecture & Test Design

- **Page Object Model (POM)** used for maintainability and reuse  
  - `ProductsPage.ts`, `ProductDetailsPage.ts`, `CartPage.ts`, `AuthPage.ts`, `AccountDetailsForm.ts`, `CartModal.ts`, `HomePage.ts`
- **Selectors centralized** in page objects to reduce brittleness
- **API helpers** (`createUserViaApi`) used to prepare test data quickly and reliably
- **Assertions focus** on state changes rather than static text presence
- **Explicit waits avoided** in favor of Playwright’s auto-waiting and robust locators
- **Tests split by user intent** rather than page or implementation details

---

## Test Structure

- `productDiscovery.spec.ts` – browsing, searching, filtering, and category verification  
- `cart.spec.ts` – adding/removing products, verifying cart totals and item details  
- `registration.spec.ts` – user registration flows, success and failure paths  
- `loginSession.spec.ts` – login, session persistence, logout  

---

## Browsers

Tests are executed against:

- Chromium  
- Firefox  
- WebKit  

---

## Running Tests

**Install dependencies**
npm install
**Run all tests**
npx playwright test
**Run a single test or debug**
npx playwright test --debug
npx playwright test products.spec.ts

---

## Requirements
• 	Node.js 18+
• 	Playwright 1.40+ (or latest)
• 	Internet access to https://automationexercise.com