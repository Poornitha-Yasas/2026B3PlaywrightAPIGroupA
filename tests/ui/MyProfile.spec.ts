import { expect, type Locator, type Page } from '@playwright/test';
import { test } from '../../src/core/UiTest';
import type { ProfileTestData } from '../../src/models/TestData';
import { getTestDataListById } from '../../src/utils/JsonHandler';
import { geocodePlace } from '../../src/utils/Geocoder';
import { ProfilePage } from '../../src/pages/profile.page';
import { byButton, byLabel, byText, xpath } from '../../src/util/xpath-locators';

const dataFile = 'src/data/myprofile-test-data.json';
const caseData = (id: string, index = 0): ProfileTestData => {
  const rows = getTestDataListById<ProfileTestData>(dataFile, id);
  const row = rows[index];
  if (!row) throw new Error(`No data row ${index + 1} was found for ${id}`);
  return row;
};
const text = (data: ProfileTestData, key: string, fallback = ''): string => {
  const value = data[key];
  return value === undefined || value === null ? fallback : String(value);
};
const number = (data: ProfileTestData, key: string, fallback = 0): number => {
  const value = data[key];
  return typeof value === 'number' ? value : fallback;
};
const assetName = (value: string): string => value.split(/[\\/]/).at(-1) ?? value;
const workSection = (page: Page, section: 'My last two works' | 'My preferred two works'): Locator =>
  xpath(page, `//label[normalize-space()='${section}']/following-sibling::div`);
const cardsIn = (section: Locator): Locator =>
  section.locator("xpath=.//div[contains(concat(' ',normalize-space(@class),' '),' work-item-card ')]");
const handleAgreementIfShown = async (page: Page): Promise<void> => {
  const agreement = xpath(page, "//div[@role='dialog' and @aria-label='Registration agreement']");
  await agreement.waitFor({ state: 'visible', timeout: 2_000 }).catch(() => undefined);
  if (await agreement.isVisible().catch(() => false)) {
    await xpath(page, "//input[@type='checkbox' and @name='seeker_terms']").check();
    await xpath(page, "//input[@type='checkbox' and @name='professional_terms']").check();
    await byButton(page, /i agree and continue/i).click();
  }
};

