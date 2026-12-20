# Technical Architecture — Initial Proposal

Status: Proposed; stack decision pending repository implementation review.

## Principles

- Keep learning content separate from UI and business logic.
- Start with a small, testable MVP; avoid premature microservices.
- Use typed, validated content contracts.
- Treat AI as an optional assistive service, never the source of truth for answer keys or official assessment.
- Build for privacy, accessibility and future localisation.

## Proposed logical components

1. Web client: learner dashboard, course navigation, lesson player and exercises.
2. Application API: authentication, course delivery, answer evaluation and progress.
3. Content store: versioned curriculum content, vocabulary, exercises and media references.
4. Progress store: user enrolment, lesson status, attempts and mastery summaries.
5. Admin/editor workflow: draft, review, approve and publish curriculum content.
6. Optional AI service: conversation practice and formative feedback, behind a provider abstraction.

## Candidate stack

Choose after checking the repository and deployment constraints:
- Frontend: Next.js + TypeScript.
- Backend: FastAPI (Python) or Next.js server routes for a smaller first release.
- Database: PostgreSQL.
- Content: validated JSON/MDX initially; migrate to database-backed authoring when needed.
- Tests: frontend unit/component tests, backend API tests, content schema validation and end-to-end smoke tests.
- CI: GitHub Actions.

Do not introduce both a separate FastAPI backend and complex service boundaries unless requirements justify them.

## Initial data model

- users: identity and account metadata (avoid collecting unnecessary profile data).
- courses: course metadata and publication state.
- units: ordered units within a course.
- lessons: objectives, content blocks and skill tags.
- vocabulary: Dutch term, translation(s), example, audio reference and tags.
- exercises: type, prompt, options, expected answer and feedback.
- attempts: user answer, correctness, timestamp and lesson/exercise reference.
- lesson_progress: started/completed state and last activity.
- content_versions: version, reviewer, status and change notes.

## Security and privacy

- Use established authentication libraries; never store plaintext passwords.
- Enforce authorisation on the server, not only in the UI.
- Validate and rate-limit API inputs.
- Keep secrets in environment variables; never commit API keys.
- Minimise personal data and define retention/export/deletion processes.
- Do not send sensitive learner data to AI providers unless necessary and disclosed.
- Log operational events without logging private learner answers unnecessarily.

## Delivery sequence

1. Inspect repository and choose actual stack.
2. Establish linting, formatting, type checks and CI.
3. Define curriculum JSON schema and sample content.
4. Build public course catalogue and lesson player.
5. Add exercises and local progress.
6. Add account-backed sync and admin workflow.
7. Add audio and speaking features after content quality is validated.
