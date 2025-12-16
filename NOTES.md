# Notes – AutomationExercise E2E Suite

## User Management

- **Login tests** always create a new user via API because this is a public demo site; we cannot rely on user retention.  
- **Registration with existing email** first creates a user to ensure uniqueness and avoid collisions.  
- Users are generated with **timestamps** to guarantee unique email addresses for each test run.  
- **API-based registration** is not tested because the site only exposes HTML forms for account creation.

## Cart & Product Flows

- Coupon code tests are **not implemented** – the demo store does not support coupons.  
- Filters that rely on ranges (e.g., price sliders) are **not tested** – feature not available in the demo.

## General Testing Notes

- Tests focus on **real user flows** and **critical paths** rather than edge cases or UI-only checks.  
- Reusable **Page Object Models** are used for maintainability.  
- Network-level validation is not possible as responses are HTML forms; tests are validated through UI feedback.