test.describe('My Profile - seeker profile', () => {
  test('TC_001 saves valid seeker profile details', async ({ profilePage, page }) => {
    const data = caseData('TC_001');
    await profilePage.chooseRole('seeker');
    await profilePage.fill(/display\s*name/i, text(data, 'displayName'));
    await profilePage.select(/gender/i, text(data, 'gender'));
    await profilePage.fill(/country code/i, text(data, 'countryCode'));
    await profilePage.fill(/^city$/i, text(data, 'city'));
    await profilePage.fill(/bio/i, text(data, 'bio'));
    await profilePage.save();
    await profilePage.expectMessage(/profile updated/i);
    await page.reload();
    await expect(profilePage.field(/display\s*name/i)).toHaveValue(text(data, 'displayName'));
    await expect(profilePage.field(/gender/i)).toHaveValue(text(data, 'gender'));
    await expect(profilePage.field(/country code/i)).toHaveValue(text(data, 'countryCode'));
    await expect(profilePage.field(/^city$/i)).toHaveValue(text(data, 'city'));
    await expect(profilePage.field(/bio/i)).toHaveValue(text(data, 'bio'));
  });

  test('TC_002 keeps account email read-only', async ({ profilePage }) => {
    await profilePage.chooseRole('seeker');
    const email = profilePage.field(/email/i);
    await expect(email).toBeVisible();
    expect(await profilePage.isReadOnlyOrDisabled(/email/i)).toBe(true);
  });

  test('TC_003 uploads a valid profile photo', async ({ profilePage, page }) => {
    const data = caseData('TC_003');
    await profilePage.chooseRole('seeker');
    await profilePage.chooseProfilePicture(assetName(text(data, 'profileImage')));
    await profilePage.uploadProfilePicture();
    await profilePage.expectMessage(/profile picture updated/i);
  });

  test('TC_004 rejects a profile photo larger than 3 MB', async ({ profilePage, page }) => {
    const data = caseData('TC_004');
    await profilePage.chooseRole('seeker');
    const profileImage = page.locator('img[alt="Profile"]').last();
    const originalImageSrc = await profileImage.getAttribute('src');
    expect(originalImageSrc, 'The current profile photo should have a source URL').toBeTruthy();

    const previewShown = await profilePage.chooseProfilePicture(assetName(text(data, 'profileImage')));
    console.log(`[TC_004] Local image preview shown after selection: ${previewShown}`);

    const upload = byButton(page, /upload photo/i);
    await upload.waitFor({ state: 'visible' });
    const uploadResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me/avatar' && request.method() === 'POST';
    });
    await upload.click();
    const uploadResponse = await uploadResponsePromise;
    const explicitSizeError = byText(page, /too large|exceed|size.{0,12}limit|limit.{0,12}size|3\s*mb/i).first();
    const uploadError = byText(page, /failed to upload avatar|too large|exceed|size.{0,12}limit|limit.{0,12}size|3\s*mb/i).first();
    await expect(uploadError).toBeVisible();
    const sizeLimitMessageShown = await explicitSizeError
      .waitFor({ state: 'visible', timeout: 5_000 })
      .then(() => true)
      .catch(() => false);
    console.log(`[TC_004] File-size-limit message displayed: ${sizeLimitMessageShown}`);
    console.log(`[TC_004] Avatar upload response: HTTP ${uploadResponse.status()}`);
    expect(uploadResponse.status(), 'The oversized avatar should be rejected as too large').toBe(413);

    await page.reload();
    await expect(profileImage).toHaveAttribute('src', originalImageSrc!);
    console.log('[TC_004] Original profile photo retained after refresh: true');
    expect(sizeLimitMessageShown, 'Expected an error message explaining that the file exceeds the size limit').toBe(true);
  });

  test('TC_005 rejects a non-image profile photo', async ({ profilePage, page }) => {
    const data = caseData('TC_005');
    await profilePage.chooseRole('seeker');
    await profilePage.upload(/profile picture|photo/i, assetName(text(data, 'profileImage')));
    const confirmCrop = page.getByRole('button', { name: /use this crop/i });
    await confirmCrop.waitFor({ state: 'visible', timeout: 3_000 }).catch(() => undefined);
    if (await confirmCrop.isVisible()) await confirmCrop.click();
    await expect(
      byText(page, /could not load image|invalid.*format/i).first(),
      'The non-image file should display an image-format error',
    ).toBeVisible({ timeout: 5_000 });
  });

  test('TC_006 requires a display name', async ({ profilePage }) => {
    await profilePage.chooseRole('seeker');
    const displayName = profilePage.field(/display\s*name/i);
    await displayName.fill('');
    await profilePage.save();
    expect(await displayName.evaluate((element) => (element as HTMLInputElement).validity.valueMissing)).toBe(true);
  });

  test('TC_007 validates country code characters', async ({ profilePage, page }) => {
    await profilePage.chooseRole('seeker');
    await profilePage.fill(/country code/i, text(caseData('TC_007'), 'countryCode', 'ABCD'));
    await profilePage.save();
    const genericObjectError = page.getByText('[object Object]', { exact: true });
    console.log(`[TC_007] Generic [object Object] error displayed: ${await genericObjectError.isVisible().catch(() => false)}`);
    const countryCodeError = page.getByText(
      /(?:country.{0,40}(?:invalid|format|length|character|letter|alpha|2|two|must)|(?:invalid|format|length|character|letter|alpha|2|two|must).{0,40}country)/i,
    ).first();
    await expect(countryCodeError, 'An invalid country code should show a country-code-specific format error').toBeVisible();
    await expect(countryCodeError).not.toHaveText(/^\s*\[object Object\]\s*$/i);
  });

  test('TC_008 validates city format', async ({ profilePage, page }) => {
    await profilePage.chooseRole('seeker');
    const city = profilePage.field(/^city$/i);
    const originalCity = await city.inputValue();
    const invalidCity = text(caseData('TC_008'), 'city', '15000');
    await city.fill(invalidCity);
    await profilePage.save();
    const genericObjectError = page.getByText('[object Object]', { exact: true });
    console.log(`[TC_008] Generic [object Object] error displayed: ${await genericObjectError.isVisible().catch(() => false)}`);
    const profileUpdatedMessage = page.getByText(/^profile updated\.?$/i).first();
    const cityFormatError = page.getByText(
      /(?:city.{0,40}(?:invalid|format|alphabet|letter|character|numeric|number|must)|(?:invalid|format|alphabet|letter|character|numeric|number|must).{0,40}city)/i,
    ).first();
    const [profileUpdatedShown, formatErrorShown] = await Promise.all([
      profileUpdatedMessage.waitFor({ state: 'visible', timeout: 5_000 }).then(() => true).catch(() => false),
      cityFormatError.waitFor({ state: 'visible', timeout: 5_000 }).then(() => true).catch(() => false),
    ]);
    console.log(`[TC_008] Success message displayed for invalid city: ${profileUpdatedShown}`);
    console.log(`[TC_008] City-format error displayed: ${formatErrorShown}`);

    await page.reload();
    const savedCity = await profilePage.value(/^city$/i);
    console.log(`[TC_008] City after refresh: '${savedCity}' (before test: '${originalCity}')`);
    expect.soft(formatErrorShown, 'The invalid city should show a city-format validation message').toBe(true);
    expect.soft(profileUpdatedShown, 'An invalid city must not show a successful profile update message').toBe(false);
    expect.soft(savedCity, 'The invalid city must not be saved').not.toBe(invalidCity);
    expect.soft(savedCity, 'The invalid city must not replace the saved city').toBe(originalCity);
  });

  test('TC_009 enforces the 500-character bio limit', async ({ profilePage, page }) => {
    await profilePage.chooseRole('seeker');
    const bio = profilePage.field(/bio/i);
    const data = caseData('TC_009');
    const limit = number(data, 'bioMaxLength', 500);
    const attemptedBio = text(data, 'bioTestValue');
    expect(attemptedBio.length).toBe(number(data, 'bioTestLength', attemptedBio.length));
    expect(attemptedBio.length).toBeGreaterThan(limit);

    await bio.fill(attemptedBio);
    const enteredBio = await bio.inputValue();
    const actualTypingRestricted = enteredBio.length > 0
      && enteredBio.length <= limit
      && enteredBio.length < attemptedBio.length
      && enteredBio === attemptedBio.slice(0, enteredBio.length);
    const maxLength = await bio.evaluate((element) => (element as HTMLTextAreaElement).maxLength);
    const typingRestricted = actualTypingRestricted || (maxLength > 0 && maxLength <= limit);
    const warningPattern = new RegExp(text(data, 'bioLengthErrorPattern'), 'i');
    const warningWhileTyping = await page.getByText(warningPattern).first()
      .isVisible()
      .catch(() => false);
    const saveResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
    }, { timeout: 10_000 }).catch(() => null);
    await profilePage.save();
    const saveResponse = await saveResponsePromise;

    const warningShown = await page.getByText(warningPattern).first()
      .waitFor({ state: 'visible', timeout: 3_000 })
      .then(() => true)
      .catch(() => false);
    const limitWarningShown = warningWhileTyping || warningShown;
    const profileUpdatedShown = await page.getByText(/profile updated/i).first()
      .isVisible()
      .catch(() => false);

    await page.reload();
    const savedBio = await bio.inputValue();
    console.log(`[TC_009] Attempted Bio length: ${attemptedBio.length}; entered length: ${enteredBio.length}; limit: ${limit}`);
    console.log(`[TC_009] Input restricted: ${typingRestricted} (maxlength: ${maxLength}); limit warning shown: ${limitWarningShown}; Profile updated shown: ${profileUpdatedShown}`);
    console.log(`[TC_009] Save request: ${saveResponse ? `HTTP ${saveResponse.status()}` : 'not sent'}`);
    console.log(`[TC_009] Saved Bio length after refresh: ${savedBio.length}`);

    expect.soft(
      typingRestricted || limitWarningShown,
      `The Bio field neither restricted typing to ${limit} characters nor displayed a character-limit warning. Attempted length: ${attemptedBio.length}; entered length: ${enteredBio.length}.`,
    ).toBe(true);
    expect.soft(
      savedBio.length,
      `The application saved a Bio of ${savedBio.length} characters, exceeding the configured limit of ${limit}.`,
    ).toBeLessThanOrEqual(limit);
  });
});

