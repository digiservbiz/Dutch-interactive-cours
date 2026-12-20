# Project Status

Last updated: 2026-12-21
Repository: digiservbiz/Dutch-interactive-cours
Working branch: feature/project-foundation
Pull request: #1 (draft; open; not merged)
Latest implementation commit before this documentation update: f9976cd141a012ce46e1880015b815775c80aebe

## Product decisions confirmed

- Target audience: French-speaking and English-speaking learners equally.
- Target language: Dutch as used in Belgium (nl-BE).
- Support/interface languages: French (fr-BE) and English (en).
- Learning approach: gradual immersion. Start with clear translations and explanations, then progressively reduce support while keeping optional help available.
- Product status: independent learning aid, not an official CVO/CBE course or certificate provider.

## Completed

- Added product requirements, curriculum blueprint, architecture proposal and roadmap.
- Scaffolded Next.js 15 + React 19 + TypeScript frontend.
- Added responsive homepage and learner-facing 1.1/1.2 selector.
- Added GitHub Actions CI workflow for npm install, lint, type-check and production build.
- Added FR/EN language switcher and translated homepage, navigation, course descriptions, sample lesson introduction and quiz feedback.
- Persisted selected support language in browser local storage.
- Added multilingual content contract in docs/CONTENT_SCHEMA.md, including content example, gradual support stages and editorial validation rules.
- Built components/lesson-player.tsx and connected it to the homepage.
- Added first 1.1 starter lesson, “Hallo! Ik ben Sara.”: eight vocabulary entries, a grammar explanation, a four-turn dialogue and five exercises (multiple choice, phrase matching, word-order selection, gap fill and translation).
- Added French/English learner instructions, explanations, hints, feedback and a learner-controlled support toggle.
- Added docs/HANDOFF.md with repository context, implementation summary, local setup, validation state, limitations, next actions and instructions for another developer or AI agent.
- Updated PR #1 description to include the first interactive lesson.

## Current implementation status

The first interactive lesson is implemented, but the platform is not yet a complete learning product and this milestone is not technically validated.

- No successful local lint, type-check or production build has been confirmed.
- The CI workflow is configured, but no workflow run was returned for the latest implementation commit when checked.
- The lesson flow has not yet been confirmed by an end-to-end browser test.
- There is no dedicated automated exercise/navigation test suite.
- Lesson content is currently embedded in the lesson-player component; extraction into typed, validated content files is a next step.
- The matching exercise is currently a simple all-correct check, and word order is implemented as answer selection rather than a full reorder interaction.
- The lesson score is session-only. Authentication, database and account-backed learner progress are not implemented.
- Audio, listening playback, admin authoring and AI speaking practice are not implemented.
- The full 1.1 and 1.2 curriculum and educator review remain outstanding.

## Curriculum accuracy note

Flemish adult NT2 Richtgraad 1 is modular. Official module names include Breakthrough and Waystage variants, and exact module packaging can vary by course/provider and learner pathway. The product's 1.1 / 1.2 labels are a learner-facing progression and must be validated against the current official training profile and an NT2 educator before making formal alignment claims.

## Next development milestone

1. Run npm install, npm run lint, npm run typecheck and npm run build; fix all failures.
2. Add automated tests for exercise evaluation, hints/feedback and lesson navigation.
3. Manually verify the full lesson on desktop and mobile, including accessibility and locale switching.
4. Extract lesson content into typed data modules and add missing-translation validation.
5. Review Dutch, French and English wording with a qualified NT2 educator.
6. Expand the 1.1 curriculum only after the lesson engine is stable.

See docs/HANDOFF.md for the full handoff, known limitations, validation gates and instructions for the next developer or AI agent.
