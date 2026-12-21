# Project Status

Last updated: 2026-12-21
Repository: digiservbiz/Dutch-interactive-cours
Development branch: feature/project-foundation
Preview branch: pages-preview
Pull request: #1 (draft; open; not merged)
Expected preview URL: https://digiservbiz.github.io/Dutch-interactive-cours/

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
- Lesson dialog focus management, live feedback and visible keyboard focus.
- Matching validation rejects incomplete selections and unexpected extra keys.
- Homepage lesson preview matches the first lesson topic.

## GitHub Pages preview
- Added static export configuration with project base path and trailing slashes.
- Added a single-purpose GitHub Actions workflow on the separate `pages-preview` branch. It installs dependencies, builds the static site and deploys the `out` directory.
- The separate branch avoids triggering the existing CI workflow, which listens to `main` and `feature/**`.
- Deployment status: pending first GitHub Actions run; do not claim the site is live until the run succeeds and the URL is checked.
- GitHub Pages sites are public on the internet when enabled, including when the source repository is private. Availability for this private repository depends on the account's GitHub plan.

## Validation and release state
- The GitHub Pages build is the first production build attempt; no result is available yet.
- No separate lint, type-check or test workflow has been added or run.
- Content has not yet been reviewed by a qualified Belgian Dutch / NT2 educator.
- This is not production-ready and must not be described as technically validated.
- No authentication, cloud progress, database, audio playback, content admin or AI speaking practice.

## Remaining work
1. Confirm the GitHub Pages deployment succeeds and verify the live preview.
2. Run local lint, type-check and a full test suite in a later validation milestone.
3. Add automated tests for all five exercise formats and navigation.
4. Verify keyboard and screen-reader behavior, mobile layouts and locale switching in a browser.
5. Review Dutch, French and English wording with an NT2 educator.
6. Expand the full 1.1 and 1.2 curriculum only after review.
