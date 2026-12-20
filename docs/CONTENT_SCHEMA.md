# Multilingual Learning Content Contract

Status: Initial content contract proposal  
Target language: Dutch as used in Belgium (nl-BE)  
Support languages: French (fr-BE) and English (en)

## Learning principle

French and English learners follow the same Dutch curriculum and learning outcomes. Only the support language changes. Dutch remains the language of vocabulary, example sentences, dialogues, reading passages and learner answers.

Support is gradually reduced as learners progress:
- Stage A — Guided: show Dutch with full support-language translation and clear explanations.
- Stage B — Supported practice: keep translations available, but ask learners to attempt the Dutch task first.
- Stage C — Reduced support: use Dutch instructions for familiar task types, with optional translation.
- Stage D — Dutch-first: use Dutch prompts and feedback by default; keep an accessible help/translation control.

These stages are instructional settings, not formal CEFR or official NT2 levels. Do not equate 1.1 or 1.2 with a CEFR level without curriculum validation.

## Content record example

```json
{
  "id": "nt2-11-lesson-001",
  "level": "1.1",
  "unit": "greetings-and-introductions",
  "title": {
    "nl-BE": "Hallo! Ik ben Sara.",
    "fr-BE": "Bonjour ! Je m’appelle Sara.",
    "en": "Hello! My name is Sara."
  },
  "objective": {
    "nl-BE": "Je kan iemand begroeten en je naam zeggen.",
    "fr-BE": "Vous pouvez saluer quelqu’un et dire votre nom.",
    "en": "You can greet someone and say your name."
  },
  "supportStage": "guided",
  "dialogue": [
    {
      "speaker": "Sara",
      "text": {
        "nl-BE": "Hallo! Ik ben Sara. Hoe heet jij?",
        "fr-BE": "Bonjour ! Je m’appelle Sara. Comment tu t’appelles ?",
        "en": "Hello! I am Sara. What is your name?"
      }
    },
    {
      "speaker": "Ali",
      "text": {
        "nl-BE": "Hallo Sara. Ik heet Ali.",
        "fr-BE": "Bonjour Sara. Je m’appelle Ali.",
        "en": "Hello Sara. My name is Ali."
      }
    }
  ],
  "vocabulary": [
    {
      "term": "hallo",
      "partOfSpeech": "interjection",
      "translations": {
        "fr-BE": "bonjour",
        "en": "hello"
      },
      "example": "Hallo, ik ben Sara."
    }
  ],
  "review": {
    "status": "draft",
    "reviewedBy": null,
    "reviewedAt": null
  }
}
```

## Validation rules

- Every published lesson must include Dutch and both support-language versions for required text fields.
- Never accept an empty translation as a valid fallback.
- Preserve Dutch spelling, word order, punctuation and diacritics.
- Speaker labels, answer keys and accepted alternatives must be language-independent identifiers.
- Exercise feedback must have French and English variants.
- Translation review and Dutch content review must be tracked separately.
- Audio must identify its language, accent/voice source, licence and transcript.
- Do not use machine translation as the sole editorial approval for published learning content.

## Exercise contract

An exercise stores:
- Stable ID and exercise type.
- Dutch target prompt and accepted answer(s).
- French and English task instructions.
- French and English explanations for correct and incorrect answers.
- Optional hint and support-stage visibility.
- Skill and curriculum objective tags.

Answer evaluation must use stable answer IDs or normalised accepted-answer rules, not compare translated labels.
