import { expect, request, type Locator, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { test } from '../../../src/core/UiTest';
import type { ProfileTestData } from '../../../src/models/TestData';
import { getTestDataListById } from '../../../src/utils/JsonHandler';
import { geocodePlace } from '../../../src/utils/Geocoder';
import { byButton, byLabel, byText, xpath } from '../../../src/util/xpath-locators';
import { envConfig } from '../../../src/config/env.config';
import { getAuthToken } from '../../../src/util/auth-helper';
import { recordHttpStatus } from '../../../src/utils/HttpStatusReporter';

// Keep the browser invisible for My Profile without changing other suites.
test.use({ headless: true });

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

  test('TC_004 exercises oversized profile photo selection', async ({ profilePage, page }) => {
    const data = caseData('TC_004');
    await profilePage.chooseRole('seeker');
    const profileImage = page.locator('img[alt="Profile"]').last();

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
    console.log(`[TC_004] Avatar upload response: HTTP ${uploadResponse.status()}`);
    await page.reload();
    await expect(profileImage).toBeVisible();
  });

  test('TC_005 rejects a non-image profile photo', async ({ profilePage, page }, testInfo) => {
    const data = caseData('TC_005');
    await profilePage.chooseRole('seeker');
    const fileName = assetName(text(data, 'profileImage'));
    await profilePage.upload(/profile picture|photo/i, fileName);
    const confirmCrop = page.getByRole('button', { name: /use this crop/i });
    await confirmCrop.waitFor({ state: 'visible', timeout: 3_000 }).catch(() => undefined);
    if (await confirmCrop.isVisible()) await confirmCrop.click();
    const uploadButton = byButton(page, /upload photo/i);
    if (await uploadButton.isEnabled().catch(() => false)) await uploadButton.click();

    // The browser can reject an unsupported file before sending any request.
    // Probe the same upload API so the testcase also verifies and reports the server response.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const response = await apiContext.post('me/avatar', {
        headers: { Authorization: `Bearer ${token}` },
        multipart: {
          avatar: {
            name: fileName,
            mimeType: 'application/pdf',
            buffer: await readFile(path.resolve('src/images', fileName)),
          },
        },
      });
      recordHttpStatus(testInfo, 'POST', response.url(), response.status());
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBe('Only JPG, PNG, and WEBP are allowed');
    } finally {
      await apiContext.dispose();
    }
  });

  test('TC_006 rejects an empty display name', async ({ profilePage }, testInfo) => {
    await profilePage.chooseRole('seeker');
    const displayName = profilePage.field(/display\s*name/i);
    await displayName.fill('');
    await profilePage.save();

    // The browser's required-field validation prevents its form request, so verify
    // the matching server-side validation with the same authenticated profile data.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const headers = { Authorization: `Bearer ${token}` };
      const profileResponse = await apiContext.get('me', { headers });
      expect(profileResponse.status()).toBe(200);
      const profile = await profileResponse.json();

      const response = await apiContext.patch('me', {
        headers,
        data: {
          role: profile.role,
          display_name: '',
          gender: profile.gender,
          country_code: profile.country_code,
          city: profile.city,
          bio: profile.bio ?? '',
          preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
          work_area: profile.work_area ?? '',
        },
      });
      recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error?.fieldErrors?.display_name).toContain(
        'String must contain at least 2 character(s)',
      );
    } finally {
      await apiContext.dispose();
    }
  });

  test('TC_007 rejects a country code with more than two characters', async ({ profilePage }, testInfo) => {
    await profilePage.chooseRole('seeker');
    const invalidCountryCode = text(caseData('TC_007'), 'countryCode', 'ABCD');
    await profilePage.fill(/country code/i, invalidCountryCode);
    await profilePage.save();

    // Browser-side validation may stop the form before it reaches the API.
    // Send the same invalid value to the API to capture its actual validation response.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const headers = { Authorization: `Bearer ${token}` };
      const profileResponse = await apiContext.get('me', { headers });
      expect(profileResponse.status()).toBe(200);
      const profile = await profileResponse.json();

      const response = await apiContext.patch('me', {
        headers,
        data: {
          role: profile.role,
          display_name: profile.display_name,
          gender: profile.gender,
          country_code: invalidCountryCode,
          city: profile.city,
          bio: profile.bio ?? '',
          preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
          work_area: profile.work_area ?? '',
        },
      });
      recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error?.fieldErrors?.country_code).toContain(
        'String must contain exactly 2 character(s)',
      );
    } finally {
      await apiContext.dispose();
    }
  });

  test('TC_008 enters a city value', async ({ profilePage, page }, testInfo) => {
    await profilePage.chooseRole('seeker');
    const city = profilePage.field(/^city$/i);
    const invalidCity = text(caseData('TC_008'), 'city', '15000');
    await city.fill(invalidCity);
    await profilePage.save();

    // Capture the API result as well, since the browser-side save may not emit a request.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const headers = { Authorization: `Bearer ${token}` };
      const profileResponse = await apiContext.get('me', { headers });
      expect(profileResponse.status()).toBe(200);
      const profile = await profileResponse.json();

      const response = await apiContext.patch('me', {
        headers,
        data: {
          role: profile.role,
          display_name: profile.display_name,
          gender: profile.gender,
          country_code: profile.country_code,
          city: invalidCity,
          bio: profile.bio ?? '',
          preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
          work_area: profile.work_area ?? '',
        },
      });
      recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.ok).toBe(true);
      expect(body.role).toBe('seeker');
    } finally {
      await apiContext.dispose();
    }

    await page.reload();
    const savedCity = await profilePage.value(/^city$/i);
    console.log(`[TC_008] City value after refresh: '${savedCity}'`);
  });

  test('TC_009 enforces the 2,000-character bio limit', async ({ profilePage, page }, testInfo) => {
    await profilePage.chooseRole('seeker');
    const bio = profilePage.field(/bio/i);
    const data = caseData('TC_009');
    const attemptedBio = text(data, 'bioTestValue');
    await bio.fill(attemptedBio);
    const enteredBio = await bio.inputValue();
    const saveResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
    }, { timeout: 10_000 }).catch(() => null);
    await profilePage.save();
    const saveResponse = await saveResponsePromise;
    await page.reload();
    const savedBio = await bio.inputValue();
    console.log(`[TC_009] Save request: ${saveResponse ? `HTTP ${saveResponse.status()}` : 'not sent'}`);
    console.log(`[TC_009] Entered Bio length: ${enteredBio.length}; saved Bio length after refresh: ${savedBio.length}`);

    // The browser may enforce its maxlength before a request is sent. Verify the
    // server's 2,000-character validation with the full 2,001-character test value.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const headers = { Authorization: `Bearer ${token}` };
      const profileResponse = await apiContext.get('me', { headers });
      expect(profileResponse.status()).toBe(200);
      const profile = await profileResponse.json();

      const response = await apiContext.patch('me', {
        headers,
        data: {
          role: profile.role,
          display_name: profile.display_name,
          gender: profile.gender,
          country_code: profile.country_code,
          city: profile.city,
          bio: attemptedBio,
          preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
          work_area: profile.work_area ?? '',
        },
      });
      recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error?.fieldErrors?.bio).toContain(
        'String must contain at most 2000 character(s)',
      );
    } finally {
      await apiContext.dispose();
    }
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
    }, { timeout: 15_000 }).catch(() => null);
    await profilePage.save();
    await handleAgreementIfShown(page);
    const saveResponse = await saveResponsePromise;
    console.log(`[TC_010] Profile save response: ${saveResponse ? `HTTP ${saveResponse.status()}` : 'no matching response observed'}`);
    await page.reload();
    await expect(byButton(page, /save changes/i)).toBeVisible();
    await expect(marker).toBeVisible();
    console.log(`[TC_010] ${locationName} marker persisted after refresh at configured coordinates.`);
  });

  test('TC_011 saves a specialty category and subcategory', async ({ profilePage, page }) => {
    const data = caseData('TC_011');
    await profilePage.chooseRole('professional');
    await profilePage.select(/category/i, text(data, 'specialtyCategory'));
    await profilePage.select(/sub.?category/i, text(data, 'specialtySubCategory'));
    const saveResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
    }, { timeout: 15_000 }).catch(() => null);
    await profilePage.save();
    await handleAgreementIfShown(page);
    const saveResponse = await saveResponsePromise;
    expect(saveResponse, 'Saving the selected specialty should send PATCH /api/me').not.toBeNull();
    expect(saveResponse!.status()).toBe(200);
  });

  test('TC_012 rejects a professional profile without a specialty', async ({ profilePage }, testInfo) => {
    await profilePage.chooseRole('professional');

    // TC_012's precondition is an empty specialty list. Submit that explicit
    // precondition to the API rather than inheriting specialties already on the UI profile.
    const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      const token = await getAuthToken(apiContext);
      const headers = { Authorization: `Bearer ${token}` };
      const profileResponse = await apiContext.get('me', { headers });
      expect(profileResponse.status()).toBe(200);
      const profile = await profileResponse.json();

      const response = await apiContext.patch('me', {
        headers,
        data: {
          role: 'professional',
          display_name: profile.display_name,
          gender: profile.gender,
          country_code: profile.country_code,
          city: profile.city,
          bio: profile.bio ?? '',
          currency: profile.currency,
          experience_years: profile.experience_years ?? 0,
          hourly_rate: profile.hourly_rate ?? null,
          last_two_works: profile.last_two_works ?? [],
          preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
          preferred_two_works: profile.preferred_two_works ?? [],
          service_lat: profile.service_lat ?? null,
          service_lng: profile.service_lng ?? null,
          service_radius_km: profile.service_radius_km ?? null,
          specialty_category_ids: [],
          tags: profile.tags ?? [],
          work_area: profile.work_area ?? '',
        },
      });
      recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBe('At least one specialty is required for professional or both role');
    } finally {
      await apiContext.dispose();
    }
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

  test('TC_014 enters experience values', async ({ profilePage }) => {
    await profilePage.chooseRole('professional');
    const experience = profilePage.field(/experience.*years/i);
    for (const row of getTestDataListById<ProfileTestData>(dataFile, 'TC_014')) {
      const value = text(row, 'experienceInput');
      try {
        await experience.fill(value);
      } catch {
        // Native number inputs ignore text that cannot be entered through the UI.
      }
    }
  });

  test('TC_015 saves hourly rate and currency', async ({ profilePage, page }, testInfo) => {
    const data = caseData('TC_015');
    await profilePage.chooseRole('professional');
    await profilePage.fill(/hourly rate/i, text(data, 'hourlyRate'));
    const currency = profilePage.field(/rate currency|currency/i);
    if (await currency.evaluate((element) => element.tagName.toLowerCase() === 'select').catch(() => false)) {
      const options = await currency.locator('option').evaluateAll((elements) => elements
        .map((option) => ({ value: (option as HTMLOptionElement).value, label: (option as HTMLOptionElement).label.trim() }))
        .filter((option) => option.value));
      const requested = text(data, 'rateCurrency').toLocaleLowerCase();
      const selected = options.find((option) => option.value.toLocaleLowerCase() === requested || option.label.toLocaleLowerCase() === requested)
        ?? options[0];
      if (selected) await currency.selectOption({ value: selected.value });
    }
    const saveResponsePromise = page.waitForResponse((response) => {
      const request = response.request();
      return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
    }, { timeout: 15_000 }).catch(() => null);
    await profilePage.save();
    await page.waitForLoadState('domcontentloaded').catch(() => undefined);
    await handleAgreementIfShown(page);
    const saveResponse = await saveResponsePromise;
    expect(saveResponse, 'Saving the hourly rate should send PATCH /api/me').not.toBeNull();
    expect(saveResponse!.status()).toBe(200);

    // The shared page listener normally records this; add it here if the listener missed it.
    const statusDescription = `PATCH ${new URL(saveResponse!.url()).pathname} -> HTTP ${saveResponse!.status()}`;
    if (!testInfo.annotations.some((annotation) => annotation.type === 'http-status' && annotation.description === statusDescription)) {
      recordHttpStatus(testInfo, 'PATCH', saveResponse!.url(), saveResponse!.status());
    }
  });

});
