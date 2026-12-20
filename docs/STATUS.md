# Project Status

Last updated: 2026-12-21  
Repository: digiservbiz/Dutch-interactive-cours  
Working branch: feature/project-foundation  
Pull request: #1 (draft; not merged)

## Completed

- Added product requirements, curriculum blueprint, architecture proposal and roadmap.
- Scaffolded Next.js + React + TypeScript frontend.
- Added responsive learning landing page, 1.1/1.2 level switcher, sample lesson modal and interactive quiz.
- Added GitHub Actions CI workflow for lint, type-check and production build.
- Confirmed French and English as support/interface languages; Dutch (Belgian Dutch) is the target learning language.
- Added FR/EN language switcher to the homepage.
- Added French and English translations for the homepage, navigation, course descriptions, quiz feedback and sample lesson introduction.
- Updated PRD, architecture, roadmap and README for multilingual learning.

## Current implementation status

Early frontend foundation only. The homepage language switcher currently changes language in client-side state; persistent preference is not implemented yet. Some sample lesson content and quiz helper text still need complete, carefully reviewed French and English translations. Authentication, database, saved progress, full curriculum, audio, admin tooling and AI practice are not implemented.

Build, lint and type-check have not yet been executed in this environment. CI is configured to run them.

## Curriculum accuracy note

Flemish adult NT2 Richtgraad 1 is modular. Official module names include Breakthrough and Waystage variants, and exact module packaging can vary by course/provider and learner pathway. The product's 1.1 / 1.2 labels are a learner-facing progression and must be validated against the current official training profile and an NT2 educator before making formal alignment claims.

## Next steps

1. Persist the selected support language and test language switching.
2. Complete parallel Dutch/French/English lesson content schema and validation.
3. Build the first full 1.1 lesson with reviewed French and English explanations.
4. Add exercise types and progress tracking.
5. Validate curriculum with an NT2 educator.
