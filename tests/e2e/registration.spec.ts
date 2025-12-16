import { test, expect } from '@playwright/test';
import { createUser } from '../../utils/userFactory';
import { createUserViaApi, TestUser } from '../../utils/apiUtils';
import { handleCookies } from '../../utils/pageUtils';
import { AuthPage } from '../../pages/AuthPage';
import { AccountDetailsForm } from '../../pages/AccountDetailsForm';
import { HomePage } from '../../pages/HomePage';

test.describe('User Registration', () => {
  let auth: AuthPage;
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await handleCookies(page);
    auth = new AuthPage(page);
    home = new HomePage(page);
    await auth.openLogin();
  });

  test('User can register with valid data', async ({ page }) => {
    
    const form = new AccountDetailsForm(page);
   
    // -- generate user data ---
    const user = createUser();

    // --- signup step 1 ---
    await auth.expectSignupStep1();
    await auth.startSignup(user.name, user.email)

    // --- signup step 2 ---
    await form.expectSignupStep2()

    await form.fill({
      password: user.password,
      birthDay: '10',
      birthMonth: '5',
      birthYear: '1990',
      firstName: 'Test',
      lastName: 'User',
      address: 'Test Street 1',
      country: 'Canada',
      state: 'Ontario',
      city: 'Toronto',
      zipCode: '12345',
      mobile: '1234567890',
    });

    await form.submitCreateAccount();

    // --- account created ---
    await form.expectAccountCreated();
    await form.continueAfterAccountCreation();

    // -- UI and cookie checks for logged in state on home page ---
    // -- intentional generic cookie check to avoid flakiness due to cookie changes ---
    await home.expectLoggedIn(user.name);
    const cookies = await page.context().cookies();
    expect(cookies.length).toBeGreaterThan(0);
  });

  test('Registration fails with existing email', async ({ page }) => {
    // -- create user via API to ensure email exists ---
    const user: TestUser = await createUserViaApi();

    await auth.expectSignupStep1();
    await auth.startSignup('AnyName', user.email)

    // --- verify error message on UI, explanation in NOTES.md ---
    await expect(
      page.getByText(/email address.*exist/i)
    ).toBeVisible();

    await home.expectNotLoggedIn();
  });
});