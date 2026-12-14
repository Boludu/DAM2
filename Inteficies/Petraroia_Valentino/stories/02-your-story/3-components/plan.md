# Story 02 — implementation plan

## Screens and data

| Screen/page | IDs | Responsibility and data |
| --- | --- | --- |
| `DashboardScreen` | S1 | Club-ready dashboard with Calendar, Users, About the club and Other tiles; Users opens the Story 02 flow. No back arrow. |
| `UsersSectionScreen` | S1b | Users entry point; uses `users.json` and settings through the users service to choose empty or seeded initial state. |
| `EmptyUsersScreen` | S2 | Empty list and Add your first user action. |
| `AddUserScreen` | S3, E1–E5, E7 | Controlled form, role/group selection, field validation and simulated save/retry; groups from `groups.json`, current users from the in-memory service. |
| `UsersListScreen` | S4 | User list (seeded and in-session additions), success message after save; opens user detail. |
| `UserDetailScreen` | S5, E6 | User details or not-found state, backed by in-memory users. |

A Story 02 flow controller owns navigation history, form draft, field errors, loading/error state and the session's users. Back navigation returns to the previous Story 02 screen. Entry to Story 01 remains behind its existing onboarding flow/guard.

## Components

- Reuse `AppText`, `AppButton`, `FormField` (which uses `TextInputControl`), `StatusBanner`, `FormActions`, and theme tokens from `app/src/theme/tokens.ts`.
- Add molecule `ScreenHeader` (back callback), `ChoiceOption` (radio/checkbox selection) and `UserListItem` (user summary and selection callback).
- Add organism `DashboardTiles` (generic tile labels/actions), `UserForm` (values/errors/groups/role, callbacks) and `UsersList` (items and selection callback).
- Add generic template `StoryPageTemplate` for safe-area, scroll and optional header layout. Components receive their data and callbacks by props; no Story 02 copy in atoms, molecules or templates.
- Add `AppHomeScreen` as an app entry selector (not a Story 02 screen) for the Story 1/Story 2 buttons described in the request.

## Mock data and services

- `app/src/mocks/users.json`: at least five invented users with first/last name, `@example.com` email, Athlete/Coach role, groups and date added.
- `app/src/mocks/groups.json`: Sprint, Distance, Jumps and Throws.
- Extend `app/src/mocks/settings.json` without removing Story 01 keys, with `startWithUsers` and `userSaveFails` switches. Defaults provide a convenient empty first visit and successful save. Add `userDetailMissing` as an explicit test switch for E6.
- Extend `app/src/services/api.ts` with delay-backed user initialization/list/save/detail functions. New records live only in memory and disappear on reload; compare emails case-insensitively. Read roles/groups from JSON, require one group for Athletes and one or more for Coaches, and disable group selection until role choice.

## Styling and accessibility

Global color, typography, spacing and radius remain in `app/src/theme/tokens.ts`; reuse `AppText` typography. Component-local `StyleSheet`s define layout/selected/disabled states from tokens, with visible field labels, linked inline errors, accessible radio/checkbox semantics and focus on the first invalid field.

## Changes made while building

The supplied project differs from the requested paths: the actual Story 02 source and accepted wireframe are under `stories/02-your-story/` (`1-story.md`, `2-wireframes/final/Story2 Wireframes VF1.png`), and the Expo app has no `app/app` router, Home page, or placeholder page. Kept this plan at the requested typo-preserving path and used the actual Story 02 source/reference. Added an Expo-native `AppHomeScreen` entry selector and a React state-based `UsersFlow` instead of nested routes; Story 2 opens directly at S1. Added `StoryPageTemplate` to share Story 02 page layout without changing Story 01 templates; the existing `DashboardTemplate` was not reused because it hard-codes dashboard copy not present in the accepted Story 02 screen. The existing Story 01 flow and its incomplete-onboarding resume guard remain unchanged. Added `userDetailMissing` to settings so E6 can be checked manually.
