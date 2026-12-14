# Step 2, wireframes: final prompt

- Agent and model: Claude app (Claude Opus 5.5), drawing the wireframes as SVG generated with Python
- Platform: mobile (iPhone / iOS)

## Final prompt

The single prompt that, sent in a **new session**, produces the accepted result. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Read AGENTS.md and stories/02-club-owner-firts-users/1-story.md. The story is the source of truth: use its screen IDs (S1, S1b, S2 to S5, E1 to E7) and its exact texts, button labels and fields. Do not rephrase them and do not invent extra content, stats or fields beyond what is listed here.

Create a storyboard of LOW-FIDELITY GREYSCALE WIREFRAMES for an iPHONE on a single wide canvas artboard (4040 x 2424 px). White background, Arial/Helvetica, no design system, no emoji, no gradients, no real branding. Output one SVG (and a PNG of it).

TITLE (top-left at x 60, y 80, 34px bold, #222): "As a club owner, I want to add my first user(s)"
LEGEND below it (y 125, 15px), drawn with real arrows: "[blue arrow] = navigation · [red arrow] and text = error (in red) · [‹ chevron] (top left) = back to the previous screen"

SCREEN STYLE (iPhone)
- Each screen is a 390x844 phone frame: 2px #333 border, 48px rounded corners.
- iOS details on every frame: status bar with "9:41" (15px bold, left), a black Dynamic Island pill (124x34, centred, 11px from the top), signal bars and a battery on the right; a home indicator bar (134x5, #333, rounded) 16px above the bottom edge.
- A minimal back chevron "‹" (2.5px #333 stroke) at the top left (about 76px from the top) on every screen EXCEPT S1.
- 16px side margins. The bottom buttons sit above the home-indicator safe area: 48px tall, from y 742 to 790 inside the frame, full width (358px) unless said otherwise.
- Every frame has its ID and name as a bold 20px title 16px above it.
- Screen headings: 26px bold #222.
- Inputs: white, 1.5px #888 border, 6px radius, 48px tall, with a visible 14px bold label above. Buttons: #d4d4d4 background, 1.5px #8c8c8c border, 6px radius, 16px bold text.
- Images are white boxes with a 1.5px #888 border and an X corner to corner.
- Yellow sticky notes (#fff2a0, 230px wide, 14px text, soft shadow, rotated -1.5deg) placed in the gap to the right of each frame, with short annotations of the behaviour.

LAYOUT
- 6 columns, frame x positions: 60, 710, 1360, 2010, 2660, 3310 (260px gaps).
- Row 1 (frames top at y 240), happy path: S1, S1b, S2, S3, S4, S5.
- Row 2 (frames top at y 1520), errors: column 3 "E1, E2, E4 Add user (S3)", column 4 "E3, E7 Add user (S3)", column 5 "E5 Add user (S3)", column 6 "E6 User detail (S5)". Column 1 and 2 of row 2 stay empty.

SCREENS
- "S1 Dashboard (S6 of Story 01)", no back chevron: heading "Your club is ready"; below it a 2x2 grid of square tiles (171x171, 16px gap, 1.5px #888 border, 8px radius), each with a 56x56 image box and a 16px bold label: Calendar, Users (top row); About the club, Other (bottom row).
- "S1b Users section": heading "Users"; bottom button "Add your first users".
- "S2 Users, empty list": heading "Users"; centred grey text "No users yet"; bottom button "Add your first user".
- "S3 Add user": heading "Add user"; fields First name, Last name, Email; Role = two options side by side (Athlete, Coach) with radio circles; Group = label "Group", grey 13px helper "Athlete: one group. Coach: one or more groups.", then four options in ONE row: Sprint, Distance, Jumps, Throws (44px tall). If the role is Athlete the options have radio circles (one choice); if Coach they have square checkboxes (one or more); if no role is chosen they are disabled: light grey text and dashed borders. Bottom: two buttons side by side, "Cancel" (left) and "Save user" (right). Filled with: Laura / Martin / laura.martin@example.com / Coach / Sprint and Jumps checked.
- "S4 Users, with users": grey banner "User added." (#eee, 44px tall) under the back chevron; heading "Users"; a list of 6 rows (72px each, thin #ddd lines between them). Each row: name (16px bold), a small bordered role label (12px) next to the name, the email below (14px grey) and a grey ">" on the right. Rows: Marc Soler (Coach, marc.soler@example.com), Anna Vidal (Athlete, anna.vidal@example.com), Jordi Pons (Athlete, jordi.pons@example.com), Marta Roig (Coach, marta.roig@example.com), Pau Ferrer (Athlete, pau.ferrer@example.com), Laura Martin (Coach, laura.martin@example.com) = the new user, last. Bottom button "Add user".
- "S5 User detail": heading "Marc Soler"; label/value pairs (14px bold label, 16px value, thin #ddd line under each): Email marc.soler@example.com, Role Coach, Groups Sprint, Distance, Date added 2 December 2026. Bottom button "Back to users".

ERROR FRAMES (row 2). Error text in red (#d62828), 14px, directly under its field; fields with an error get a red border.
- "E1, E2, E4 Add user (S3)": First name empty -> "Enter a first name."; Last name empty -> "Enter a last name."; Email "laura.example.com" -> "Enter a valid email address."; no role -> "Choose a role."; Group disabled (dashed, no error).
- "E3, E7 Add user (S3)": Laura / Martin / Email "MARC.SOLER@EXAMPLE.COM" -> "A user with this email already exists in your club."; role Athlete; no group chosen (radio options with red borders) -> "Choose a group."
- "E5 Add user (S3)": at the top, under the back chevron, a banner with a 2px red border: bold red text "We could not save the user. Try again." and a "Try again" button inside it. Below it the form, still filled as in S3 (Laura, Martin, laura.martin@example.com, Coach, Sprint and Jumps).
- "E6 User detail (S5)": centred 18px bold text "This user could not be found"; bottom button "Back to users".

ARROWS (straight lines, 2px, filled arrowhead, 15px labels in the arrow's colour)
- Blue (#1f5fd6), navigation, always starting at the clicked control:
  1. S1 "Users" tile (right edge) horizontally to S1b. Label "Users".
  2. S1b "Add your first users" horizontally to S2. Label "Add your first users".
  3. S2 "Add your first user" to S3, through the upper half of the button. Label above: "Add your first user".
  4. S3 "Cancel" back to S2, through the lower half of the button (parallel to arrow 3). Label below: "Cancel: back to the previous list (S2, or S4)".
  5. S3 "Save user" to S4, upper half. Label above: "Save user (valid data)".
  6. S4 "Add user" back to S3, lower half (parallel to arrow 5). Label below: "Add user".
  7. S4 first row (Marc Soler, right edge) horizontally to S5. Label "Click a user".
  8. S5 "Back to users" diagonally up-left to the right edge of S4 (about 340px below its top). Label "Back to users".
- Red (#d62828), errors, going down from the control that triggers them:
  9. Three arrows that start together at the bottom of S3 "Save user" and fan down to the top edge of each S3 error frame, 330px from its left edge, so they never touch the frame titles: to "E1, E2, E4" (label "Save user: empty or invalid fields"), straight down to "E3, E7" (label "Save user: email already used, or no group chosen"), and to "E5" (label "Save user: saving fails").
  10. From the right edge of the 4th row in S4 (Marta Roig) diagonally down to the left edge of E6, 100px below its top. Label "User does not exist".
- Arrows must not cross any screen, the home indicator or any text. Place every label so that no line passes through it.

STICKY NOTES (to the right of each frame)
- S1: "Dashboard of Story 01 (S6). Only the Users tile is part of this story; Calendar, About the club and Other are out of scope."
- S1b: "If the club already has users (settings file), Add your first users opens S4 directly instead of S2."
- S2: "Shown when the club has no users yet (first visit, set in the settings file)."
- S3: "Opens with all fields empty and no role chosen (from S2 or S4). Group: an Athlete has exactly one group (radio); a Coach has one or more (checkboxes). Disabled until a role is chosen. Here it is filled with valid data before Save user. Cancel: back to the previous list, nothing is added."
- S4: "The list comes from a JSON file with 5 or more users. After saving: "User added." at the top and the new user in the list."
- S5: "Opened by clicking a user in S4: full name, email, role, groups, date added. Back to users returns to S4."
- E1, E2, E4: "Save user with empty first name, empty last name, invalid email and no role. Each error is under its field; the owner stays on S3. Group stays disabled while no role is chosen."
- E3, E7: "E3: the email belongs to Marc Soler (marc.soler@example.com); upper and lower case count as equal. E7: a role is chosen but no group. Nothing is added."
- E5: "Save is set to fail in the settings file. The data stays on screen; Try again repeats the save."
- E6: "The user does not exist (removed or wrong link). Back to users returns to the list."

When done, tell me what you drew, which IDs are covered, and any assumption or ambiguity you found in the story.
```

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: 5 happy-path screens (S1–S5), errors E1–E6, blue/red arrows, sticky notes | First version of the storyboard |
| v2 | iPhone frame (Dynamic Island, home indicator, bottom safe area); back chevron on every screen except S1; new title "As a club owner, I want to add my first user(s)"; S1 becomes a dashboard with 4 tiles (Calendar, Users, About the club, Other) and a new screen S1b Users section holds **Add your first users** | The app is for iOS; every screen needs a way back; the dashboard has more sections than users (Aleix) |
| v3 | Group selector in S3 (Athlete: one group with radios; Coach: one or more with checkboxes; disabled until a role is chosen); new error E7 "Choose a group."; groups shown in S5; `1-story.md` updated to match (S1, S1b, groups, E7, back arrow, 19 acceptance criteria) | Athletes belong to one group and coaches can coach one or many (Aleix) |
