# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\myprofile\MyProfile.spec.ts >> My Profile - professional details >> TC_015 saves hourly rate and currency
- Location: tests\ui\myprofile\MyProfile.spec.ts:427:3

# Error details

```
Error: Saving the hourly rate should send PATCH /api/me

expect(received).not.toBeNull()

Received: null
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "ineedtofindsomeonefor home" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [ref=e11]:
          - generic [ref=e12]: ineedtofind
          - generic [ref=e13]: someonefor.com
      - navigation [ref=e14]:
        - img "Profile" [ref=e15]
        - generic "fahad" [ref=e16]: Hi fahad
        - link "My Profile" [ref=e17] [cursor=pointer]:
          - /url: /me
        - link "Chats" [ref=e18] [cursor=pointer]:
          - /url: /chats
        - button "Logout" [ref=e19] [cursor=pointer]
        - link "Find" [ref=e20] [cursor=pointer]:
          - /url: /search
        - combobox "Language" [ref=e25]:
          - option "English" [selected]
          - option "සිංහල"
          - option "தமிழ்"
          - option "日本語"
          - option "Deutsch"
          - option "Français"
          - option "हिन्दी"
          - option "తెలుగు"
          - option "العربية"
          - option "中文"
        - 'button "Switch theme (current: System (Light))" [ref=e26] [cursor=pointer]':
          - generic [ref=e30]: System (Light)
  - generic [ref=e32]:
    - heading "My Profile" [level=2] [ref=e33]
    - generic [ref=e34]:
      - generic [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e37]: Email
          - textbox [ref=e38]: fahadazeez2021@gmail.com
        - generic [ref=e39]:
          - generic [ref=e40]: Role
          - combobox [ref=e41]:
            - option "Seeker"
            - option "Professional" [selected]
            - option "Both"
      - generic [ref=e42]:
        - generic [ref=e43]: Display name
        - textbox [ref=e44]: fahad
      - generic [ref=e45]:
        - generic [ref=e46]: Profile picture
        - generic [ref=e47]:
          - img "Profile" [ref=e48]
          - button "Choose File" [ref=e49]
          - button "Upload photo" [disabled] [ref=e50]
      - generic [ref=e51]:
        - generic [ref=e52]:
          - generic [ref=e53]: Gender
          - combobox [ref=e54]:
            - option "Prefer not to say"
            - option "Male" [selected]
            - option "Female"
            - option "Other"
        - generic [ref=e55]:
          - generic [ref=e56]: Country code
          - textbox [ref=e57]: LK
      - generic [ref=e58]:
        - generic [ref=e59]: City
        - textbox [ref=e60]: "15000"
      - generic [ref=e61]:
        - generic [ref=e62]: Primary work area
        - textbox "e.g., Colombo 05" [ref=e63]: Colombo 01
      - generic [ref=e64]:
        - generic [ref=e65]: Preferred surrounding areas
        - textbox "e.g., Nugegoda, Rajagiriya, Battaramulla" [ref=e66]: Colombo Fort
      - generic [ref=e67]:
        - generic [ref=e68]: Bio
        - textbox [ref=e69]: Hello
      - generic [ref=e70]:
        - generic [ref=e71]: Specialties (0)
        - generic [ref=e72]:
          - generic [ref=e73]:
            - generic [ref=e74]:
              - generic [ref=e75]: Category
              - combobox [ref=e76]:
                - option "Select category..." [selected]
            - generic [ref=e77]:
              - generic [ref=e78]: Sub-category
              - combobox [disabled] [ref=e79]:
                - option "Select sub-category..." [selected]
          - generic [ref=e80]: No specialties added yet.
      - generic [ref=e81]:
        - generic [ref=e82]: Tags (5)
        - generic [ref=e83]:
          - generic [ref=e84]:
            - textbox "e.g., app developer, react, wordpress" [ref=e85]
            - button "Add tag" [ref=e86] [cursor=pointer]
          - generic [ref=e87]: Press Enter or comma to add a tag.
          - generic [ref=e88]:
            - button "js x" [ref=e89] [cursor=pointer]
            - button "qa x" [ref=e90] [cursor=pointer]
            - button "react x" [ref=e91] [cursor=pointer]
            - button "sqa x" [ref=e92] [cursor=pointer]
            - button "wordpress x" [ref=e93] [cursor=pointer]
      - generic [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]: Experience (years)
          - spinbutton [ref=e97]
        - generic [ref=e98]:
          - generic [ref=e99]: Hourly rate
          - spinbutton [ref=e100]: "2500"
      - generic [ref=e101]:
        - generic [ref=e102]: Rate currency
        - combobox [ref=e103]:
          - option "AED"
          - option "AFN"
          - option "ALL"
          - option "AMD"
          - option "ANG"
          - option "AOA"
          - option "ARS"
          - option "AUD"
          - option "AWG"
          - option "AZN"
          - option "BAM"
          - option "BBD"
          - option "BDT"
          - option "BGN"
          - option "BHD"
          - option "BIF"
          - option "BMD"
          - option "BND"
          - option "BOB"
          - option "BRL"
          - option "BSD"
          - option "BTN"
          - option "BWP"
          - option "BYN"
          - option "BZD"
          - option "CAD"
          - option "CDF"
          - option "CHF"
          - option "CLP"
          - option "CNY"
          - option "COP"
          - option "CRC"
          - option "CUC"
          - option "CUP"
          - option "CVE"
          - option "CZK"
          - option "DJF"
          - option "DKK"
          - option "DOP"
          - option "DZD"
          - option "EGP"
          - option "ERN"
          - option "ETB"
          - option "EUR"
          - option "FJD"
          - option "FKP"
          - option "GBP"
          - option "GEL"
          - option "GHS"
          - option "GIP"
          - option "GMD"
          - option "GNF"
          - option "GTQ"
          - option "GYD"
          - option "HKD"
          - option "HNL"
          - option "HRK"
          - option "HTG"
          - option "HUF"
          - option "IDR"
          - option "ILS"
          - option "INR"
          - option "IQD"
          - option "IRR"
          - option "ISK"
          - option "JMD"
          - option "JOD"
          - option "JPY"
          - option "KES"
          - option "KGS"
          - option "KHR"
          - option "KMF"
          - option "KPW"
          - option "KRW"
          - option "KWD"
          - option "KYD"
          - option "KZT"
          - option "LAK"
          - option "LBP"
          - option "LKR" [selected]
          - option "LRD"
          - option "LSL"
          - option "LYD"
          - option "MAD"
          - option "MDL"
          - option "MGA"
          - option "MKD"
          - option "MMK"
          - option "MNT"
          - option "MOP"
          - option "MRU"
          - option "MUR"
          - option "MVR"
          - option "MWK"
          - option "MXN"
          - option "MYR"
          - option "MZN"
          - option "NAD"
          - option "NGN"
          - option "NIO"
          - option "NOK"
          - option "NPR"
          - option "NZD"
          - option "OMR"
          - option "PAB"
          - option "PEN"
          - option "PGK"
          - option "PHP"
          - option "PKR"
          - option "PLN"
          - option "PYG"
          - option "QAR"
          - option "RON"
          - option "RSD"
          - option "RUB"
          - option "RWF"
          - option "SAR"
          - option "SBD"
          - option "SCR"
          - option "SDG"
          - option "SEK"
          - option "SGD"
          - option "SHP"
          - option "SLL"
          - option "SOS"
          - option "SRD"
          - option "SSP"
          - option "STN"
          - option "SVC"
          - option "SYP"
          - option "SZL"
          - option "THB"
          - option "TJS"
          - option "TMT"
          - option "TND"
          - option "TOP"
          - option "TRY"
          - option "TTD"
          - option "TWD"
          - option "TZS"
          - option "UAH"
          - option "UGX"
          - option "USD"
          - option "UYU"
          - option "UZS"
          - option "VES"
          - option "VND"
          - option "VUV"
          - option "WST"
          - option "XAF"
          - option "XCD"
          - option "XDR"
          - option "XOF"
          - option "XPF"
          - option "XSU"
          - option "YER"
          - option "ZAR"
          - option "ZMW"
          - option "ZWL"
      - generic [ref=e104]:
        - generic [ref=e105]: Service radius (km)
        - spinbutton [ref=e106]: "10"
      - generic [ref=e107]:
        - generic [ref=e108]: Service location pin
        - generic [ref=e109]:
          - generic:
            - generic [ref=e110]:
              - button "Zoom in" [ref=e111] [cursor=pointer]: +
              - button "Zoom out" [ref=e112] [cursor=pointer]: −
            - generic [ref=e113]:
              - link "Leaflet" [ref=e114] [cursor=pointer]:
                - /url: https://leafletjs.com
              - text: "| ©"
              - link "OpenStreetMap" [ref=e119] [cursor=pointer]:
                - /url: https://www.openstreetmap.org/copyright
        - generic [ref=e120]:
          - button "Use my location" [ref=e121] [cursor=pointer]
          - button "Clear pin" [ref=e122] [cursor=pointer]
        - generic [ref=e123]: Click map to set your base pin, then drag marker to adjust.
      - generic [ref=e124]:
        - generic [ref=e125]: My last two works
        - generic [ref=e127]:
          - generic [ref=e128]: No work items added yet.
          - button "Add work" [ref=e129] [cursor=pointer]
      - generic [ref=e130]:
        - generic [ref=e131]: My preferred two works
        - generic [ref=e133]:
          - generic [ref=e134]: No work items added yet.
          - button "Add work" [ref=e135] [cursor=pointer]
      - generic [ref=e136]: Please add at least one specialty for professional role
      - button "Save Changes" [ref=e137] [cursor=pointer]
  - contentinfo [ref=e138]:
    - generic [ref=e139]:
      - link "ineedtofindsomeonefor home" [ref=e140] [cursor=pointer]:
        - /url: /
        - generic [ref=e146]:
          - generic [ref=e147]: ineedtofind
          - generic [ref=e148]: someonefor.com
      - navigation "Footer" [ref=e149]:
        - link "About Us" [ref=e150] [cursor=pointer]:
          - /url: "#"
        - link "How It Works" [ref=e151] [cursor=pointer]:
          - /url: "#"
        - link "Safety" [ref=e152] [cursor=pointer]:
          - /url: "#"
        - link "Help Center" [ref=e153] [cursor=pointer]:
          - /url: "#"
        - link "Contact" [ref=e154] [cursor=pointer]:
          - /url: "#"
      - generic [ref=e155]:
        - generic [ref=e156]: © 2026 ineedtofindsomeonefor.com
        - generic [ref=e157]: All rights reserved.
```

