# Club Manager — Story 01

Mobile onboarding prototype built with React Native, Expo and TypeScript. There is no backend: the link checks and setup save use a short simulated delay, and settings in `src/mocks/settings.json` let you exercise error states.

## Run the app

```sh
npm install
npm start
```

Open the project in Expo Go on a phone or start an Android/iOS simulator from the Expo terminal. Logo selection needs photo-library permission on the device.

The onboarding draft is saved locally so Back and reopening a valid link retain progress. Password values are stored separately using Expo SecureStore. To start fresh after completing setup, clear the app's local data or reinstall the Expo Go development app.

## Test settings

Edit `src/mocks/settings.json`, then restart/reload the Expo app. For link errors use one of:

- `"linkScenario": "expired"` or set `"linkAgeHours": 25` for E1.
- `"linkScenario": "used"` for E2.
- `"linkScenario": "invalid"` for E3.
- `"linkScenario": "valid"` for the successful path.

Set `"saveFails": true` to show E13 on Finish setup. Set `"sessionDurationMinutes"` to a small value (for example `0.05`) to test the 1 hour 30 minute setup expiry; the same setting is used by the app's timer. `apiDelayMs` controls the mock service delay.

## Story 1 acceptance checks

Start each independent check with clean app data and `linkScenario: "valid"`, unless noted. User-facing text is in English and follows `stories/01-club-owner-first-login/1-story.md`.

| # | Acceptance criterion | Manual check |
| --- | --- | --- |
| 1 | Valid, unused link opens S2 then S3 with a read-only email. | Open S1 and press **Log in to Club Manager**; observe the checking state and read-only email on S3. |
| 2 | Expired link shows E1 and resend confirmation. | Set `linkScenario` to `expired` (or `linkAgeHours` above 24), open the link, then press **Send me a new link**. |
| 3 | Used link shows E2 and resend confirmation. | Set `linkScenario` to `used`, open the link and press **Send me a new link**. |
| 4 | Invalid link shows E3 with support details and no continue action. | Set `linkScenario` to `invalid` and open the link. |
| 5 | Invalid password shows E4 and stays on S3. | Enter a password shorter than 8 characters, without a letter, or without a number; press **Continue**. |
| 6 | Mismatched passwords show E5 and stay on S3. | Enter different password values and press **Continue**. |
| 7 | Empty profile names show E6 under each missing field. | Pass S3, leave either or both names empty on S4, then press **Continue**. |
| 8 | Phone accepts digits only, up to 9; short non-empty phone shows E7; empty is allowed. | On S4 try letters and a 10th digit, then try fewer than 9 digits and press **Continue**. Repeat with the phone empty. |
| 9 | Missing club name, city or address shows E8. | Reach S5, leave each required field empty and press **Finish setup**. |
| 10 | Postal code must be 5 digits (E9). | Enter fewer than 5 digits and press **Finish setup**. Non-digits are filtered out. |
| 11 | Invalid club contact email shows E10. | Enter an invalid email and press **Finish setup**. |
| 12 | Logo at least 2 MB is rejected with E11. | On S5 select an image of 2 MB or more; confirm the error appears and the file is not kept. |
| 13 | Non-JPG/PNG logo is rejected with E12; both logo errors can appear together. | Select an unsupported image type. For both errors, select an unsupported image at least 2 MB. |
| 14 | Failed save shows E13, retains values and retries. | Set `saveFails` to `true`, fill S5 correctly and press **Finish setup**; press **Try again** and confirm the draft remains. |
| 15 | Back preserves prior step data. | Enter values on S4/S5, press **Back**, then return forward and confirm values remain. |
| 16 | Successful setup reaches S6. | Set `saveFails` to `false`, complete all fields and press **Finish setup**. |
| 17 | Onboarding cannot be skipped before setup completes. | While on S3 or S4, verify there is no route to S6; only the step actions are available. |
| 18 | Reopening an active link resumes the current step and saved data. | Enter some values, reload/reopen the app, then open the link from S1 again. |
| 19 | Expired 90-minute setup session shows E1 on Continue/Finish or reopening. | Set `sessionDurationMinutes` to a short value, open a valid link, wait past it, then press **Continue**/**Finish setup** or reopen the link. |

## Build checks

```sh
npm run typecheck
npx expo install --check
npx expo export --platform android
```
