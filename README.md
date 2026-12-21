# Dutch Interactive Course

A mobile-first learning platform for practical Dutch in Flanders, Belgium, with French and English support languages.

Initial scope: a structured learner path for Flemish NT2 beginner learning, focused on 1.1 / Breakthrough and 1.2 / Waystage.

> This project is an independent learning aid. It is not an official CVO/CBE course or an official NT2 certificate provider.

## Online preview

The GitHub Pages preview is deployed from the separate `pages-preview` branch so the existing CI workflow on the development branch is not triggered by preview deployment.

Expected URL: https://digiservbiz.github.io/Dutch-interactive-cours/

The preview is a static export. It is intended for MVP feedback, not production use. GitHub Pages sites are publicly accessible when enabled, even if the source repository is private.

## Getting started locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project documentation

- [Product Requirements](docs/PRD.md)
- [Curriculum Blueprint](docs/CURRICULUM.md)
- [Technical Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/ROADMAP.md)
- [Project Status](docs/STATUS.md)
- [Developer / AI Agent Handoff](docs/HANDOFF.md)

## Language support

- Dutch (Belgian Dutch) is the target learning language.
- French and English are the learner-facing support/interface languages.
- Learners can switch between French and English from the header.
- Lesson content is designed to show Dutch examples alongside support-language explanations and translations.

## Current implementation

The foundation branch contains a Next.js + TypeScript frontend scaffold, a responsive landing page, 1.1/1.2 level switcher and a first bilingual interactive 1.1 lesson covering greetings and introductions. The lesson includes vocabulary, grammar, dialogue and five exercise formats with French/English support. This is an early implementation: automated validation and educator review are still pending. Authentication, database, saved progress, full curriculum, audio and AI practice are future milestones.

For the exact implementation state, known limitations, validation status and next steps, read [docs/STATUS.md](docs/STATUS.md) and [docs/HANDOFF.md](docs/HANDOFF.md).

## Curriculum references

- [Flemish NT2 course information](https://www.vlaanderen.be/onderwijs-en-vorming/een-onderwijsinstelling-of-opleiding-kiezen/op-zoek-naar-een-centrum-of-opleiding-volwassenenonderwijs/een-cursus-nederlands-als-tweede-taal-nt2-volgen)
- [Flemish NT2 Richtgraad 1 training listing](https://www.vlaanderen.be/opleidingsdatabank/nederlands-tweede-taal-richtgraad-1)
- [Flemish NT2 test](https://www.vlaanderen.be/onderwijsprofessionals/organisatie-en-administratie/specifiek-aanbod-en-organisatievormen/nederlands-als-tweede-taal-nt2/de-nt2-test)

See docs/CURRICULUM.md for the distinction between learner-facing 1.1/1.2 progression and modular official NT2 pathways.
