# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\myprofile\MyProfile.spec.ts >> My Profile - professional details >> TC_011 saves a specialty category and subcategory
- Location: tests\ui\myprofile\MyProfile.spec.ts:337:3

# Error details

```
Error: Option 'IT & Digital' was not found for /category/i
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
          - spinbutton [ref=e100]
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
      - button "Save Changes" [ref=e136] [cursor=pointer]
  - contentinfo [ref=e137]:
    - generic [ref=e138]:
      - link "ineedtofindsomeonefor home" [ref=e139] [cursor=pointer]:
        - /url: /
        - generic [ref=e145]:
          - generic [ref=e146]: ineedtofind
          - generic [ref=e147]: someonefor.com
      - navigation "Footer" [ref=e148]:
        - link "About Us" [ref=e149] [cursor=pointer]:
          - /url: "#"
        - link "How It Works" [ref=e150] [cursor=pointer]:
          - /url: "#"
        - link "Safety" [ref=e151] [cursor=pointer]:
          - /url: "#"
        - link "Help Center" [ref=e152] [cursor=pointer]:
          - /url: "#"
        - link "Contact" [ref=e153] [cursor=pointer]:
          - /url: "#"
      - generic [ref=e154]:
        - generic [ref=e155]: © 2026 ineedtofindsomeonefor.com
        - generic [ref=e156]: All rights reserved.
```

# Test source

```ts
  1   | import { expect, type Locator, type Page } from '@playwright/test';
  2   | import path from 'node:path';
  3   | import { fileURLToPath } from 'node:url';
  4   | import { byButton, byLabel, byOption, byText, xpath } from '../util/xpath-locators';
  5   | import { SignInFunctions } from '../functions/SignInFunctions';
  6   | import { uiConfig } from '../utils/ConfigReader';
  7   | 
  8   | const imageDirectory = fileURLToPath(new URL('../images/', import.meta.url));
  9   | 
  10  | /** Page actions for the My Profile form described in Updated myprofile.xlsx. */
  11  | export class ProfilePage {
  12  |   constructor(private readonly page: Page) {}
  13  | 
  14  |   field(label: RegExp): Locator {
  15  |     return byLabel(this.page, label).first();
  16  |   }
  17  | 
  18  |   async value(label: RegExp): Promise<string> {
  19  |     return this.field(label).inputValue();
  20  |   }
  21  | 
  22  |   async isReadOnlyOrDisabled(label: RegExp): Promise<boolean> {
  23  |     return this.field(label).evaluate((element) => {
  24  |       const input = element as HTMLInputElement;
  25  |       return input.readOnly || input.disabled;
  26  |     });
  27  |   }
  28  | 
  29  |   async open(): Promise<void> {
  30  |     const email = uiConfig.email();
  31  |     const password = uiConfig.password();
  32  |     if (!email || !password) {
  33  |       throw new Error('Set PROFILE_EMAIL and PROFILE_PASSWORD in .env to run UI tests.');
  34  |     }
  35  | 
  36  |     await new SignInFunctions(this.page).signInUsingCredentials(email, password);
  37  |     const profileLink = this.page.getByRole('link', { name: /my profile|profile/i }).first();
  38  |     await expect(profileLink).toBeVisible({ timeout: 20_000 });
  39  |     await profileLink.click();
  40  |     await expect(byButton(this.page, /save changes/i)).toBeVisible({ timeout: 20_000 });
  41  |   }
  42  | 
  43  |   async chooseRole(role: 'seeker' | 'professional' | 'both'): Promise<void> {
  44  |     const roleField = this.field(/role/i);
  45  |     if (await roleField.count()) {
  46  |       if (await roleField.evaluate((el) => el.tagName.toLowerCase() === 'select')) {
  47  |         const label = role === 'professional' ? 'Professional' : role[0]!.toUpperCase() + role.slice(1);
  48  |         await roleField.selectOption({ label });
  49  |       } else {
  50  |         await roleField.click();
  51  |         await byOption(this.page, new RegExp(role, 'i')).click();
  52  |       }
  53  |     }
  54  |   }
  55  | 
  56  |   async fill(label: RegExp, value: string): Promise<void> {
  57  |     await this.field(label).fill(value);
  58  |   }
  59  | 
  60  |   async select(label: RegExp, value: string): Promise<void> {
  61  |     const control = this.field(label);
  62  |     if (await control.evaluate((el) => el.tagName.toLowerCase() === 'select').catch(() => false)) {
  63  |       const optionValue = await control.evaluate((element, requested) => {
  64  |         const option = Array.from((element as HTMLSelectElement).options).find((item) =>
  65  |           item.value.toLocaleLowerCase() === requested.toLocaleLowerCase()
  66  |           || item.label.trim().toLocaleLowerCase() === requested.trim().toLocaleLowerCase()
  67  |         );
  68  |         return option?.value;
  69  |       }, value);
> 70  |       if (optionValue === undefined) throw new Error(`Option '${value}' was not found for ${label}`);
      |                                            ^ Error: Option 'IT & Digital' was not found for /category/i
  71  |       await control.selectOption({ value: optionValue });
  72  |     } else {
  73  |       await control.click();
  74  |       await byOption(this.page, new RegExp(`^${value}$`, 'i')).click();
  75  |     }
  76  |   }
  77  | 
  78  |   async upload(label: RegExp, fileName: string): Promise<void> {
  79  |     const input = /profile picture|photo/i.test(label.source)
  80  |       ? xpath(this.page, "input[@type='file']").first()
  81  |       : this.field(label);
  82  |     await input.setInputFiles(path.join(imageDirectory, fileName));
  83  |   }
  84  | 
  85  |   async chooseProfilePicture(fileName: string): Promise<boolean> {
  86  |     await this.upload(/profile picture|photo/i, fileName);
  87  |     return this.confirmProfilePictureCropIfPresent();
  88  |   }
  89  | 
  90  |   async confirmProfilePictureCropIfPresent(timeout = 15_000): Promise<boolean> {
  91  |     const confirmCrop = this.page.getByRole('button', { name: /use this crop/i });
  92  |     await confirmCrop.waitFor({ state: 'visible', timeout }).catch(() => undefined);
  93  |     if (await confirmCrop.isVisible()) {
  94  |       await confirmCrop.click();
  95  |       try {
  96  |         await confirmCrop.waitFor({ state: 'hidden', timeout: 5_000 });
  97  |       } catch {
  98  |         await confirmCrop.click();
  99  |         await confirmCrop.waitFor({ state: 'hidden', timeout: 5_000 });
  100 |       }
  101 |       return true;
  102 |     }
  103 |     return false;
  104 |   }
  105 | 
  106 |   async uploadProfilePicture(): Promise<void> {
  107 |     const upload = byButton(this.page, /upload photo/i);
  108 |     await upload.waitFor({ state: 'visible' });
  109 |     await upload.click();
  110 |   }
  111 | 
  112 |   async save(): Promise<void> {
  113 |     await byButton(this.page, /save changes/i).click();
  114 |   }
  115 | 
  116 |   async expectMessage(message: RegExp): Promise<void> {
  117 |     await expect(byText(this.page, message).first()).toBeVisible();
  118 |   }
  119 | 
  120 |   async addSpecialty(category: string, subcategory: string): Promise<void> {
  121 |     await this.select(/category/i, category);
  122 |     await this.select(/sub.?category/i, subcategory);
  123 |     const addButton = byButton(this.page, /add specialty|add category|add/i).last();
  124 |     if (await addButton.isVisible().catch(() => false)) await addButton.click();
  125 |   }
  126 | 
  127 | 
  128 | }
  129 | 
```