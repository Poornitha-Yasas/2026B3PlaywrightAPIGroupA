import type { Page } from '@playwright/test';
import type { ProfileTestData } from '../models/TestData';
import { ProfilePage } from '../pages/profile.page';

export class MyProfileFunctions {
  readonly pageObject: ProfilePage;

  constructor(page: Page) {
    this.pageObject = new ProfilePage(page);
  }

  async open(): Promise<void> {
    await this.pageObject.open();
  }

  async updateSeekerProfile(data: ProfileTestData): Promise<void> {
    await this.pageObject.chooseRole((data.role ?? 'seeker') as 'seeker' | 'professional' | 'both');
    if (typeof data.displayName === 'string') await this.pageObject.fill(/display\s*name/i, data.displayName);
    if (typeof data.profileImage === 'string') await this.pageObject.chooseProfilePicture(data.profileImage.split(/[\\/]/).at(-1)!);
    if (typeof data.gender === 'string') await this.pageObject.select(/gender/i, data.gender);
    if (typeof data.countryCode === 'string') await this.pageObject.fill(/country code/i, data.countryCode);
    if (typeof data.city === 'string') await this.pageObject.fill(/^city$/i, data.city);
    if (typeof data.bio === 'string') await this.pageObject.fill(/bio/i, data.bio);
    await this.pageObject.save();
  }
}
