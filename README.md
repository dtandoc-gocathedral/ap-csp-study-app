# AP CSP Study App

A local-first AP Computer Science Principles study and review app for students and teachers. The app combines the AP CSP study guide content with the relay race classroom game and turns them into an interactive Next.js web experience.

## What is included

- Home dashboard with AP CSP Big Idea progress cards
- Study guide mode organized by `CRD`, `DAT`, `AAP`, `CSN`, and `IOC`
- Adaptive practice mode with immediate feedback
- Flashcards with review tracking
- Code tracing mode with trace tables and index warnings
- Relay race classroom game with team setup, round navigation, answer reveals, scoring, and lightning round
- Progress review with local mistake tracking and suggested next steps
- Teacher-friendly display mode for projection

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Local JSON content files
- `localStorage` for student progress and relay scoreboard state

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Verification

The app currently passes:

```bash
npm run lint
npm run build
```

## Main routes

- `/` home dashboard
- `/study` study guide category hub
- `/study/[category]` category study pages
- `/practice` practice setup
- `/practice/session` guided practice session
- `/flashcards` flashcard review
- `/code-trace` code tracing mode
- `/relay` relay game home
- `/relay/setup` team setup
- `/relay/scoreboard` live scoreboard
- `/relay/round/[roundId]` round question list
- `/relay/question/[questionId]` relay question display and reveal
- `/relay/lightning` lightning round
- `/progress` student progress review

## Content files

All teacher-editable content lives in the [`data`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data) folder:

- [`data/topics.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/topics.json)
- [`data/studyGuide.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/studyGuide.json)
- [`data/questions.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/questions.json)
- [`data/flashcards.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/flashcards.json)
- [`data/relayRounds.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/relayRounds.json)

## How to edit content

### Add or change study guide content

Update [`data/studyGuide.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/studyGuide.json).

Each category contains:

- `overview`
- `sections`
- `concepts`

Each concept supports:

- `term`
- `definition`
- `apTrap`
- `example`
- `commonMistake`
- `selfCheck`

### Add or change practice questions

Update [`data/questions.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/questions.json).

Each question record supports:

- `id`
- `category`
- `categoryLabel`
- `difficulty`
- `questionType`
- `prompt`
- `choices` optional
- `codeSnippet` optional
- `correctAnswer`
- `acceptableAnswers` optional
- `explanation`
- `commonMistake`
- `studyGuideReference`
- `tags`
- `traceTable` optional
- `apIndexWarning` optional

Use `tags` to control where questions appear. For example:

- add `"relay"` for relay game questions
- add `"mixed-review"` for mixed AP-style review questions

### Add or change flashcards

Update [`data/flashcards.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/flashcards.json).

Each flashcard supports:

- `id`
- `category`
- `categoryLabel`
- `term`
- `definition`
- `example`

### Add or change relay rounds

Update [`data/relayRounds.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/relayRounds.json).

This file contains:

- `rounds`
- `lightningQuestions`

Each round references question ids from [`data/questions.json`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data/questions.json), so if you add a new relay question, make sure its `id` is listed in the correct round’s `questionIds` array.

## Content generation script

The seeded AP CSP dataset was generated with:

- [`scripts/generate-apcsp-data.mjs`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/scripts/generate-apcsp-data.mjs)

You can edit the JSON files directly for small changes. If you want to regenerate the whole seed dataset, update the script and run:

```bash
node scripts/generate-apcsp-data.mjs
```

## Local progress storage

No database is used in version 1. The app stores state in the browser with `localStorage`.

Current keys:

- `ap-csp-progress-v1`
- `ap-csp-flashcard-filter`
- `ap-csp-relay-v1`

This includes:

- question attempt history
- missed question review
- flashcards marked for review
- flashcards marked as known
- last study session date
- relay teams
- relay scoring
- teacher display toggle

If you want to reset the app for a new class or demo, clear browser local storage for the site.

## Project structure

- [`src/app`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/src/app) app routes
- [`src/components`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/src/components) reusable UI pieces
- [`src/lib`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/src/lib) data access, scoring, utilities, and storage helpers
- [`src/hooks`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/src/hooks) reusable state hooks
- [`src/types`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/src/types) shared TypeScript types
- [`data`](/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/data) local content

## Notes for teachers

- The relay game is designed to be projected in class.
- Team names can be edited in the team setup screen.
- The scoreboard supports manual score adjustments.
- Lightning round scoring uses `+2` for correct and `-1` for incorrect.
- The app is intentionally local-first, so it works well for classroom review without accounts or a backend.
