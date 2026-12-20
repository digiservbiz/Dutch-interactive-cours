# Project Status

Last updated: 2026-12-21  
Repository: digiservbiz/Dutch-interactive-cours  
Working branch: feature/project-foundation  
Default branch: main

## Repository inspection

- Private repository; connected GitHub account has push/admin permissions.
- Default branch: main.
- Initial repository contained only a 25-byte README.
- No pre-existing application, framework, tests, deployment configuration or CI workflow was present.

## Completed

- Created isolated feature branch feature/project-foundation.
- Added product requirements, curriculum blueprint, architecture proposal, roadmap and this status file.
- Added a Next.js + React + TypeScript application scaffold.
- Added a responsive Dutch-language landing page with level switcher for 1.1 and 1.2.
- Added a sample lesson modal and a working multiple-choice practice interaction.
- Added initial project README and curriculum source links.
- Added a GitHub Actions workflow for lint, type-check and production build verification.

## Current implementation status

This is an early frontend foundation, not a complete learning platform. Authentication, persistent learner progress, full lesson content, listening/speaking features, admin tooling, database and deployment are not implemented. No build or test run has been executed in this environment.

## Curriculum accuracy note

Flemish adult NT2 Richtgraad 1 is modular. Official module names include Breakthrough and Waystage variants, and exact module packaging can vary by course/provider and learner pathway. The product's 1.1 / 1.2 labels are a learner-facing progression and must be validated against the current official training profile and an NT2 educator before making formal alignment claims.

## Open decisions

- Confirm learner persona and interface/support languages.
- Confirm hosting/deployment target.
- Validate exact module-to-lesson mapping with official training profile and an NT2 educator.
- Decide audio licensing/recording approach and AI provider budget.
- Decide business model; payment is intentionally out of MVP scope.
