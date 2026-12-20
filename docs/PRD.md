# Product Requirements Document — Dutch Interactive Course

Status: Draft v0.1  
Market: Flanders, Belgium  
Initial scope: beginner learning path aligned with NT2 Richtgraad 1, focused on learner-facing 1.1 / Breakthrough and 1.2 / Waystage.

## 1. Product vision

Help adult newcomers and other non-native speakers build practical Dutch for everyday life in Flanders through structured, bite-sized lessons, interactive practice, Flemish audio, and measurable progress.

The product is a learning aid. It is not a recognised CVO/CBE course, official NT2 test, or certificate-awarding institution.

## 2. Target learners

Initial persona: an adult living in Flanders who is new to Dutch, needs practical language for daily life, and benefits from clear explanations in a familiar support language.

Design principles:
- Assume little or no prior Dutch.
- Use plain language, short instructions, examples and repetition.
- Teach standard Dutch as used in Belgium; explain regional/Flemish variants without presenting every dialect word as standard.
- Make the interface mobile-first and accessible.
- Let learners practise independently and resume where they stopped.

## 3. Learning outcomes

### 1.1 / Breakthrough — starter pathway
Learners practise greeting people, introducing themselves, sharing basic personal and family information, understanding numbers/dates/time/simple instructions, shopping, ordering food, asking for basic information, describing familiar people/places/routines, reading short notices, completing simple forms and writing short modelled messages.

### 1.2 / Waystage — elementary pathway
Learners practise routine conversations in familiar contexts, describing experiences/plans/everyday problems, arranging appointments, communicating about work/housing/health/transport, understanding short everyday messages, writing connected messages and simple emails, and using a broader range of sentence structures.

These are product learning outcomes, not a substitute for official module-specific attainment targets. Final lesson mapping must be checked against the current Flemish NT2 training profile and the learner's actual CVO/CBE pathway.

## 4. Core product features (MVP)

1. Public landing page explaining the learning path.
2. Course catalogue with 1.1 and 1.2 units.
3. Lesson player with explanation, examples and vocabulary.
4. Exercise types: multiple choice, matching, word order, gap fill and translation.
5. Vocabulary cards with example sentences and audio-ready fields.
6. Lesson completion and progress tracking.
7. Responsive learner dashboard.
8. Basic admin/content workflow so curriculum can be corrected without code changes.

## 5. Post-MVP features

- Listening exercises with licensed or original Flemish recordings.
- Speaking practice and AI conversation tutor.
- Writing feedback with transparent rubrics and human-review caveats.
- Spaced repetition and personalised revision.
- Placement check and diagnostic recommendations.
- Four-skill mock practice: reading, listening, writing and speaking.
- Additional interface languages based on learner validation.

## 6. Learning design

Each lesson should contain a can-do objective, short real-life context, vocabulary, relevant grammar, model dialogue or text, guided practice, independent check, review prompt and completion criteria.

Provide immediate feedback that explains why an answer is correct or incorrect. Avoid teaching isolated grammar without communicative context.

## 7. Success measures

Lesson completion rate; exercise accuracy by skill/topic; weekly returning learners; vocabulary retention; learner confidence; mobile usability; content review status and error reports.

## 8. Non-functional requirements

- Mobile-first responsive interface.
- Secure authentication before storing personal progress.
- Data minimisation and GDPR-aware privacy design.
- Server-side validation for submitted answers and progress.
- Automated tests and CI before deployment.
- No AI-generated lesson or assessment content published without editorial review.
- Clear separation between curriculum content and application code.

## 9. Assumptions and open decisions

- Initial explanation language: English; design the content model for future translations.
- Business model: not decided; keep the MVP usable without payment integration.
- Hosting and deployment target: to be confirmed after inspecting the repository's preferred stack.
- Exact official module sequence: validate with the current Flemish training profile and a qualified NT2 teacher before claiming formal alignment.
