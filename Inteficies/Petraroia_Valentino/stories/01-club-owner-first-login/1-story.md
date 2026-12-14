# Story 01: Club owner's first login

> Review every rule and acceptance criterion before step 2; this story is the source of truth for the wireframes and components.

## Story

As a **club owner**, I want to **log in for the first time using a one-time link sent to my email inbox**, so that I can set up my club and start using the app.

## Prerequisites

- The club owner registered the club through the sign-up form on our website.
- The platform created the owner's account (with no password yet) and sent a welcome email with a one-time login link.
- The link can be opened within 24 hours of being sent. Once opened, the owner has 1 hour 30 minutes to finish onboarding; if that time runs out, the link expires.
- The link is used up only when the owner finishes onboarding (S5); from then on it cannot be used again.
- The owner has opened the email and clicks the link.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S1 | Welcome email | Greeting, short explanation, button **Log in to Club Manager** |
| S2 | Checking your link | Loading indicator and the text "Checking your link…" |
| S3 | Step 1 of 3: Create your password | Email (read-only), password, repeat password, password rules shown next to the password field; button **Continue** |
| S4 | Step 2 of 3: Your profile | First name, last name, mobile phone (optional, digits only); buttons **Back**, **Continue** |
| S5 | Step 3 of 3: Your club | Club name, city, address, postal code, club contact email (prefilled, editable), logo (optional); buttons **Back**, **Finish setup** |
| S6 | Dashboard, first visit | "Your club is ready" and one main action: **Add your first users** |

Onboarding cannot be skipped: until S5 is finished, any page of the app takes the owner back to the current step.

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | The link is older than 24 hours, or the owner opened it more than 1 hour 30 minutes ago and has not finished onboarding | "This link has expired" | **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com" |
| E2 | The link was already used after the owner finished setup | "This link has already been used" | **Send me a new link** → the same confirmation as E1 |
| E3 | The link is unknown or damaged | "This link is not valid" and "Open the latest email we sent you, or write to support@example.com" | No continue button; the owner returns to the email or contacts support |
| E4 | S3: the password has fewer than 8 characters, or has no letter or no number | Under the password field: "Use at least 8 characters, with a letter and a number." | Correct the password |
| E5 | S3: the passwords do not match | Under the repeat-password field: "Passwords do not match." | Enter the same password in both fields |
| E6 | S4: the first name or last name is empty | Under the empty field: "Enter your first name." or "Enter your last name." | Fill in the field |
| E7 | S4: the mobile phone contains non-digits or does not contain exactly 9 digits | Under the phone field: "Enter a 9-digit mobile phone number." | Enter 9 digits or clear the optional field; letters and a 10th digit are not accepted |
| E8 | S5: the club name, city or address is empty | Under each empty field: "This field is required." | Fill in the field |
| E9 | S5: the postal code is not 5 digits | Under the postal-code field: "Enter a 5-digit postal code." | Correct the postal code |
| E10 | S5: the club contact email has an invalid format | Under the email field: "Enter a valid email address." | Correct the email |
| E11 | S5: the selected logo is larger than 2 MB | Under the logo field: "The logo must be smaller than 2 MB." | Choose a smaller image; do not keep the invalid file |
| E12 | S5: the selected logo is not a JPG or PNG image | Under the logo field: "The logo must be a JPG or PNG image." If it is also too large, show E11 too | Choose a JPG or PNG image |
| E13 | Saving fails when the owner clicks **Finish setup** | Error banner at the top of S5: "We could not save your club. Try again." | **Try again**; keep the entered data on screen |

## Out of scope

- The registration form on the website and the sending of real emails.
- Logging in with email and password (another story).
- Password recovery (another story).
- Creating users (Story 02 of the previous assignment). This story ends when the owner reaches S6, so what **Add your first users** does is not part of it.
- Any backend: data comes from JSON files and server calls are simulated.

## Acceptance criteria

Written as *Given / When / Then*. Each one must be checkable by hand in the running app.

1. **Given** a valid, unused link, **when** the owner opens it, **then** they see S2 and then S3, with their email shown read-only.
2. **Given** a link older than 24 hours, **when** the owner opens it, **then** they see E1, and clicking **Send me a new link** shows the confirmation with the masked email.
3. **Given** a link that was already used, **when** the owner opens it, **then** they see E2, and **Send me a new link** shows the confirmation with the masked email.
4. **Given** an unknown or damaged link, **when** the owner opens it, **then** they see E3 with the support address and no button to continue.
5. **Given** a password shorter than 8 characters or without a letter and a number, **when** the owner clicks **Continue** on S3, **then** they see E4 under the password field and stay on S3.
6. **Given** different values in the password and repeat-password fields, **when** the owner clicks **Continue** on S3, **then** they see E5 under the repeat-password field and stay on S3.
7. **Given** an empty first name or last name on S4, **when** the owner clicks **Continue**, **then** they see E6 under each empty field and stay on S4.
8. **Given** the owner types a letter or a 10th digit in the S4 phone field, **then** it is not accepted; **given** a phone with fewer than 9 digits, **when** they click **Continue**, **then** they see E7; **given** an empty phone, **when** they click **Continue**, **then** it is accepted because it is optional.
9. **Given** an empty club name, city or address on S5, **when** the owner clicks **Finish setup**, **then** they see E8 under each empty field.
10. **Given** a postal code that is not 5 digits on S5, **when** the owner clicks **Finish setup**, **then** they see E9 under the postal-code field.
11. **Given** a club contact email with an invalid format on S5, **when** the owner clicks **Finish setup**, **then** they see E10 under the email field.
12. **Given** a logo larger than 2 MB on S5, **when** the owner selects it, **then** they see E11 and the invalid file is not kept.
13. **Given** a file that is not a JPG or PNG on S5, **when** the owner selects it, **then** they see E12 and the invalid file is not kept; if it is also larger than 2 MB, they see E11 and E12 together.
14. **Given** the save service is set to fail, **when** the owner clicks **Finish setup** with valid data, **then** they see E13 at the top of S5, their data remains on screen, and **Try again** repeats the save.
15. **Given** the owner is on S4 or S5 with data already entered, **when** they click **Back**, **then** the previous step opens with that data still filled in.
16. **Given** all data is valid and the save succeeds, **when** the owner clicks **Finish setup**, **then** they reach S6 and see "Your club is ready".
17. **Given** the owner has not finished S5, **when** they open any other page of the app, **then** they are taken back to the current onboarding step and cannot skip setup.
18. **Given** the owner has not finished S5, **when** they open the same link again, **then** the link is still accepted and they are taken to the current onboarding step with the data they had already entered still filled in.
19. **Given** the owner opened the link more than 1 hour 30 minutes ago and has not finished S5, **when** they click **Continue** or **Finish setup**, or open the link again, **then** they see E1 and **Send me a new link** shows the confirmation with the masked email. The time limit can be shortened in the settings file for testing.
