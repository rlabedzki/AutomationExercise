import { Page, expect, Locator } from '@playwright/test';

export type AccountDetails = {
  password: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipCode: string;
  mobile: string;
};

export class AccountDetailsForm {
  genderMale: Locator;
  passwordInput: Locator;
  daySelect: Locator;
  monthSelect: Locator;
  yearSelect: Locator;
  firstName: Locator;
  lastName: Locator;
  address: Locator;
  countrySelect: Locator;
  state: Locator;
  city: Locator;
  zipCode: Locator;
  mobile: Locator;
  // --- signup step 2 locators ---
  accountInfoHeader: Locator;
  createAccountButton: Locator;
  continueButton: Locator;
  // -- created --
  accountCreatedHeader: Locator;

  constructor(private page: Page) {
    // --- form fields ---
    this.genderMale = page.locator('#id_gender1');
    this.passwordInput = page.locator('#password');
    this.daySelect = page.locator('#days');
    this.monthSelect = page.locator('#months');
    this.yearSelect = page.locator('#years');
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address1');
    this.countrySelect = page.locator('#country');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.zipCode = page.locator('#zipcode');
    this.mobile = page.locator('#mobile_number');

    // --- signup step 2 locators ---
    this.accountInfoHeader = page.getByText('Enter Account Information');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');

    // -- created --
    this.accountCreatedHeader = page.locator('h2[data-qa="account-created"]');
  }

  async fill(details: AccountDetails) {
    await this.genderMale.check();
    await this.passwordInput.fill(details.password);

    await this.daySelect.selectOption(details.birthDay);
    await this.monthSelect.selectOption(details.birthMonth);
    await this.yearSelect.selectOption(details.birthYear);

    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.address.fill(details.address);
    await this.countrySelect.selectOption(details.country);
    await this.state.fill(details.state);
    await this.city.fill(details.city);
    await this.zipCode.fill(details.zipCode);
    await this.mobile.fill(details.mobile);
  }

  async expectSignupStep2() {
    await expect(this.accountInfoHeader).toBeVisible();
  }

  async submitCreateAccount() {
    await this.createAccountButton.click();
  }

  async continueAfterAccountCreation() {
    await this.continueButton.click();
  }

  async expectAccountCreated() {
    await expect(this.accountCreatedHeader).toBeVisible();
  }
}