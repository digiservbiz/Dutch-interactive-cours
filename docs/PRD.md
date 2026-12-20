# Product Requirements Document — Dutch Interactive Course

Status: Draft v0.2  
Market: Flanders, Belgium  
Initial scope: beginner learning path for Dutch, focused on learner-facing 1.1 and 1.2 progression.

## 1. Product vision

Help French- and English-speaking adult learners build practical Dutch for everyday life in Flanders through structured bite-sized lessons, interactive practice, Flemish audio and measurable progress.

The platform teaches Dutch. French and English are support/interface languages used to explain Dutch, translate instructions and give feedback. Learners should progressively rely more on Dutch as their proficiency grows.

This is an independent learning aid, not a recognised CVO/CBE course, official NT2 test or certificate-awarding institution.

## 2. Target learners and languages

Primary audiences:
- French-speaking learners in Belgium (French is their support language).
- English-speaking learners in Belgium (English is their support language).

Language model:
- Dutch (nl-BE): target language for all learning content, examples, dialogues and practice.
- French (fr-BE): complete interface and instructional translation.
- English (en): complete interface and instructional translation.

At first visit, let the learner choose Français or English. Keep the choice available in the header and settings. Do not automatically assume a learner's preferred language from location or browser settings; offer a sensible suggestion but let the learner choose.

Each lesson content item should support Dutch source text and parallel French and English explanations/translations. Dutch audio and pronunciation remain central in both support-language modes.

## 3. Learning outcomes

### 1.1 — Starter / Breakthrough learner pathway
Practise greeting people, introducing yourself, sharing basic personal and family information, understanding numbers/dates/time/simple instructions, shopping, ordering food, asking for basic information, describing familiar people/places/routines, reading short notices, completing simple forms and writing short modelled messages.

### 1.2 — Elementary / Waystage learner pathway
Practise routine conversations in familiar contexts, describing experiences/plans/everyday problems, arranging appointments, communicating about work/housing/health/transport, understanding short everyday messages, writing connected messages and simple emails, and using a broader range of sentence structures.

These are product learning outcomes, not a substitute for official module-specific attainment targets. Final lesson mapping must be checked against the current Flemish NT2 training profile and the learner's actual CVO/CBE pathway.

## 4. Core product features (MVP)

1. Landing page and navigation in French and English.
2. Clear support-language selection and persistence.
3. Course catalogue with 1.1 and 1.2 units.
4. Lesson player with Dutch examples, French/English explanations and vocabulary translations.
5. Exercise types: multiple choice, matching, word order, gap fill and translation.
6. Vocabulary cards with Dutch audio-ready fields and translations in both support languages.
7. Immediate feedback in the selected support language, with Dutch model answers.
8. Lesson completion and progress tracking.
9. Responsive learner dashboard.
10. Content workflow that keeps translations aligned across languages.

## 5. Post-MVP features

- Listening exercises with licensed or original Belgian Dutch recordings.
- Speaking practice and AI conversation tutor.
- Writing feedback with transparent rubrics and human-review caveats.
- Spaced repetition and personalised revision.
- Placement check and diagnostic recommendations.
- Four-skill mock practice: reading, listening, writing and speaking.
- Optional Dutch-only immersion mode with adjustable support.

## 6. Learning design

Each lesson contains a can-do objective, short real-life context, Dutch vocabulary, grammar, model dialogue/text, guided practice, independent check, review prompt and completion criteria.

For every learning item, distinguish:
- Dutch target-language content.
- French support translation/explanation.
- English support translation/explanation.

Translations should be pedagogically accurate rather than mechanically literal. Examples should reflect standard Dutch used in Belgium; label regional variants clearly. Provide immediate feedback in the chosen support language and reinforce the Dutch answer.

## 7. Success measures

Lesson completion; exercise accuracy by skill/topic; returning learners; vocabulary retention; learner confidence; language-selector usage; translation/content review status; mobile usability and error reports.

## 8. Non-functional requirements

- Mobile-first, accessible and responsive.
- Internationalisation architecture with locale keys, not hard-coded UI strings.
- Store the learner's selected support language in their profile when accounts exist; use local persistence before sign-in.
- Secure authentication and GDPR-aware data minimisation.
- Server-side validation for submitted answers and progress.
- Automated tests and CI before deployment.
- No AI-generated lesson, translation or assessment content published without editorial review.
- Keep curriculum content separate from UI and business logic.

## 9. Assumptions and open decisions

- Initial support languages: French (fr-BE) and English (en); Dutch (nl-BE) is the target learning language.
- Business model: undecided; keep MVP usable without payment integration.
- Hosting and deployment target: to be confirmed.
- Exact official module sequence: validate with the current Flemish training profile and a qualified NT2 teacher before claiming formal alignment.