test.describe('My Profile - professional details', () => {
  test('TC_010 saves work areas, specialty and configured service location', async ({ profilePage, page, context }) => {
    const data = caseData('TC_010');
    const locationName = text(data, 'serviceLocationName');
    const locationCountry = text(data, 'serviceLocationCountry', 'Sri Lanka');
    expect(locationName.trim(), 'TC_010 needs a serviceLocationName in test data').not.toBe('');
    expect(locationCountry.trim(), 'TC_010 needs a serviceLocationCountry in test data').not.toBe('');
    const { latitude, longitude, displayName } = await geocodePlace(locationName, locationCountry);
    console.log(`[TC_010] Geocoded ${locationName}, ${locationCountry} to (${latitude}, ${longitude}): ${displayName} (© OpenStreetMap contributors)`);
    await profilePage.chooseRole('professional');
    await profilePage.fill(/primary work area/i, text(data, 'primaryWorkArea'));
    await profilePage.fill(/preferred surrounding areas/i, text(data, 'preferredSurroundingAreas'));
    await profilePage.addSpecialty(text(data, 'specialtyCategory'), text(data, 'specialtySubCategory'));
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude, longitude });
    await byButton(page, /use my location/i).click();
    const marker = xpath(page, "//img[contains(concat(' ',normalize-space(@class),' '),' leaflet-marker-icon ')]").first();
    await expect(marker).toBeVisible();
    const saveResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
    });
    await profilePage.save();
    const saveResponse = await saveResponsePromise;
    expect(saveResponse.ok(), `Profile save returned HTTP ${saveResponse.status()}`).toBe(true);
    const savePayload = saveResponse.request().postData() ?? '';
    expect(savePayload, `The profile save request must include ${locationName} latitude`).toContain(String(latitude));
    expect(savePayload, `The profile save request must include ${locationName} longitude`).toContain(String(longitude));
    await handleAgreementIfShown(page);
    await profilePage.expectMessage(/profile updated/i);
    await page.reload();
    await expect(profilePage.field(/primary work area/i)).toHaveValue(text(data, 'primaryWorkArea'));
    await expect(marker).toBeVisible();
    console.log(`[TC_010] ${locationName} marker persisted after refresh at configured coordinates.`);
  });

  test('TC_011 filters specialty subcategories by category', async ({ profilePage, page }) => {
    const data = caseData('TC_011');
    await profilePage.chooseRole('professional');
    await profilePage.select(/category/i, text(data, 'specialtyCategory'));
    await expect(byLabel(page, /sub.?category/i)).toBeEnabled();
    await profilePage.select(/sub.?category/i, text(data, 'specialtySubCategory'));
    await byButton(page, /add specialty|add category/i).click();
    await expect(byText(page, new RegExp(text(data, 'specialtySubCategory'), 'i')).first()).toBeVisible();
  });

  test('TC_012 requires at least one professional specialty', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    await profilePage.save();
    await handleAgreementIfShown(page);
    await expect(byText(page, /at least one specialty/i).first()).toBeVisible();
  });

  test('TC_013 adds tags with Enter, comma and the Add tag button', async ({ profilePage, page }) => {
    const data = caseData('TC_013');
    await profilePage.chooseRole('professional');
    await profilePage.fill(/primary work area/i, text(data, 'primaryWorkArea'));
    await profilePage.fill(/preferred surrounding areas/i, text(data, 'preferredSurroundingAreas'));
    await profilePage.addSpecialty(text(data, 'specialtyCategory'), text(data, 'specialtySubCategory'));
    const tags = [text(data, 'tagUsingEnter'), text(data, 'tagUsingComma'), text(data, 'tagUsingButton')];
    const input = byLabel(page, /tags?/i).first();
    await input.fill(tags[0]!); await input.press('Enter');
    await input.fill(tags[1]!); await input.press(',');
    await input.fill(tags[2]!); await byButton(page, /add tag/i).click();
    for (const tag of tags) await expect(byText(page, new RegExp(`^${tag}$`, 'i')).first()).toBeVisible();
    await profilePage.save();
    await handleAgreementIfShown(page);
  });

  test('TC_014 rejects invalid experience values', async ({ profilePage }) => {
    await profilePage.chooseRole('professional');
    const experience = profilePage.field(/experience.*years/i);
    for (const row of getTestDataListById<ProfileTestData>(dataFile, 'TC_014')) {
      await experience.fill(text(row, 'experienceInput'));
      const valid = await experience.evaluate((element) => (element as HTMLInputElement).validity.valid);
      expect(valid && (await experience.inputValue()) === text(row, 'experienceInput')).toBe(false);
    }
  });

  test('TC_015 saves hourly rate and currency', async ({ profilePage, page }) => {
    const data = caseData('TC_015');
    await profilePage.chooseRole('professional');
    await profilePage.fill(/hourly rate/i, text(data, 'hourlyRate'));
    await profilePage.select(/rate currency|currency/i, text(data, 'rateCurrency'));
    await profilePage.save();
    await profilePage.expectMessage(/profile updated/i);
    await page.reload();
    await expect(profilePage.field(/hourly rate/i)).toHaveValue(text(data, 'hourlyRate'));
  });

  test('TC_016 validates service radius boundaries', async ({ profilePage }) => {
    await profilePage.chooseRole('professional');
    const radius = profilePage.field(/service radius/i);
    for (const row of getTestDataListById<ProfileTestData>(dataFile, 'TC_016')) {
      await radius.fill(text(row, 'serviceRadiusInput'));
      await radius.press('Tab');
      const valid = await radius.evaluate((element) => (element as HTMLInputElement).validity.valid);
      expect(valid).toBe(false);
    }
  });

  test('TC_017 places and drags a service location pin', async ({ page, profilePage }) => {
    await profilePage.chooseRole('professional');
    const map = xpath(page, "//label[normalize-space()='Service location pin']/following-sibling::div[contains(@class,'leaflet-container')]");
    await map.click({ position: { x: 150, y: 100 } });
    const marker = xpath(page, "//img[contains(concat(' ',normalize-space(@class),' '),' leaflet-marker-icon ')]").first();
    await expect(marker).toBeVisible();
    const box = await marker.boundingBox();
    if (!box) throw new Error('Service location marker has no visible bounds');
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 25, box.y + box.height / 2 + 25);
    await page.mouse.up();
  });

  test('TC_018 sets a service pin from browser geolocation', async ({ page, profilePage, context }) => {
    await profilePage.chooseRole('professional');
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude: 5.9549, longitude: 80.555 });
    await byButton(page, /use my location/i).click();
    await expect(xpath(page, "//img[contains(concat(' ',normalize-space(@class),' '),' leaflet-marker-icon ')]").first()).toBeVisible();
  });

  test('TC_019 clears the service location pin', async ({ page, profilePage }) => {
    await profilePage.chooseRole('professional');
    await xpath(page, "//label[normalize-space()='Service location pin']/following-sibling::div[contains(@class,'leaflet-container')]").click({ position: { x: 120, y: 100 } });
    await byButton(page, /clear pin/i).click();
    await expect(xpath(page, "//img[contains(concat(' ',normalize-space(@class),' '),' leaflet-marker-icon ')]")).toHaveCount(0);
  });
});

