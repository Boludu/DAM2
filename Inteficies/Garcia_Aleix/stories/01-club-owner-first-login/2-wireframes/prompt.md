# Step 2, wireframes: final prompt

- Agent and model: Claude Code with Claude Design
- Platform: mobile

## Final prompt

The single prompt that, sent in a **new session**, produces the accepted result. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Read AGENTS.md and stories/01-club-owner-first-login/1-story.md. The story is the source of truth: use its screen IDs (S1 to S6, E1 to E12) and its exact texts, button labels and fields. Do not rephrase them and do not invent extra content, stats or fields.

Create a storyboard of LOW-FIDELITY GREYSCALE WIREFRAMES for MOBILE (phone) on a single wide canvas artboard. White background, Arial/Helvetica, no design system, no emoji, no gradients, no real branding.

TITLE (top-left, 34px bold, #222): "Story 01: Club owner's first login"
LEGEND below it (15px): "[blue arrow] = navigation · [red arrow and text] = error"

SCREEN STYLE
- Each screen is a 390x844 phone frame: thin #333 border, rounded corners, a simple status bar at the top.
- App screens use the full width of the phone with 16px side margins on a white background, and the primary button at the bottom. S1 is rendered as an email message view inside the phone.
- Every frame has its ID and name as a bold 20px title above it (for example "S3 Step 1 of 3: Create your password").
- Inputs: white, 1.5px #888 border, 6px radius, 48px tall; read-only inputs #eee. Buttons: #d4d4d4 background, 1.5px #8c8c8c border, 6px radius, bold text. Each field has a visible label.
- Logos and images are white boxes with a 1.5px #888 border and an X corner to corner. The logo upload in S5 is the same kind of box.
- Yellow sticky notes (#fff2a0, 14px, soft shadow, rotated -1.5deg) next to each frame, with short annotations of the behaviour.

LAYOUT
- Row 1: the happy path S1, S2, S3, S4, S5, S6 left to right.
- Row 2: link errors E1, E2, E3, plus the E1 confirmation state ("We have sent a new link to m****@example.com").
- Row 3: validation errors drawn on their own screen: S3 with E4; S4 with E5 and E6; S5 with E7, E8, E9, E10 and E11 visible at once; S5 with the E12 banner at the top.
- A frame that shows several errors must list their IDs in its title. Error text goes in red (#d62828) under the field, as the story says.

ARROWS (straight, 2px, filled arrowhead)
- Blue (#1f5fd6) for navigation, always starting at the control that is clicked: S1 button to S2, S2 to S3, S3 Continue to S4, S4 Continue to S5, S5 Finish setup to S6. Back buttons in S4 and S5 go to the previous step with a note "data is kept".
- Red (#d62828) for errors, going down from the control that triggers them: the S1 button to E1, E2 and E3, each Continue or Finish setup to its error frame, and Send me a new link to the confirmation.
- Arrows must not cross any screen or text.
- Add a sticky note that explains: onboarding cannot be skipped, the link is used up only when S5 is finished, and the owner has 1 hour 30 minutes after opening the link to finish.

When done, tell me what you drew, which IDs are covered, and any assumption or ambiguity you found in the story.
```

Tested in a new session on: 2026-12-10. Result: the wireframes of `final/story-01-wireframes.png` (S1 to S6 and E1 to E12 all drawn).

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: a short description of the story, written by us, for mobile view (`iterations/story-01-wireframes-v1.png`, `transcripts/session-1-v1.md`). | Starting point. |
| v2 | Prompt rewritten in detail (layout, sizes, exact copy, arrows) and switched to desktop web (`iterations/story-01-wireframes-v2-web.png`, `transcripts/session-2-v2-web.md`). | Aleix: mobile to web seemed to fit the app better. Valentino: the password rules must always be visible, not only after a mistake. |
| v3 | Back to mobile (the app is a React Native app). Rewritten from `1-story.md`: screens S1 to S6 and errors E1 to E12 with their IDs and exact texts, invented content removed (dashboard stats and welcome line), phone frames, sticky notes and error screens under the happy path (`iterations/story-01-wireframes-v3.png`, `final/story-01-wireframes.png`). | Web screens are not useful for a React app, so mobile only. When the final prompt was asked from the chat history (as done in class), Claude pointed out that v1 and v2 did not match the story. |

Note: the original sessions of v1 and v2 were deleted by mistake, so the transcripts in `transcripts/` come from re-running the same prompts in new sessions on 2026-12-10. The v3 result was produced in a new session on that date.
