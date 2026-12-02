import { HomePage } from '../pages/HomePage';
import { SignInPage } from '../pages/SignInPage';
import type { Page } from '@playwright/test';
import { NavigationFunctions } from './NavigationFunctions';

export class SignInFunctions {
  private readonly signInPage: SignInPage;
  private readonly homePage: HomePage;

  constructor(private readonly page: Page) {
    this.signInPage = new SignInPage(page);
    this.homePage = new HomePage(page);
  }

  async signInUsingCredentials(email?: string, password?: string): Promise<HomePage> {
    await new NavigationFunctions(this.page).navigateToSignInPage();
    await this.signInPage.signIn(email, password);
    await this.homePage.waitUntilLoaded();
    return this.homePage;
  }
}
