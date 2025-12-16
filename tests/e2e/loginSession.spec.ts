import { test } from '@playwright/test';
import { createUserViaApi, TestUser } from '../../utils/apiUtils';
import { handleCookies } from '../../utils/pageUtils';
import { AuthPage } from '../../pages/AuthPage';
import { HomePage } from '../../pages/HomePage';

test('User can login, persist session and logout', async ({ page }) => {
  const home = new HomePage(page);
  const auth = new AuthPage(page);
  
  // -- create user via API --
  const user: TestUser = await createUserViaApi();

  // -- navigate to right page --
  await page.goto('/');
  await handleCookies(page);
  
  // -- login --
  await auth.login(user.email, user.password);

  // -- verify logged in --
  await home.expectLoggedIn(user.name);

  // -- session persistence --
  await page.reload();
  await home.expectLoggedIn(user.name);

  // 6. Logout
  await home.logout();
});
