# Step 3, components: prompts

- Agent and model: Claude Code (model: Sonnet 5.5 at high effort for the complex iterations, medium for small fixes; Opus for thinking and for getting feedback from the AI)
- Platform: mobile, one Expo app (React Native)

## Final prompt

One prompt, sent from the parent folder of the project. It writes a short `plan.md` and builds without waiting for approval.

```text
Work only inside Output/Garcia_Aleix/ (relative to where this session was opened); treat it as the project root and create everything there. Do not create CLAUDE.md and do not run /init.

Read completely first:
- Output/Garcia_Aleix/AGENTS.md (follow it exactly)
- Output/Garcia_Aleix/DESIGN.md
- Output/Garcia_Aleix/stories/01-club-owner-first-login/1-story.md (source of truth: S1 to S6, E1 to E12, 19 acceptance criteria)
- Output/Garcia_Aleix/stories/01-club-owner-first-login/2-wireframes/final/story-01-wireframes.png (reference)
- Output/Garcia_Aleix/stories/02-club-owner-firts-users/1-story.md (only to know what Story 02 will reuse later; do NOT build it)

Build Story 01 completely and do not stop to ask me anything. AGENTS.md rule 1 asks for a plan first: write a short Output/Garcia_Aleix/stories/01-club-owner-first-login/3-components/plan.md (pages with screen IDs, components by Atomic Design level, JSON files, settings), but do NOT wait for approval; go on and build it right after.

Create the Expo project (TypeScript, Expo Router) in Output/Garcia_Aleix/app/ (it only has a .keep file today) and follow AGENTS.md: Atomic Design (atoms, molecules, organisms, templates, pages), StyleSheet with the tokens of DESIGN.md in app/src/theme.ts, simple JSON mocks in app/src/mocks/, simulated server calls in app/src/services/api with a short delay, and a settings JSON that switches on E1, E2, E3, E12 and shortens the 1 h 30 min limit so every error can be tested by hand.

The app starts on a Home page with two buttons, "Story 1" and "Story 2". "Story 1" opens this story at S1. "Story 2" opens a placeholder page "Coming soon" that a later session will replace with Story 02. Keep atoms, molecules, templates, theme and api service generic (no Story 01 text inside them) so Story 02 can reuse them without changing them.

Page files are named after their screens and start with a comment with their IDs (for example // S3, E4). All user-facing text in English, exactly as in the story. Mobile only.

When done, make sure the project builds with no errors (npx tsc --noEmit at least), then list which acceptance criteria (1 to 19) are covered, how to check each by hand, and the commands to run the app.
```

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompts (plan and final) | |
