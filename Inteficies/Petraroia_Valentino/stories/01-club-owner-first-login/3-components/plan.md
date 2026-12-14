# Story 01 — implementation plan

## Scope and decisions

- Implement the accepted **mobile** flow as a React Native app, following the Story 1 v3 direction: **TypeScript, Expo, React Native `StyleSheet`**, and a small state-driven onboarding flow (no routing dependency is needed for this single guarded flow).
- Keep all application code under `app/`. Follow `DESIGN.md` for the app's visual styles; the greyscale wireframes are references for content and screen structure, not the production colour palette.
- Build the UI with **Atomic Design**: atoms → molecules → organisms → templates → screens. Components receive their content and callbacks through props; screen/flow state and data access stay above the reusable components.
- There is no backend. Import mock JSON directly and simulate service calls, including a configurable save failure.
- Use English UI copy exactly as written in `stories/01-club-owner-first-login/1-story.md` and the accepted final wireframe, without introducing extra fields or club data.

## Screens/pages and IDs

| Page | Screen IDs | Responsibility and data |
| --- | --- | --- |
| `WelcomeEmailScreen` | S1 | Render the welcome email and its **Log in to Club Manager** action. Uses the owner email/greeting from `app/src/mocks/onboarding.json`. Starting the link flow calls the simulated link-check service. |
| `CheckingLinkScreen` | S2 | Show the checking indicator and exact “Checking your link…” copy while `checkLink()` resolves. Routes to the password screen, link error, or current saved step according to service result and persisted draft. |
| `PasswordStepScreen` | S3, E4, E5 | Collect read-only email, password and repeat password; show password rules beside the password field. Validate minimum 8 characters, at least one letter and one number, and matching passwords. Keep values and focus the first invalid field on failure. |
| `ProfileStepScreen` | S4, E6, E7 | Collect first name, last name and optional mobile number. Accept digits only, up to 9 digits; validate non-empty first/last names and 9 digits when phone is provided. Back returns to S3 without losing data. |
| `ClubSetupScreen` | S5, E8, E9, E10, E11, E12, E13 | Collect club name, city, address, postal code, editable prefilled contact email, and optional JPG/PNG logo. Validate required fields, 5-digit postal code, email format, image type and size under 2 MB. `E13` displays the save-failure banner and retry action while retaining all values. Back returns to S4 without losing data. |
| `FirstVisitDashboardScreen` | S6 | Show “Your club is ready” and the single in-scope main action **Add your first users** after successful setup. The action is presentational/out of scope for this story; it does not implement Story 02. |
| `LinkErrorScreen` | E1, E2, E3 | Render the corresponding expired, already-used, or invalid link message. E1/E2 offer **Send me a new link** and then show the shared confirmation state; E3 shows the support address and no continue action. Error kind and callbacks are props. |
| `NewLinkConfirmationScreen` | E1, E2 | Show the exact confirmation with the masked email after the simulated resend action. |

`OnboardingFlow` is the flow controller, not a visual page: it owns current screen, form draft, link state and navigation callbacks. It prevents skipping unfinished setup and resumes the saved current step when the same valid link is reopened. Put the matching screen IDs in a comment at the top of each screen file.

## Atomic component inventory

### Atoms — `app/src/components/atoms/`

| Component | Props (summary) | Used by |
| --- | --- | --- |
| `AppText` | `children`, `variant`, optional `color`, `accessibilityRole` | All screens and composed components; typography comes from theme tokens. |
| `AppButton` | `label`, `onPress`, `variant`, `disabled`, `loading`, `accessibilityLabel` | Form actions, email action, resend/retry actions, dashboard action. |
| `TextInputControl` | `value`, `onChangeText`, `secureTextEntry`, `keyboardType`, `editable`, `maxLength`, accessibility props | `FormField` and read-only email field. |
| `ActivityIndicator` | `size`, optional `label` | S2 and loading buttons. |
| `ProgressIndicator` | `currentStep`, `totalSteps` | S3–S5 onboarding header. |
| `InlineErrorText` | `message`, `accessibilityLiveRegion` | Form-field errors and link/service messages. |
| `LogoPreview` | `uri`, `accessibilityLabel` | `LogoUploadField`. |

### Molecules — `app/src/components/molecules/`

| Component | Props (summary) | Used by |
| --- | --- | --- |
| `FormField` | `label`, `value`, `onChangeText`, input options, `error`, `helperText`, `inputRef` | S3, S4 and S5; links the visible label and error to its input. |
| `PasswordRules` | `password`, `showErrors` | S3; displays the rules next to the password field and indicates their status. |
| `FormActions` | `primaryLabel`, `onPrimary`, optional `secondaryLabel`, `onSecondary`, `loading`, `disabled` | S3–S5; keeps Back/Continue/Finish setup actions consistent. |
| `StepHeader` | `step`, `title`, optional `description` | S3–S5. |
| `StatusBanner` | `message`, `tone`, optional action label/callback | E13 save failure and resend confirmation. |
| `LinkStatusMessage` | `title`, `message`, optional support email | E1, E2 and E3. |
| `ImagePickerField` | `label`, `value`, `onSelect`, `error` | S5; displays and clears an accepted logo file. |

