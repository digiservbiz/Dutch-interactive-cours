# Project Handoff

Last updated: 2026-12-21
Repository: https://github.com/digiservbiz/Dutch-interactive-cours
Working branch: \`feature/project-foundation\`
Pull request: https://github.com/digiservbiz/Dutch-interactive-cours/pull/1 (draft, open, not merged)
Latest known implementation commit: \`f9976cd141a012ce46e1880015b815775c80aebe\`

## 1. Purpose and product direction

Build an independent, interactive Dutch-learning platform for learners in Belgium. French-speaking and English-speaking learners are equally important audiences.

- Target learning language: Belgian Dutch (\`nl-BE\`).
- Support/interface locales: Belgian French (\`fr-BE\`) and English (\`en\`).
- Learning approach: gradual immersion. Start with translations and clear explanations, then reduce support as learners gain confidence while keeping optional help.
- Initial learner-facing progression: 1.1 and 1.2.
- This is an independent learning aid, not an official CVO/CBE course or certificate provider.

Do not claim formal alignment between the product's 1.1/1.2 labels and official NT2 modules until the current Flemish training profile and mapping have been reviewed by a qualified NT2 educator. NT2 Richtgraad 1 is modular.

## 2. Current repository state

The foundation and first lesson implementation are on \`feature/project-foundation\`. PR #1 targets \`main\`, remains a draft and has not been merged.

Implemented:
- Next.js 15, React 19 and TypeScript frontend scaffold.
- Responsive homepage and learner-facing 1.1/1.2 selector.
- French/English support-language switcher, persisted in browser local storage.
- Homepage/navigation/course copy and demonstration quiz feedback in both support languages.
- Reusable lesson player in \`components/lesson-player.tsx\`, opened from \`app/page.tsx\`.
- First 1.1 starter lesson, “Hallo! Ik ben Sara.”:
  - 8 vocabulary entries with French and English translations.
  - Learning objective.
  - Grammar explanation for \`heten\`, \`ik heet\` and \`ik ben\`.
  - Four-turn dialogue.
  - Five exercise interactions: multiple choice, phrase matching, word order, gap fill and translation.
  - Hints, correct/incorrect feedback, score and a learner-controlled support toggle.
- Lesson-player styles appended to \`app/globals.css\`.
- Content contract in \`docs/CONTENT_SCHEMA.md\).
- GitHub Actions workflow \`.github/workflows/ci.yml\` for install, lint, type-check and production build.
- Product documentation: PRD, curriculum, architecture, roadmap and status.

Important: the lesson is a first working implementation candidate, not an educator-reviewed or production-validated curriculum. Its content is currently authored in the lesson component rather than loaded from a separate lesson data file.

## 3. Key files

| Path | Responsibility |
|---|---|
| \`app/page.tsx\` | Homepage, support-locale state and launch point for the lesson player |
| \`app/globals.css\` | Global styles and lesson-player styling |
| \`components/lesson-player.tsx\` | First bilingual interactive lesson and exercise flow |
| \`docs/PRD.md\` | Product requirements |
| \`docs/CURRICULUM.md\` | Initial curriculum blueprint |
| \`docs/ARCHITECTURE.md\` | Proposed technical architecture |
| \`docs/CONTENT_SCHEMA.md\` | Multilingual content contract and editorial rules |
| \`docs/ROADMAP.md\` | Milestones and release gates |
| \`docs/STATUS.md\` | Current project status |
| \`docs/HANDOFF.md\` | This handoff document |
| \`.github/workflows/ci.yml\` | Automated CI checks |

## 4. Local development

Requirements: Node.js 20+ and npm.

\`\`\`bash
npm install
npm run dev
\`\`\`

Open \`http://localhost:3000\`.

Validation commands:

\`\`\`bash
npm run lint
npm run typecheck
npm run build
\`\`\`

Run all three before claiming the branch is validated. The repository currently has no dedicated automated test script or confirmed exercise-player test suite.

## 5. Validation state — do not overstate

At the time of this handoff:
- No successful local lint, type-check or production build has been confirmed.
- The CI workflow exists, but no workflow run was returned for the latest commit when checked.
- The lesson player has not been confirmed through an end-to-end browser test.
- No formal Dutch/French/English educator review has been completed.
- The PR is open and draft; do not merge without review and passing checks.

The previous CI workflow was observed queued for an earlier commit. That is not evidence that the latest implementation passed.

## 6. Known limitations and risks

1. **Content separation:** lesson data is embedded in the React component. Extract it into typed data modules conforming to \`docs/CONTENT_SCHEMA.md\` before scaling to many lessons.
2. **Exercise model:** current exercise types are implemented as a small demonstration. Matching is a simple all-correct check rather than a full pair-by-pair interaction; word-order currently uses selectable answer options rather than draggable/reorderable tokens. Describe these accurately.
3. **Locale coverage:** the first lesson has French and English support, but the wider site and future lessons need a translation completeness check.
4. **Accessibility:** test keyboard navigation, focus handling, dialog close behavior, screen-reader announcements and mobile layouts.
5. **Progress:** score is local to the current lesson session. There is no account, database or saved learner progress.
6. **Audio:** no audio playback or recordings yet.
7. **Curriculum:** no full 1.1/1.2 curriculum or qualified educator sign-off yet.
8. **Automated tests:** no exercise evaluator/navigation unit tests or end-to-end lesson tests yet.

## 7. Recommended next actions, in order

### P0 — Make the current implementation trustworthy
- Run npm install, lint, type-check and production build; fix all failures.
- Add automated tests for exercise answer evaluation, hint/feedback state and lesson navigation.
- Manually test the complete lesson in desktop and mobile layouts.
- Fix accessibility issues and verify French/English switching in the lesson.
- Update this handoff and \`docs/STATUS.md\` with actual command results and CI run links/status.

### P1 — Improve the lesson engine
- Extract lesson content from JSX into typed, validated data modules.
- Implement a genuine matching interaction and word-order interaction.
- Add schema/content validation that fails on missing Dutch, French or English required fields.
- Add reusable exercise rendering and evaluation independent of translated labels.
- Track support stages explicitly: guided, supported practice, reduced support and Dutch-first.

### P2 — Grow the curriculum
- Draft the next 1.1 lessons and a coherent learner-facing unit sequence.
- Have Belgian Dutch, French and English content reviewed by qualified language educators.
- Verify learning outcomes against the current Flemish NT2 training profile before making formal alignment claims.
- Add listening, reading, writing and speaking activities as appropriate.

### P3 — Platform capabilities
- Add learner progress persistence, initially local and later account-backed.
- Decide authentication/database architecture only when required by product scope.
- Add licensed/original Belgian Dutch audio and transcripts.
- Consider optional AI speaking practice only after core curriculum quality, privacy and safety are addressed.

## 8. Handoff instructions for another AI agent or developer

- Start by reading \`README.md\`, \`docs/STATUS.md\`, \`docs/HANDOFF.md\`, \`docs/ROADMAP.md\`, \`docs/ARCHITECTURE.md\` and \`docs/CONTENT_SCHEMA.md\`.
- Fetch the latest branch state before editing; do not assume the commit hash above is still the branch head.
- Work on \`feature/project-foundation\` unless the repository owner explicitly changes the branch strategy.
- Preserve the confirmed product direction: Belgian Dutch target language, French and English equally supported, gradual immersion.
- Keep documentation synchronized whenever implementation status changes.
- Do not claim tests, CI, curriculum validation, deployment or production readiness unless verified.
- Keep PR #1 draft and unmerged until validation and review gates are met.
- Prefer small, reviewable commits and update the status/handoff after each meaningful milestone.

## 9. Definition of done for the current milestone

The first lesson milestone is complete only when:
- [ ] lint passes;
- [ ] type-check passes;
- [ ] production build passes;
- [ ] exercise and navigation tests pass;
- [ ] full lesson flow is manually verified on desktop and mobile;
- [ ] accessibility issues are addressed;
- [ ] Dutch, French and English lesson copy is reviewed;
- [ ] status and handoff record the evidence and exact commit.

Until then, treat the first lesson as implemented but pending validation.