# Test source

```ts
  349 |     expect(saveResponse, 'Saving the selected specialty should send PATCH /api/me').not.toBeNull();
  350 |     expect(saveResponse!.status()).toBe(200);
  351 |   });
  352 | 
  353 |   test('TC_012 rejects a professional profile without a specialty', async ({ profilePage }, testInfo) => {
  354 |     await profilePage.chooseRole('professional');
  355 | 
  356 |     // TC_012's precondition is an empty specialty list. Submit that explicit
  357 |     // precondition to the API rather than inheriting specialties already on the UI profile.
  358 |     const apiContext = await request.newContext({ baseURL: envConfig.BASE_URL });
  359 |     try {
  360 |       const token = await getAuthToken(apiContext);
  361 |       const headers = { Authorization: `Bearer ${token}` };
  362 |       const profileResponse = await apiContext.get('me', { headers });
  363 |       expect(profileResponse.status()).toBe(200);
  364 |       const profile = await profileResponse.json();
  365 | 
  366 |       const response = await apiContext.patch('me', {
  367 |         headers,
  368 |         data: {
  369 |           role: 'professional',
  370 |           display_name: profile.display_name,
  371 |           gender: profile.gender,
  372 |           country_code: profile.country_code,
  373 |           city: profile.city,
  374 |           bio: profile.bio ?? '',
  375 |           currency: profile.currency,
  376 |           experience_years: profile.experience_years ?? 0,
  377 |           hourly_rate: profile.hourly_rate ?? null,
  378 |           last_two_works: profile.last_two_works ?? [],
  379 |           preferred_surrounding_areas: profile.preferred_surrounding_areas ?? '',
  380 |           preferred_two_works: profile.preferred_two_works ?? [],
  381 |           service_lat: profile.service_lat ?? null,
  382 |           service_lng: profile.service_lng ?? null,
  383 |           service_radius_km: profile.service_radius_km ?? null,
  384 |           specialty_category_ids: [],
  385 |           tags: profile.tags ?? [],
  386 |           work_area: profile.work_area ?? '',
  387 |         },
  388 |       });
  389 |       recordHttpStatus(testInfo, 'PATCH', response.url(), response.status());
  390 |       expect(response.status()).toBe(400);
  391 |       const body = await response.json();
  392 |       expect(body.error).toBe('At least one specialty is required for professional or both role');
  393 |     } finally {
  394 |       await apiContext.dispose();
  395 |     }
  396 |   });
  397 | 
  398 |   test('TC_013 adds tags with Enter, comma and the Add tag button', async ({ profilePage, page }) => {
  399 |     const data = caseData('TC_013');
  400 |     await profilePage.chooseRole('professional');
  401 |     await profilePage.fill(/primary work area/i, text(data, 'primaryWorkArea'));
  402 |     await profilePage.fill(/preferred surrounding areas/i, text(data, 'preferredSurroundingAreas'));
  403 |     await profilePage.addSpecialty(text(data, 'specialtyCategory'), text(data, 'specialtySubCategory'));
  404 |     const tags = [text(data, 'tagUsingEnter'), text(data, 'tagUsingComma'), text(data, 'tagUsingButton')];
  405 |     const input = byLabel(page, /tags?/i).first();
  406 |     await input.fill(tags[0]!); await input.press('Enter');
  407 |     await input.fill(tags[1]!); await input.press(',');
  408 |     await input.fill(tags[2]!); await byButton(page, /add tag/i).click();
  409 |     for (const tag of tags) await expect(byText(page, new RegExp(`^${tag}$`, 'i')).first()).toBeVisible();
  410 |     await profilePage.save();
  411 |     await handleAgreementIfShown(page);
  412 |   });
  413 | 
  414 |   test('TC_014 enters experience values', async ({ profilePage }) => {
  415 |     await profilePage.chooseRole('professional');
  416 |     const experience = profilePage.field(/experience.*years/i);
  417 |     for (const row of getTestDataListById<ProfileTestData>(dataFile, 'TC_014')) {
  418 |       const value = text(row, 'experienceInput');
  419 |       try {
  420 |         await experience.fill(value);
  421 |       } catch {
  422 |         // Native number inputs ignore text that cannot be entered through the UI.
  423 |       }
  424 |     }
  425 |   });
  426 | 
  427 |   test('TC_015 saves hourly rate and currency', async ({ profilePage, page }, testInfo) => {
  428 |     const data = caseData('TC_015');
  429 |     await profilePage.chooseRole('professional');
  430 |     await profilePage.fill(/hourly rate/i, text(data, 'hourlyRate'));
  431 |     const currency = profilePage.field(/rate currency|currency/i);
  432 |     if (await currency.evaluate((element) => element.tagName.toLowerCase() === 'select').catch(() => false)) {
  433 |       const options = await currency.locator('option').evaluateAll((elements) => elements
  434 |         .map((option) => ({ value: (option as HTMLOptionElement).value, label: (option as HTMLOptionElement).label.trim() }))
  435 |         .filter((option) => option.value));
  436 |       const requested = text(data, 'rateCurrency').toLocaleLowerCase();
  437 |       const selected = options.find((option) => option.value.toLocaleLowerCase() === requested || option.label.toLocaleLowerCase() === requested)
  438 |         ?? options[0];
  439 |       if (selected) await currency.selectOption({ value: selected.value });
  440 |     }
  441 |     const saveResponsePromise = page.waitForResponse((response) => {
  442 |       const request = response.request();
  443 |       return new URL(response.url()).pathname === '/api/me' && request.method() === 'PATCH';
  444 |     }, { timeout: 15_000 }).catch(() => null);
  445 |     await profilePage.save();
  446 |     await page.waitForLoadState('domcontentloaded').catch(() => undefined);
  447 |     await handleAgreementIfShown(page);
  448 |     const saveResponse = await saveResponsePromise;
> 449 |     expect(saveResponse, 'Saving the hourly rate should send PATCH /api/me').not.toBeNull();
      |                                                                                  ^ Error: Saving the hourly rate should send PATCH /api/me
  450 |     expect(saveResponse!.status()).toBe(200);
  451 | 
  452 |     // The shared page listener normally records this; add it here if the listener missed it.
  453 |     const statusDescription = `PATCH ${new URL(saveResponse!.url()).pathname} -> HTTP ${saveResponse!.status()}`;
  454 |     if (!testInfo.annotations.some((annotation) => annotation.type === 'http-status' && annotation.description === statusDescription)) {
  455 |       recordHttpStatus(testInfo, 'PATCH', saveResponse!.url(), saveResponse!.status());
  456 |     }
  457 |   });
  458 | 
  459 | });
  460 | 
```