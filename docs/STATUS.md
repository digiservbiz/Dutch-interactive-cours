# Project Status

Last updated: 2026-12-21
Repository: digiservbiz/Dutch-interactive-cours
Working branch: feature/project-foundation
Pull request: #1 (draft; open; not merged)

## Product decisions
- Target audience: French-speaking and English-speaking learners equally.
- Target language: Belgian Dutch (nl-BE); support languages: Belgian French (fr-BE) and English.
- Gradual immersion: clear support first, then increasingly Dutch-led practice with optional help.
- Learner-facing progression: 1.1 and 1.2. These labels are not a claim of official NT2 module equivalence.
- Independent learning aid; no official CVO/CBE accreditation or certificate claim.

## Implemented
- Next.js 15 / React 19 / TypeScript frontend and responsive bilingual homepage.
- FR/EN language selector persisted in local storage.
- First 1.1 lesson: greetings and introductions, eight vocabulary items, grammar, four-turn dialogue.
- Lesson content separated into content/lessons/nt2-11-lesson-001.ts.
- Five exercise formats: multiple choice, pair matching, word ordering, gap fill and translation.
- Pair matching now requires individual selections; word ordering uses accessible up/down controls.
- Incorrect answers cannot advance; changing an answer resets feedback. Hints and bilingual explanations remain available.
- Lesson dialog now moves focus inside on open, traps Tab navigation within the dialog, closes on Escape and restores focus on close.
- Matching validation rejects incomplete selections and unexpected extra keys.
- Homepage lesson preview now matches the first lesson topic: greetings and introductions.
- Feedback uses a live status region; controls have visible keyboard focus.
- Updated handoff and status documentation.

## Validation and release state
- No local lint, type-check, production build or browser test was run in this milestone.
- GitHub Actions was not intentionally triggered to conserve minutes.
- Content has not yet been reviewed by a qualified Belgian Dutch / NT2 educator.
- This is not production-ready and must not be described as technically validated.
- No authentication, cloud progress, database, audio playback, content admin or AI speaking practice.

## Remaining work
1. Run npm install, npm run lint, npm run typecheck and npm run build locally; fix all failures.
2. Add automated tests for all five exercise formats, including incomplete and extra-key matching answers.
3. Add automated tests for exercise evaluation, content completeness and navigation.
4. Verify keyboard and screen-reader behavior, mobile layouts and locale switching in a browser.
5. Review Dutch, French and English wording with an NT2 educator.
6. Expand the full 1.1 and 1.2 curriculum only after review.
