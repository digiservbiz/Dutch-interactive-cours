# Project Status

Last updated: 2026-12-21  
Repository: digiservbiz/Dutch-interactive-cours  
Working branch: feature/project-foundation  
Pull request: #1 (draft; not merged)

## Product decisions confirmed

- Target audience: French-speaking and English-speaking learners equally.
- Target language: Dutch as used in Belgium (nl-BE).
- Support/interface languages: French (fr-BE) and English (en).
- Learning approach: gradual immersion. Start with clear translations and explanations, then progressively reduce support while keeping optional help available.

## Completed

- Added product requirements, curriculum blueprint, architecture proposal and roadmap.
- Scaffolded Next.js + React + TypeScript frontend.
- Added responsive homepage, 1.1/1.2 level switcher, sample lesson modal and interactive quiz.
- Added GitHub Actions CI workflow for lint, type-check and production build.
- Added FR/EN language switcher and translated homepage, navigation, course descriptions, sample lesson introduction and quiz feedback.
- Persisted selected support language in browser local storage.
- Added multilingual content contract in docs/CONTENT_SCHEMA.md, including content example, gradual support stages and editorial validation rules.
- Updated PRD, architecture, roadmap and README for the bilingual product direction.

## Current implementation status

This is an early frontend foundation, not a complete learning platform. The support-language preference persists in the browser, but is not yet synchronised to a user account. The sample lesson and quiz are demonstrations, not a full reviewed curriculum. The 1.1 and 1.2 course catalogue still needs complete lessons and exercises.

Authentication, database, account-backed progress, audio, admin authoring and AI speaking practice are not implemented. Build, lint and type-check have not yet been executed locally; CI is configured to run them.

## Curriculum accuracy note

Flemish adult NT2 Richtgraad 1 is modular. Official module names include Breakthrough and Waystage variants, and exact module packaging can vary by course/provider and learner pathway. The product's 1.1 / 1.2 labels are a learner-facing progression and must be validated against the current official training profile and an NT2 educator before making formal alignment claims.

## Next development milestone

Build the first complete 1.1 lesson as a reusable content-driven lesson player: Dutch target content, reviewed French and English support, vocabulary, grammar, dialogue, exercise types, hints and feedback. Then validate the content with a qualified NT2 educator.
