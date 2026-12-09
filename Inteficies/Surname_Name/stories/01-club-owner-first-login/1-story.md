# Story 01: Club owner's first login

> This file is partly done for you. Complete every section marked **TODO** before you start step 2.

## Story

As a **club owner**, I want to **log in for the first time using a one-time link sent to my email inbox**, so that I can set up my club and start using the app.

## Prerequisites

- The club owner registered the club through the sign-up form on our website.
- The platform created the owner's account (with no password yet) and sent a welcome email with a one-time login link.
- The link is valid for 24 hours and can be used only once.
- The owner has opened the email and clicks the link.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S1 | Welcome email | Greeting, short explanation, button **Log in to Club Manager** |
| S2 | Checking your link | Loading indicator and the text "Checking your link…" |
| S3 | Step 1 of 3: Create your password | Email (read-only), password, repeat password, password rules; button **Continue** |
| S4 | Step 2 of 3: Your profile | First name, last name, mobile phone (optional); buttons **Back**, **Continue** |
| S5 | Step 3 of 3: Your club | Club name, city, address, postal code, club contact email (prefilled, editable), logo (optional); buttons **Back**, **Finish setup** |
| S6 | Dashboard, first visit | "Your club is ready" and one main action: **Add your first users** |

Onboarding cannot be skipped: until S5 is finished, any page of the app takes the owner back to the current step.

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | The link is older than 24 hours | "This link has expired" | **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com" |
| E2 | **TODO** The link was already used | | |
| E3 | **TODO** The link is not valid | | |
| E4… | **TODO** Validation errors in S3, S4 and S5 (one row per rule: password rules, passwords that do not match, required fields, phone and postal code formats, logo too big or not an image) | | |
| E… | **TODO** Saving fails when the owner clicks **Finish setup** | | |

## Out of scope

- The registration form on the website and the sending of real emails.
- Logging in with email and password (another story).
- Password recovery (another story).
- Creating users (Story 02 of the previous assignment).
- Any backend: data comes from JSON files and server calls are simulated.

## Acceptance criteria

Written as *Given / When / Then*. Each one must be checkable by hand in the running app.

1. **Given** a valid, unused link, **when** the owner opens it, **then** they see S2 and then S3, with their email shown read-only.
2. **Given** a link older than 24 hours, **when** the owner opens it, **then** they see E1, and clicking **Send me a new link** shows the confirmation with the masked email.
3. **TODO**: one criterion for each remaining row of the errors table.
4. **TODO**: **Back** keeps the data already entered.
5. **TODO**: the owner reaches S6 after a successful **Finish setup**.
6. **TODO**: onboarding cannot be skipped.
