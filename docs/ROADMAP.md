# Development Roadmap

## Milestone 0 — Foundation
- [x] Confirm repository and create feature branch.
- [x] Add product, curriculum, architecture and roadmap documents.
- [x] Scaffold Next.js + TypeScript frontend.
- [x] Add CI workflow.
- [ ] Verify CI build/lint/typecheck.

## Milestone 1 — Multilingual foundation
- [x] Confirm French and English as support languages.
- [x] Add persistent FR/EN language selector using browser local storage.
- [x] Translate the homepage, navigation, course descriptions, sample lesson intro and quiz feedback.
- [x] Define locale-aware Dutch + French + English content contract in docs/CONTENT_SCHEMA.md.
- [ ] Add missing-translation validation.
- [ ] Review French translations for Belgian French and English translations for clarity.

## Milestone 2 — Curriculum MVP
- [ ] Review official Flemish NT2 training profile.
- [ ] Obtain review from a qualified NT2 educator.
- [ ] Draft 1.1 and 1.2 lessons with parallel French and English support.
- [ ] Include reading, listening, speaking and writing tasks.
- [ ] Verify vocabulary, grammar, translations and answer keys.

## Milestone 3 — Learning experience
- [x] Add learner-facing 1.1/1.2 selector.
- [x] Build first reusable lesson-player implementation and connect it to the homepage.
- [x] Add first 1.1 starter lesson with vocabulary, grammar, dialogue and five exercise formats.
- [x] Add French/English instructions, hints, feedback and a learner-controlled support toggle.
- [ ] Extract lesson content into typed, validated data modules.
- [ ] Improve matching and word-order interactions beyond simple answer selection.
- [ ] Add automated tests for exercise evaluation and lesson navigation.
- [ ] Verify the complete lesson flow on desktop and mobile.
- [ ] Add local and account-backed progress.
- [ ] Complete accessibility review.

## Milestone 4 — Audio and AI practice
- [ ] Add licensed/original Belgian Dutch audio.
- [ ] Add listening exercises and transcripts.
- [ ] Add guided speaking role-play.
- [ ] Add optional AI feedback with clear limitations and human review.

## Milestone 5 — Release readiness
- [ ] Security, privacy and accessibility reviews.
- [ ] Curriculum and translation review.
- [ ] Automated test suite and CI green.
- [ ] Production deployment, monitoring and backups.

## Immediate next actions
1. Run npm install, npm run lint, npm run typecheck and npm run build; fix all failures.
2. Add exercise/player automated tests and manually verify the lesson flow.
3. Extract lesson content and add translation-completeness validation.
4. Obtain qualified review of Belgian Dutch, French and English content.
5. Expand the 1.1 and 1.2 curriculum only after the lesson engine is stable.

## Release gates

Do not call the platform production-ready until critical user flows, curriculum and translations, privacy, security, backups and accessibility have been tested. Do not claim official NT2 module alignment until validated against the current Flemish training profile by a qualified educator.

See docs/STATUS.md for current implementation status and docs/HANDOFF.md for the full developer/AI-agent handoff.
