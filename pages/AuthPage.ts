import { Page, expect, Locator } from '@playwright/test';

export class AuthPage {
    loginLink: Locator;
    logoutLink: Locator;
    signupHeader: Locator;
    signupName: Locator;
    signupEmail: Locator;
    signupButton: Locator;
    continueButton: Locator;
    loginEmail: Locator;
    loginPassword: Locator;
    loginButton: Locator;

  constructor(private page: Page) {
    // --- navigation ---
    this.loginLink = this.page.locator('a[href="/login"]');
    this.logoutLink = this.page.locator('a[href="/logout"]');

    // --- locators ---
    this.signupHeader = this.page.getByText('New User Signup!');
    this.signupName = this.page.locator('input[data-qa="signup-name"]');
    this.signupEmail = this.page.locator('input[data-qa="signup-email"]');
    this.signupButton = this.page.locator('button[data-qa="signup-button"]');
    this.continueButton = this.page.locator('a[data-qa="continue-button"]');
    this.loginEmail = this.page.locator('input[data-qa="login-email"]');
    this.loginPassword = this.page.locator('input[data-qa="login-password"]');
    this.loginButton = this.page.locator('button[data-qa="login-button"]'); 
  }

  // ---------- actions ----------

  async openLogin() {
    await this.loginLink.click();
  }

  async expectSignupStep1() {
    await expect(this.signupHeader).toBeVisible();
  }

  async startSignup(name: string, email: string) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }

  async continueAfterAccountCreation() {
    await this.continueButton.click();
  }

  async login(email: string, password: string) {
    await this.openLogin();
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

}
