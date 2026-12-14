# Step 3, components: final prompt

- Agent and model: TODO (Claude Code / OpenCode 2 with model X)
- Platform: TODO (web or mobile)

## Final prompt

The single prompt that, sent in a **new session** together with your reviewed `plan.md`, produces the accepted components. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Work only inside Output/Petraroia_Valentino/ (relative to where this session was opened); treat it as the project root. Do not create CLAUDE.md and do not run /init.

Read completely first:
- Output/Petraroia_Valentino/AGENTS.md (follow it exactly)
- Output/Petraroia_Valentino/DESIGN.md
- Output/Petraroia_Valentino/stories/02-club-owner-firts-users/1-story.md (source of truth: S1, S1b, S2 to S5, E1 to E7, 19 acceptance criteria; the folder name has the typo "firts" on purpose, use it as is)
- Output/Petraroia_Valentino/stories/02-club-owner-firts-users/2-wireframes/final/story-02-wireframes.png (reference)
- Output/Petraroia_Valentino/stories/01-club-owner-first-login/3-components/plan.md and the code already in Output/Petraroia_Valentino/app/ (Story 01 is built and works)

Build Story 02 completely and do not stop to ask me anything. AGENTS.md rule 1 asks for a plan first: write a short Output/Petraroia_Valentino/stories/02-club-owner-firts-users/3-components/plan.md (pages with screen IDs, which existing components are reused, which new ones are added, JSON files, settings), but do NOT wait for approval; build right after.

Reuse Story 01 as much as possible and do not change Story 01 pages or its behaviour. Already existing and reusable: the theme (app/src/theme.ts), the atoms Text, Button, TextInput, Chip, Badge, Divider, Spinner, the molecules FormField, Banner, ListItem, the templates PageLayout and CenteredLayout, the organism MessageBlock, and the api service pattern in app/src/services/api. Add new generic components only where nothing existing fits (for example a radio option, a checkbox option, a dashboard tile, a top bar with the back arrow), at the right Atomic Design level, with no Story 02 text inside atoms, molecules or templates. If you must edit a shared component, keep it backward compatible.

Entry point: the Home page already has the buttons "Story 1" and "Story 2". Replace the placeholder behind "Story 2" (app/app/story-2.tsx and app/src/pages/ComingSoonPage.tsx; remove ComingSoonPage if nothing uses it any more) with S1 of this story (dashboard with the tiles Calendar, Users, About the club, Other), so the owner reaches it directly, without the onboarding. Keep the existing guard that sends back to the current onboarding step an owner who opened the Story 01 link and has not finished it. Use nested routes under app/app/story-2/ like story-1 does, and add a back arrow at the top left on every screen except S1 (criterion 19).

Data: simple JSON files in app/src/mocks/: users.json (at least 5 records: first name, last name, email, role Athlete or Coach, groups, date added), groups.json (Sprint, Distance, Jumps, Throws) and extend settings.json (do not remove existing keys) with: whether the club starts with no users or with the records, and whether saving fails (E5). New users are kept only in memory and are lost on reload. Server calls are simulated in app/src/services/api with a short delay (add the users functions there). Rules from the story: an Athlete has exactly one group, a Coach one or more, the group field is disabled until a role is chosen, email duplicates are compared ignoring case.

Page files are named after their screens and start with a comment with their IDs (for example // S3, E1). All user-facing text in English, exactly as in the story. Mobile only.

When done, make sure the project builds with no errors (npx tsc --noEmit at least) and that Story 01 still compiles, then list which acceptance criteria (1 to 19) are covered, how to check each by hand, how to switch each setting, and the commands to run the app. Add a section to plan.md with any change from the plan made while building.
```

Tested in a new session on: TODO (date). Result: TODO (same as the accepted version / differences)

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt | |
| v2 | TODO | TODO |
