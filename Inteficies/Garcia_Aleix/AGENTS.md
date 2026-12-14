# Instructions for the coding agent

## Project

Front end of an app for an athletics club, built story by story. There is **no backend**.

## Folders

- `stories/NN-name/1-story.md`: the user story. **It is the source of truth.** Screen IDs (S1, S2…, E1, E2…) come from it.
- `stories/NN-name/2-wireframes/final/`: the accepted wireframes for that story.
- `stories/NN-name/3-components/`: where you write `plan.md` when asked.
- `app/`: the application code. All code goes here.
- `DESIGN.md`: the design system. Follow it for every visual style in `app/`. The wireframes stay low-fidelity and do not use it.

Do not change anything in `stories/` except `plan.md`, unless you are asked to.

## Stack

- Platform: mobile, one Expo app (React Native for iOS and Android)
- Language: TypeScript
- Styles: React Native `StyleSheet`, with the tokens of `DESIGN.md` in one global theme file (`app/src/theme.ts`)
- Project tooling: Expo
- Routing or navigation: Expo Router (file-based routes)

## Rules

1. **Plan first.** When asked to implement a story, first write `stories/NN-name/3-components/plan.md` and stop. The plan lists: the pages (one per screen or route, with its screen IDs), the components (name, props, where they are used), what data each page needs and from which JSON file, and which styles are global and which belong to a component. Write code only after the plan is approved.
2. **Pages and components.** By defrault, a page is what one route or screen shows (it holds the state and gets the data), and a component is reusable, receives everything through props and knows nothing about routes or data files. If something appears in more than one page, it most likely is a component. The "Pages and components" section may override this default criteria.
3. **Styles.** Global values (colours, font sizes, spacing, radius) come from the tokens of `DESIGN.md` and live in one global place (a global CSS file, the Tailwind theme or a `theme` file for React Native). Components use those values and never hard-code colours.
4. **Mock data.** Data comes from JSON files in `app/src/mocks/`, imported directly. Server calls are simulated in one module, `app/src/services/api`, with a short delay. Errors (such as "saving fails") can be switched on from a settings JSON file, so that every error in the story can be tested by hand.
5. **Traceability.** Name pages after their screens and write the screen IDs in a comment at the top of each page file (for example `// S3, E4, E5`).
6. **Text.** The default behaviour is to write all user-facing text in English, exactly as written in the story, and to use invented data only (emails at example.com).
7. **Accessibility.** Every field has a visible label, and errors are linked to their field. On a failed submit, the focus moves to the first field with an error.
8. **Before saying you are done:** the project builds with no errors, and you list which acceptance criteria of the story the change covers and how to check each one by hand.

## Pages and components

Architecture: **Atomic Design** (atoms, molecules, organisms, templates, pages).

- **Atoms** (`app/src/components/atoms/`): the smallest pieces with no data: `Button` (variants from DESIGN.md: filled, tonal, outlined, text, danger), `TextInput`, `Text` (headline, title, body, label styles), `Chip`, `Badge`, `Divider`.
- **Molecules** (`app/src/components/molecules/`): small groups of atoms: `FormField` (label, input, helper or error text), `Banner` (error or info), `ListItem`.
- **Organisms** (`app/src/components/organisms/`): larger sections: `OnboardingStepForm`, `ClubHeader`.
- **Templates** (`app/src/components/templates/`): layouts without content: `OnboardingLayout` (top bar, step indicator, bottom primary action).
- **Pages** (`app/src/pages/`): one per screen, named after its ID and with the IDs in a comment at the top (for example `// S3, E4, E5`). A page holds the state, reads the mock data and calls `app/src/services/api`. Expo Router files in `app/app/` only re-export the page.
- Components never import from pages, services or mock files: they receive everything through props.
- Global styles: only in `app/src/theme.ts`. Atoms and molecules use those tokens and never hard-code colours or sizes.
- Component styles: the rest of the styles belong to the component file that uses them.
