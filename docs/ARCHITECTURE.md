# Technical Architecture — Initial Proposal

Status: Proposed; Next.js + TypeScript frontend scaffolded.

## Principles

- Keep learning content separate from UI and business logic.
- Use locale keys and structured multilingual content.
- Treat Dutch as the target language and French/English as support locales.
- Use typed, validated content contracts.
- Treat AI as optional assistance, never the source of truth for answer keys or official assessment.
- Build for privacy, accessibility and future localisation.

## Proposed logical components

1. Web client: learner dashboard, course navigation, lesson player and exercises.
2. Internationalisation layer: locale selection, translation dictionaries, locale persistence and fallback handling.
3. Application API: authentication, course delivery, answer evaluation and progress.
4. Content store: versioned Dutch learning content with French and English translation/explanation fields.
5. Progress store: enrolment, lesson status, attempts and mastery summaries.
6. Admin/editor workflow: draft, review, approve and publish curriculum and translations.
7. Optional AI service: conversation practice and formative feedback, behind a provider abstraction.

## Language and content model

- Supported UI/support locales: fr-BE and en.
- Target language: nl-BE.
- UI strings use locale dictionaries and stable keys; never scatter translated UI literals through components.
- Lesson records contain Dutch target text plus French and English explanation/translation fields.
- Exercises define the Dutch prompt/answer separately from support-language instructions and feedback.
- Vocabulary records include Dutch lemma, part of speech, Dutch example, French translation, English translation, audio reference and tags.
- Missing translations should be flagged in content validation; do not silently publish incomplete lessons.
- Keep the Dutch text visible in both support modes. Translation should support learning, not replace exposure to Dutch.

## Candidate stack

- Frontend: Next.js + TypeScript.
- Backend: FastAPI or Next.js server routes for a smaller first release.
- Database: PostgreSQL.
- Content: validated JSON/MDX initially; migrate to database-backed authoring when needed.
- Tests: frontend unit/component tests, API tests, content schema validation and end-to-end smoke tests.
- CI: GitHub Actions.

Avoid introducing complex service boundaries unless requirements justify them.

## Initial data model

- users: identity and account metadata; preferred_support_locale.
- courses: metadata and publication state.
- units: ordered units within a course.
- lessons: objectives, Dutch content blocks and skill tags.
- lesson_localisations: lesson_id, locale, translated instructions, explanations and feedback.
- vocabulary: Dutch term, fr_translation, en_translation, example and audio reference.
- exercises: Dutch target prompt, support instructions, options, expected answer and feedback.
- attempts: answer, correctness, timestamp and lesson/exercise reference.
- lesson_progress: started/completed state and last activity.
- content_versions: version, reviewer, status and change notes.

## Security and privacy

- Use established authentication libraries; never store plaintext passwords.
- Enforce authorisation on the server.
- Validate and rate-limit API inputs.
- Keep secrets in environment variables.
- Minimise personal data and define retention/export/deletion processes.
- Do not send sensitive learner data to AI providers unless necessary and disclosed.

## Delivery sequence

1. Establish locale dictionaries and a visible language switcher.
2. Define multilingual curriculum schema and validation.
3. Build course catalogue and lesson player.
4. Add exercises and local progress.
5. Add account-backed sync and admin translation workflow.
6. Add audio and speaking features after content quality is validated.