### Organisms — `app/src/components/organisms/`

| Component | Props (summary) | Used by |
| --- | --- | --- |
| `PasswordForm` | current values, `onChange`, `onSubmit`, `onBack`/step callbacks, errors, busy state | S3; composes email, password fields, rules and Continue action. |
| `ProfileForm` | profile values, `onChange`, `onSubmit`, `onBack`, errors, busy state | S4; composes the three profile fields and Back/Continue actions. |
| `ClubSetupForm` | club values, `onChange`, `onSubmit`, `onBack`, errors, banner state, busy state | S5; composes club fields, logo selection and Back/Finish setup actions. |
| `WelcomeEmailContent` | `email`, `onOpenLink` | S1. |
| `DashboardWelcome` | `clubName`, `onAddUsers` | S6. |

### Templates — `app/src/components/templates/`

| Component | Props (summary) | Used by |
| --- | --- | --- |
| `OnboardingTemplate` | `children`, `step`, `onBack`, optional bottom content | S3–S5; common safe-area, progress and content layout. Back is omitted where the screen has no Back action. |
| `MessageTemplate` | `children`, optional `actions` | S1 and link-error/confirmation pages. |
| `DashboardTemplate` | `children` | S6; page surface and content spacing. |

No repeated UI will be copied between pages; forms and layout pieces are composed from the shared atomic components above.

## Data and simulated services

- `app/src/mocks/onboarding.json`: invented owner details using an `@example.com` email, masked-email display source, editable prefilled club contact email, and initial club/profile values. No real personal data.
- `app/src/mocks/settings.json`: manual test switches for `linkScenario` (`valid`, `expired`, `used`, `invalid`), session duration (default 90 minutes, shorten-able for expiry tests), simulated API delay, and `saveFails` (default false). The resend action is simulated; no email is sent.
- Persist only the in-progress draft and link-open timestamp locally (Expo-compatible storage) so Back and reopening a valid in-progress link retain values. Clear/mark the one-time link as used only after S5 saves successfully.
- `app/src/services/api.ts`: delay-backed `checkLink`, `requestNewLink`, and `finishSetup` functions. `finishSetup` reads the settings switch to simulate E13; the UI retains the draft and allows retry. No screen imports mock files or settings directly; the flow/service boundary supplies the data.
- Logo selection uses an Expo image-picker API. Validate JPG/PNG and the 2 MB limit immediately; reject invalid selections rather than retaining them. Add only the Expo dependency required for this native selection.

## Styling ownership

- Global design tokens live in `app/src/theme/tokens.ts`: map the colours, Roboto type scale, spacing, radii and component values from `DESIGN.md`. Components must use these tokens rather than hard-coded visual values.
- `app/src/theme/typography.ts` (or an equivalent single theme module) defines reusable text variants from the `DESIGN.md` type tokens.
- Component-local `StyleSheet.create` blocks own layout and composition only: e.g. field spacing in `FormField`, field arrangements in forms, safe-area/padding in templates, and screen-specific structure in pages. They reference shared theme tokens for visual values.
- Use native labels/accessibility associations, accessible button names, announce validation errors, and move focus to the first invalid input after failed Continue/Finish setup. Keep error text adjacent to and programmatically associated with its field.

## Proposed app structure

```text
app/
  package.json
  app.json
  tsconfig.json
  App.tsx
  src/
    components/
      atoms/
      molecules/
      organisms/
      templates/
    screens/
      WelcomeEmailScreen.tsx
      CheckingLinkScreen.tsx
      PasswordStepScreen.tsx
      ProfileStepScreen.tsx
      ClubSetupScreen.tsx
      FirstVisitDashboardScreen.tsx
      LinkErrorScreen.tsx
      NewLinkConfirmationScreen.tsx
    flows/OnboardingFlow.tsx
    mocks/onboarding.json
    mocks/settings.json
    services/api.ts
    theme/tokens.ts
    theme/typography.ts
    types/onboarding.ts
```

## Source discrepancies to resolve during implementation

- `1-story.md` is authoritative. The accepted v3 prompt/image labels the save-failure banner as E12 in one place, but the story defines **E12** as an invalid JPG/PNG type and **E13** as “We could not save your club. Try again.” The app and screen IDs will follow the story: E12 is logo type; E13 is saving failure.
- The final prompt calls the mobile app React Native. This plan therefore selects React Native/Expo rather than browser React; if “React” was intended specifically as a web app, revise this plan before implementation.

## Approval gate

This file is only the implementation plan. Do not create or modify app code until the plan is approved.
