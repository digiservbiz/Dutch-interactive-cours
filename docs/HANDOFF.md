# Project Handoff

Last updated: 2026-12-21
Repository: https://github.com/digiservbiz/Dutch-interactive-cours
Branch: feature/project-foundation
Pull request: https://github.com/digiservbiz/Dutch-interactive-cours/pull/1 (draft, open, not merged)

## Product direction
Create an independent Belgian Dutch learning aid for French-speaking and English-speaking learners equally. Target language is nl-BE; support locales are fr-BE and en. Learning support should fade gradually as learners gain confidence. 1.1 and 1.2 are learner-facing progression labels, not verified equivalents of official NT2 modules.

## Current implementation
- Next.js 15, React 19 and TypeScript frontend.
- Responsive homepage, level selector and persistent FR/EN support-language choice.
- First 1.1 lesson, Hallo! Ik ben Sara., in content/lessons/nt2-11-lesson-001.ts.
- Lesson player renders vocabulary, grammar and dialogue from typed content.
- Exercise kinds: choice, matching, ordering, gap and translation.
- Matching uses per-phrase dropdown selections; ordering uses up/down buttons.
- Retry gating prevents advancing after a wrong answer; changing the answer clears feedback.
- Hints, bilingual explanations, score, restart and support toggle.
- Dialog focus moves inside on open, Tab is trapped within the dialog, Escape closes it and focus returns to the opener.
- Matching evaluator checks for exactly the expected set of pairs; extra keys are rejected.
- Homepage preview copy now matches the actual first lesson topic.

## Local setup and validation
Use Node.js 20+ and npm:
npm install
npm run dev
npm run lint
npm run typecheck
npm run build

No local validation or browser test was run for the latest milestone. GitHub Actions was not deliberately triggered. Do not claim checks passed until the commands have been run and their results recorded.

## Known limitations
- The current matching evaluator/content mapping should be reviewed and covered by tests before expansion.
- No automated exercise or navigation tests are configured.
- No manual desktop/mobile or screen-reader verification has been completed.
- Lesson copy has not received qualified educator review.
- No user accounts, cloud database, persistent learner history, audio or AI speaking practice.
- Full 1.1 and 1.2 curriculum is not complete.

## Next steps
1. Validate local lint, type-check and production build; fix failures.
2. Add automated exercise tests for all five exercise kinds and edge cases.
3. Add unit tests for each exercise type and lesson navigation.
4. Browser-test responsive behavior, keyboard operation, dialog semantics and FR/EN switching.
5. Review all language content with an NT2 educator and verify any official curriculum mapping before claiming alignment.
6. Add further lessons after quality gates are met.

Keep PR #1 draft and unmerged until validation and human review are complete.
