import { expect, test } from '../../../src/core/UiTest';
import { SignInFunctions } from '../../../src/functions/SignInFunctions';

test('TC-001 signs in with valid credentials', async ({ page }) => {
  await new SignInFunctions(page).signInUsingCredentials();
  await expect(page).not.toHaveURL(/\/signin$/);
});