test.describe('My Profile - work entries', () => {
  test('TC_020 adds a last-work entry with an image', async ({ profilePage, page }) => {
    const data = caseData('TC_020');
    await profilePage.chooseRole('professional');
    const card = await profilePage.addWork(false, text(data, 'workTitle'), text(data, 'workDescription'), assetName(text(data, 'workImage')));
    await profilePage.save();
    await handleAgreementIfShown(page);
    await profilePage.expectMessage(/profile updated/i);
    await expect(card).toBeVisible();
  });

  test('TC_021 prevents adding more than two last-work entries', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My last two works');
    const addButton = section.locator("xpath=.//button[normalize-space()='Add work']");
    const count = await cardsIn(section).count();
    expect(count).toBe(2);
    expect(await addButton.isVisible().catch(() => false) && await addButton.isEnabled().catch(() => false)).toBe(false);
  });

  test('TC_022 requires a last-work title', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My last two works');
    await section.locator("xpath=.//button[normalize-space()='Add work']").click();
    const title = section.locator("xpath=.//div[contains(@class,'work-item-card')][last()]//label[normalize-space()='Title']/following-sibling::input");
    await title.fill('');
    await profilePage.save();
    expect(await title.evaluate((element) => (element as HTMLInputElement).validity.valueMissing)).toBe(true);
  });

  test('TC_023 limits last-work images to three', async ({ profilePage, page }) => {
    const data = caseData('TC_023');
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My last two works');
    await section.getByRole('button', { name: 'Add work', exact: true }).first().click();
    const imageInput = section.locator("xpath=.//div[contains(@class,'work-item-card')][last()]//input[@type='file']");
    const images = data.workImages as string[];
    for (let index = 0; index < images.length; index += 1) {
      await imageInput.setInputFiles(ProfilePage.asset(assetName(images[index]!)));
      const expectedCount = Math.min(index + 1, 3);
      await expect(section.getByText(new RegExp(`images\\s*\\(${expectedCount}\\/3\\)`, 'i'))).toBeVisible();
    }
    await expect(section.getByText(/images\s*\(3\/3\)/i)).toBeVisible();
  });

  test('TC_024 removes a last-work entry', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My last two works');
    let existingCount = await cardsIn(section).count();
    if (existingCount === 0) {
      await section.locator("xpath=.//button[normalize-space()='Add work']").first().click();
      const temporaryCard = cardsIn(section).last();
      await temporaryCard.locator("xpath=.//label[normalize-space()='Title']/following::input[1]").fill('TC_024 Temporary Work');
      await temporaryCard.locator("xpath=.//label[normalize-space()='Description']/following::textarea[1]").fill('Temporary entry for the removal test');
      existingCount = 1;
    }
    const firstCard = cardsIn(section).first();
    const remove = firstCard.locator("xpath=.//button[normalize-space()='Remove' and not(contains(@class,'work-image-remove'))]");
    page.on('dialog', (dialog) => dialog.accept());
    await remove.click();
    await profilePage.save();
    await expect(cardsIn(section)).toHaveCount(existingCount - 1);
    if (existingCount === 1) await expect(section.getByText(/no work items added yet/i)).toBeVisible();
  });

  test('TC_025 adds a preferred-work entry', async ({ profilePage, page }) => {
    const data = caseData('TC_025');
    await profilePage.chooseRole('professional');
    const card = await profilePage.addWork(true, text(data, 'workTitle'), text(data, 'workDescription'), assetName(text(data, 'workImage')));
    await profilePage.save();
    await handleAgreementIfShown(page);
    await profilePage.expectMessage(/profile updated/i);
    await expect(card).toBeVisible();
  });

  test('TC_026 prevents adding more than two preferred works', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My preferred two works');
    const addButton = section.locator("xpath=.//button[normalize-space()='Add work']");
    expect(await cardsIn(section).count()).toBe(2);
    expect(await addButton.isVisible().catch(() => false) && await addButton.isEnabled().catch(() => false)).toBe(false);
  });

  test('TC_027 requires a preferred-work title', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My preferred two works');
    await section.locator("xpath=.//button[normalize-space()='Add work']").click();
    const title = section.locator("xpath=.//div[contains(@class,'work-item-card')][last()]//label[normalize-space()='Title']/following-sibling::input");
    await title.fill('');
    await profilePage.save();
    expect(await title.evaluate((element) => (element as HTMLInputElement).validity.valueMissing)).toBe(true);
  });

  test('TC_028 limits preferred-work images to three', async ({ profilePage, page }) => {
    const data = caseData('TC_028');
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My preferred two works');
    await section.getByRole('button', { name: 'Add work', exact: true }).first().click();
    const imageInput = section.locator("xpath=.//div[contains(@class,'work-item-card')][last()]//input[@type='file']");
    const images = data.workImages as string[];
    for (let index = 0; index < images.length; index += 1) {
      await imageInput.setInputFiles(ProfilePage.asset(assetName(images[index]!)));
      const expectedCount = Math.min(index + 1, 3);
      await expect(section.getByText(new RegExp(`images\\s*\\(${expectedCount}\\/3\\)`, 'i'))).toBeVisible();
    }
    await expect(section.getByText(/images\s*\(3\/3\)/i)).toBeVisible();
  });

  test('TC_029 removes a preferred-work entry', async ({ profilePage, page }) => {
    await profilePage.chooseRole('professional');
    const section = workSection(page, 'My preferred two works');
    await expect(cardsIn(section), 'Precondition: exactly one preferred work item must exist').toHaveCount(1);
    const firstCard = cardsIn(section).first();
    const remove = firstCard.locator("xpath=.//button[normalize-space()='Remove' and not(contains(@class,'work-image-remove'))]");
    page.on('dialog', (dialog) => dialog.accept());
    await remove.click();
    await profilePage.save();
    await expect(cardsIn(section)).toHaveCount(0);
    await expect(section.getByText(/no work items added yet/i)).toBeVisible();
  });
});
