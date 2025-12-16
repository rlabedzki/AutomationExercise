import { Page } from '@playwright/test';

export async function handleCookies(page: Page) {
  const consent = page.locator('button.fc-cta-consent');
  if (await consent.isVisible()) {
    await consent.click();
  }
}