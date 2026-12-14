# Story 02: As a club owner, I want to add my first user(s)

## Story

As a **club owner**, I want to **add my first user(s)**, so that **my athletes and coaches can be part of the club**.

## Prerequisites

- The club owner has finished the onboarding of Story 01 and is logged in.
- The owner is on the dashboard (S6 of Story 01, here S1), opens the **Users** tile and then clicks **Add your first users**.
- Every user has a first name, last name, email and one role: **Athlete** or **Coach**.
- Every user belongs to groups: an **Athlete** has exactly one group; a **Coach** coaches one or more groups. The groups come from a JSON file.
- The list of users comes from a JSON file with at least 5 records. A settings file decides whether the club starts with no users (first visit) or with those records.
- There is no backend: a user that is added stays only until the app is reloaded.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S1 | Dashboard (S6 of Story 01) | "Your club is ready" and four tiles: **Calendar**, **Users**, **About the club**, **Other**. Only **Users** is part of this story |
| S1b | Users section | Title "Users", button **Add your first users** |
| S2 | Users, empty list | Title "Users", text "No users yet", button **Add your first user** |
| S3 | Add user | First name, last name, email, role (Athlete or Coach), group (an Athlete chooses one group, a Coach chooses one or more; disabled until a role is chosen); buttons **Cancel**, **Save user** |
| S4 | Users, with users | Title "Users", button **Add user**, a list of users (name, role, email); after saving, the message "User added." appears at the top and the new user is in the list |
| S5 | User detail | Full name, email, role, groups, date added; button **Back to users** |

When the club already has users, **Add your first users** in S1b opens S4 directly instead of S2.

The app is shown on an iPhone. Every screen except S1 has a back arrow at the top left that returns to the previous screen.

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | S3: first name or last name is empty | Under the empty field: "Enter a first name." (or "Enter a last name.") | Fill in the field |
| E2 | S3: email is empty or has no valid format | Under the email field: "Enter a valid email address." | Correct the email |
| E3 | S3: a user with that email already exists in the club (upper and lower case count as equal) | Under the email field: "A user with this email already exists in your club." | Use another email |
| E4 | S3: no role is chosen | Under the role field: "Choose a role." | Choose Athlete or Coach |
| E5 | Saving fails when the owner clicks **Save user** | Error banner at the top of S3: "We could not save the user. Try again." | **Try again** (the data stays on screen) |
| E6 | S5: the user does not exist (for example, a removed or wrong link) | "This user could not be found" | **Back to users** |
| E7 | S3: a role is chosen but no group | Under the group field: "Choose a group." | Choose a group |

## Out of scope

- Editing or deleting users.
- Searching, filtering, sorting or paginating the list.
- Sending invitation emails to the users.
- Permissions that depend on the role.
- Importing users from a file.
- Anything of Story 01: this story starts at its dashboard.
- The **Calendar**, **About the club** and **Other** tiles of the dashboard.
- Creating, editing or deleting groups.
- Any backend: data comes from JSON files and server calls are simulated.

## Acceptance criteria

Written as *Given / When / Then*. Each one must be checkable by hand in the running app.

1. **Given** the owner is on S1, **when** they click the **Users** tile, **then** they see S1b.
2. **Given** the owner is on S1b and the club has no users, **when** they click **Add your first users**, **then** they see S2.
3. **Given** the club already has users in the settings file, **when** the owner clicks **Add your first users** in S1b, **then** they see S4 with every user of the JSON file (name, role and email).
4. **Given** the owner is on S2, **when** they click **Add your first user**, **then** they see S3 with all fields empty, no role chosen and the group field disabled.
5. **Given** the owner is on S4, **when** they click **Add user**, **then** they see S3 with all fields empty, no role chosen and the group field disabled.
6. **Given** valid data in S3 (including a role and its group or groups), **when** the owner clicks **Save user**, **then** they see S4 with the message "User added." and the new user in the list.
7. **Given** an empty first name or last name in S3, **when** the owner clicks **Save user**, **then** they see E1 under that field and stay on S3.
8. **Given** an empty email or an email without a valid format in S3, **when** the owner clicks **Save user**, **then** they see E2 under the email field.
9. **Given** an email that already belongs to a user of the club (also in different case), **when** the owner clicks **Save user**, **then** they see E3 under the email field and nothing is added.
10. **Given** no role chosen in S3, **when** the owner clicks **Save user**, **then** they see E4 under the role field.
11. **Given** the role **Athlete** is chosen in S3, **when** the owner picks a group, **then** only one group can be selected at a time.
12. **Given** the role **Coach** is chosen in S3, **when** the owner picks groups, **then** they can select one or more groups.
13. **Given** a role is chosen but no group in S3, **when** the owner clicks **Save user**, **then** they see E7 under the group field and stay on S3.
14. **Given** the save service is set to fail in the settings file, **when** the owner clicks **Save user** with valid data, **then** they see E5 at the top of S3, the data is still filled in, and **Try again** repeats the save.
15. **Given** the owner is on S3, **when** they click **Cancel**, **then** they return to the previous list and nothing is added.
16. **Given** the owner is on S4, **when** they click a user, **then** they see S5 with that user's full name, email, role, groups and date added.
17. **Given** the owner is on S5, **when** they click **Back to users**, **then** they see S4.
18. **Given** a user that does not exist, **when** the owner opens its detail, **then** they see E6 and **Back to users** returns to the list.
19. **Given** the owner is on any screen except S1, **when** they click the back arrow at the top left, **then** they return to the previous screen.
