import { expect, type Locator, type Page } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { byButton, byLabel, byOption, byText, xpath } from '../util/xpath-locators';
import { SignInFunctions } from '../functions/SignInFunctions';
import { uiConfig } from '../utils/ConfigReader';

const imageDirectory = fileURLToPath(new URL('../images/', import.meta.url));

/** Page actions for the My Profile form described in Updated myprofile.xlsx. */
export class ProfilePage {
  constructor(private readonly page: Page) {}

  field(label: RegExp): Locator {
    return byLabel(this.page, label).first();
  }

  async value(label: RegExp): Promise<string> {
    return this.field(label).inputValue();
  }

  async isReadOnlyOrDisabled(label: RegExp): Promise<boolean> {
    return this.field(label).evaluate((element) => {
      const input = element as HTMLInputElement;
      return input.readOnly || input.disabled;
    });
  }

  async open(): Promise<void> {
    const email = uiConfig.email();
    const password = uiConfig.password();
    if (!email || !password) {
      throw new Error('Set PROFILE_EMAIL and PROFILE_PASSWORD in .env to run UI tests.');
    }

    await new SignInFunctions(this.page).signInUsingCredentials(email, password);
    const profileLink = this.page.getByRole('link', { name: /my profile|profile/i }).first();
    await expect(profileLink).toBeVisible({ timeout: 20_000 });
    await profileLink.click();
    await expect(byButton(this.page, /save changes/i)).toBeVisible({ timeout: 20_000 });
  }

  async chooseRole(role: 'seeker' | 'professional' | 'both'): Promise<void> {
    const roleField = this.field(/role/i);
    if (await roleField.count()) {
      if (await roleField.evaluate((el) => el.tagName.toLowerCase() === 'select')) {
        const label = role === 'professional' ? 'Professional' : role[0]!.toUpperCase() + role.slice(1);
        await roleField.selectOption({ label });
      } else {
        await roleField.click();
        await byOption(this.page, new RegExp(role, 'i')).click();
      }
    }
  }

  async fill(label: RegExp, value: string): Promise<void> {
    await this.field(label).fill(value);
  }

  async select(label: RegExp, value: string): Promise<void> {
    const control = this.field(label);
    if (await control.evaluate((el) => el.tagName.toLowerCase() === 'select').catch(() => false)) {
      const optionValue = await control.evaluate((element, requested) => {
        const option = Array.from((element as HTMLSelectElement).options).find((item) =>
          item.value.toLocaleLowerCase() === requested.toLocaleLowerCase()
          || item.label.trim().toLocaleLowerCase() === requested.trim().toLocaleLowerCase()
        );
        return option?.value;
      }, value);
      if (optionValue === undefined) throw new Error(`Option '${value}' was not found for ${label}`);
      await control.selectOption({ value: optionValue });
    } else {
      await control.click();
      await byOption(this.page, new RegExp(`^${value}$`, 'i')).click();
    }
  }

  async upload(label: RegExp, fileName: string): Promise<void> {
    const input = /profile picture|photo/i.test(label.source)
      ? xpath(this.page, "input[@type='file']").first()
      : this.field(label);
    await input.setInputFiles(path.join(imageDirectory, fileName));
  }

  async chooseProfilePicture(fileName: string): Promise<boolean> {
    await this.upload(/profile picture|photo/i, fileName);
    return this.confirmProfilePictureCropIfPresent();
  }

  async confirmProfilePictureCropIfPresent(timeout = 15_000): Promise<boolean> {
    const confirmCrop = this.page.getByRole('button', { name: /use this crop/i });
    await confirmCrop.waitFor({ state: 'visible', timeout }).catch(() => undefined);
    if (await confirmCrop.isVisible()) {
      await confirmCrop.click();
      try {
        await confirmCrop.waitFor({ state: 'hidden', timeout: 5_000 });
      } catch {
        await confirmCrop.click();
        await confirmCrop.waitFor({ state: 'hidden', timeout: 5_000 });
      }
      return true;
    }
    return false;
  }

  async uploadProfilePicture(): Promise<void> {
    const upload = byButton(this.page, /upload photo/i);
    await upload.waitFor({ state: 'visible' });
    await upload.click();
  }

  async save(): Promise<void> {
    await byButton(this.page, /save changes/i).click();
  }

  async expectMessage(message: RegExp): Promise<void> {
    await expect(byText(this.page, message).first()).toBeVisible();
  }

  async addSpecialty(category: string, subcategory: string): Promise<void> {
    await this.select(/category/i, category);
    await this.select(/sub.?category/i, subcategory);
    const addButton = byButton(this.page, /add specialty|add category|add/i).last();
    if (await addButton.isVisible().catch(() => false)) await addButton.click();
  }

  async addWork(preferred = false, title = 'Plumbing Renovation', description = 'Fixed pipes and tiles', imageName = 'image02.jpeg'): Promise<Locator> {
    const heading = preferred ? /preferred two works|preferred work/i : /work experience|my works|works/i;
    const section = byText(this.page, heading).first().locator('xpath=..');
    const add = section.locator('xpath=.//button[contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "add work")]');
    await add.click();
    const card = byText(this.page, /work\s*1/i).last().locator('xpath=..');
    const titleField = card.locator('xpath=.//label[contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "title")]/following::input[1]');
    const descriptionField = card.locator('xpath=.//label[contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "description")]/following::textarea[1]');
    await titleField.fill(title);
    await descriptionField.fill(description);
    const fileInput = card.locator('xpath=.//input[@type="file"]').first();
    if (await fileInput.count()) await fileInput.setInputFiles(path.join(imageDirectory, imageName));
    return card;
  }

  static asset(name: string): string {
    return path.join(imageDirectory, name);
  }
}
