# Story 01: Club owner's first login

## Story

As a **club owner**, I want to **log in for the first time using a one-time link sent to my email inbox**, so that I can set up my club and start using the app.

## Prerequisites

- The club owner registered the club through the sign-up form on our website.
- The platform created the owner's account (with no password yet) and sent a welcome email with a one-time login link.
- The link can be opened within 24 hours of being sent. Once opened, the owner has 1 hour 30 minutes to finish the onboarding; if that time runs out, the link expires.
- The link is used up only when the owner finishes the onboarding (S5); from then on it cannot be used again.
- The owner has opened the email and clicks the link.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S1 | Welcome email | Greeting, short explanation, button **Log in to Club Manager** |
| S2 | Checking your link | Loading indicator and the text "Checking your link…" |
| S3 | Step 1 of 3: Create your password | Email (read-only), password, password rules shown next to the field; button **Continue** |
| S4 | Step 2 of 3: Your profile | First name, last name, mobile phone (optional, digits only); buttons **Back**, **Continue** |
| S5 | Step 3 of 3: Your club | Club name, city, address, postal code, club contact email (prefilled, editable), logo (optional); buttons **Back**, **Finish setup** |
| S6 | Dashboard, first visit | "Your club is ready" and one main action: **Add your first users** |

Onboarding cannot be skipped: until S5 is finished, any page of the app takes the owner back to the current step.

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | The link is older than 24 hours, or the owner opened it more than 1 h 30 min ago and has not finished the onboarding | "This link has expired" | **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com" |
| E2 | The link was already used | "This link has already been used" | **Send me a new link** → same confirmation as E1 |
| E3 | The link is not valid (unknown or damaged) | "This link is not valid" and "Open the latest email we sent you, or write to support@example.com" | No button: the owner goes back to the email |
| E4 | S3: password does not meet the rules | Under the password field: "Use at least 8 characters, with a letter and a number." | Correct the password |
| E5 | S4: first name or last name is empty | Under the empty field: "Enter your first name." (or last name) | Fill in the field |
| E6 | S4: mobile phone is filled in but not valid | Under the phone field: "Enter a 9-digit mobile phone number." | Correct the number, or clear it (it is optional) |
| E7 | S5: club name, city or address is empty | Under the empty field: "This field is required." | Fill in the field |
| E8 | S5: postal code is not 5 digits | Under the field: "Enter a 5-digit postal code." | Correct the postal code |
| E9 | S5: club contact email is not valid | Under the field: "Enter a valid email address." | Correct the email |
| E10 | S5: logo is bigger than 2 MB | Under the logo field: "The logo must be smaller than 2 MB." | Choose a smaller image |
| E11 | S5: logo is not a JPG or PNG image | Under the logo field: "The logo must be a JPG or PNG image." If the file is also too big, E10 is shown too | Choose another file |
| E12 | Saving fails when the owner clicks **Finish setup** | Error banner at the top of S5: "We could not save your club. Try again." | **Try again** (the data stays on screen) |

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
4. **Given** an unknown or damaged link, **when** the owner opens it, **then** they see E3 and no button to continue.
5. **Given** a password shorter than 8 characters or without a letter and a number, **when** the owner clicks **Continue** on S3, **then** they see E4 under the password field and stay on S3.
6. **Given** an empty first name or last name in S4, **when** the owner clicks **Continue**, **then** they see E5 under that field and stay on S4.
7. **Given** the phone field in S4, **when** the owner types a letter or a 10th digit, **then** it is not accepted; and **given** a mobile phone with fewer than 9 digits in S4, **when** the owner clicks **Continue**, **then** they see E6; and **given** an empty phone, **when** they click **Continue**, **then** they move to S5.
8. **Given** an empty club name, city or address in S5, **when** the owner clicks **Finish setup**, **then** they see E7 under each empty field.
9. **Given** a postal code that is not 5 digits in S5, **when** the owner clicks **Finish setup**, **then** they see E8 under the postal code field.
10. **Given** a club contact email without a valid format in S5, **when** the owner clicks **Finish setup**, **then** they see E9 under the email field.
11. **Given** a logo bigger than 2 MB in S5, **when** the owner selects it, **then** they see E10 under the logo field and the file is not kept.
12. **Given** a file that is not a JPG or PNG in S5, **when** the owner selects it, **then** they see E11 under the logo field and the file is not kept; and if the file is also bigger than 2 MB, they see E10 and E11 together.
13. **Given** the save service is set to fail in the settings file, **when** the owner clicks **Finish setup** with valid data, **then** they see E12 at the top of S5, the data is still filled in, and **Try again** repeats the save.
14. **Given** the owner is on S4 or S5 with data already entered, **when** they click **Back**, **then** the previous step opens with that data still filled in.
15. **Given** all data is valid and the save succeeds, **when** the owner clicks **Finish setup**, **then** they reach S6 "Your club is ready".
16. **Given** the owner has not finished S5, **when** they open any other page of the app, **then** they are taken back to the current onboarding step.
17. **Given** the owner has not finished S5, **when** they open the same link again, **then** the link is still accepted and they are taken to the current onboarding step, with the data they had already entered still filled in.
18. **Given** the owner has finished S5 and reached S6, **when** they open the same link again, **then** they see E2.
19. **Given** the owner opened the link more than 1 h 30 min ago and has not finished S5 (the time limit can be shortened in the settings file), **when** they click **Continue** or **Finish setup**, or open the link again, **then** they see E1 and **Send me a new link** shows the confirmation with the masked email.
