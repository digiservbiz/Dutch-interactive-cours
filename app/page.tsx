"use client";

import { useEffect, useState } from "react";

type Locale = "fr" | "en";

const copy = {
  fr: {
    navPath: "Parcours", navPractice: "Exercices", navAbout: "À propos", start: "Commencer",
    eyebrow: "APPRENDRE LE NÉERLANDAIS EN FLANDRE",
    hero: <>Chaque jour, un pas de plus vers le <em>néerlandais.</em></>,
    heroText: "Apprenez le néerlandais à votre rythme grâce à des leçons claires et des situations pratiques de la vie quotidienne en Belgique.",
    viewPath: "Voir le parcours", beginner: "Débutant · Niveaux 1.1 et 1.2",
    levels: "Niveaux débutants", skills: "Compétences linguistiques", ownPace: "À votre rythme",
    firstLesson: "VOTRE PREMIÈRE LEÇON", starter: "1.1 · DÉBUTANT", lesson: "LEÇON 01 · SALUER",
    howAreYou: "Comment ça va ?", learnGreeting: "Apprenez à saluer quelqu’un et à demander comment il va.",
    yourPath: "Votre parcours", completed: "0 % terminé", fourSkills: "QUATRE COMPÉTENCES",
    skillsTitle: "On apprend une langue en la pratiquant.", reading: "Lire", readingText: "Comprendre de courts textes et messages.",
    listening: "Écouter", listeningText: "S’entraîner avec des conversations quotidiennes.",
    writing: "Écrire", writingText: "Construire des phrases et de petits messages.",
    speaking: "Parler", speakingText: "Utiliser le néerlandais dans des situations réelles.",
    yourLearningPath: "VOTRE PARCOURS", whereStart: "Commencez à votre niveau.", chooseLevel: "Choisissez un niveau et progressez étape par étape.",
    beginnerLevel: "Débutant", nextLevel: "Élémentaire", lessons: "leçons", startLesson: "Commencer",
    tryIt: "À VOUS DE JOUER", practiceTitle: "Un peu de pratique chaque jour.", practiceText: "Testez vos connaissances et recevez un retour immédiat.",
    quickExercise: "EXERCICE RAPIDE", oneQuestion: "1 QUESTION", correctSentence: "Quelle phrase est correcte ?",
    good: "Bravo ! « Ik heet Sara » est correct.", notQuite: "Pas tout à fait. Utilisez : ik + heet + prénom.",
    footer: "Du néerlandais pratique pour la vie en Flandre.", disclaimer: "Projet éducatif indépendant · Aucun certificat NT2 officiel",
    close: "Fermer", modalIntro: "Dans cette leçon, vous apprenez à saluer quelqu’un et à vous présenter.",
    understood: "Compris", exercisePrompt: "Choisissez la phrase correcte en néerlandais.", levelLabel: "NIVEAU", lessonLabel: "LEÇON 1.1 · LEÇON 1", dutchLabel: "Néerlandais", translation: "Bonjour ! Je m’appelle Sara. Comment tu t’appelles ? — Bonjour Sara. Je m’appelle Ali.",
  },
  en: {
    navPath: "Learning path", navPractice: "Practice", navAbout: "About", start: "Start learning",
    eyebrow: "LEARN DUTCH FOR LIFE IN FLANDERS",
    hero: <>One small step every day towards <em>speaking Dutch.</em></>,
    heroText: "Learn Dutch at your own pace with clear lessons and practical situations from everyday life in Belgium.",
    viewPath: "Explore the learning path", beginner: "Beginner · Levels 1.1 and 1.2",
    levels: "Beginner levels", skills: "Language skills", ownPace: "At your own pace",
    firstLesson: "YOUR FIRST LESSON", starter: "1.1 · BEGINNER", lesson: "LESSON 01 · GREETINGS",
    howAreYou: "How are you?", learnGreeting: "Learn how to greet someone and ask how they are.",
    yourPath: "Your learning path", completed: "0% completed", fourSkills: "FOUR SKILLS",
    skillsTitle: "You learn a language by using it.", reading: "Reading", readingText: "Understand short texts and messages.",
    listening: "Listening", listeningText: "Practise with everyday conversations.",
    writing: "Writing", writingText: "Build sentences and short messages.",
    speaking: "Speaking", speakingText: "Use Dutch in real-life situations.",
    yourLearningPath: "YOUR LEARNING PATH", whereStart: "Start where you are.", chooseLevel: "Choose a level and move forward step by step.",
    beginnerLevel: "Beginner", nextLevel: "Elementary", lessons: "lessons", startLesson: "Start lesson",
    tryIt: "GIVE IT A TRY", practiceTitle: "A little practice every day.", practiceText: "Check what you know and get instant feedback.",
    quickExercise: "QUICK EXERCISE", oneQuestion: "1 QUESTION", correctSentence: "Which sentence is correct?",
    good: "Well done! “Ik heet Sara” is correct.", notQuite: "Not quite. Use: ik + heet + name.",
    footer: "Practical Dutch for everyday life in Flanders.", disclaimer: "Independent learning project · No official NT2 certificate",
    close: "Close", modalIntro: "In this lesson, you will learn to greet someone and introduce yourself.",
    understood: "Got it", exercisePrompt: "Choose the correct Dutch sentence.", levelLabel: "LEVEL", lessonLabel: "LEVEL 1.1 · LESSON 1", dutchLabel: "Dutch", translation: "Hello! I am Sara. What is your name? — Hello Sara. My name is Ali.",
  },
};

const units = {
  "1.1": [
    { number: "01", title: "Hallo! Ik ben…", fr: "Saluer et se présenter", en: "Greetings and introductions", lessons: 4 },
    { number: "02", title: "Mijn gegevens", fr: "Nom, adresse et numéro de téléphone", en: "Name, address and phone number", lessons: 5 },
    { number: "03", title: "Familie en mensen", fr: "Parler de sa famille et de ses amis", en: "Talking about family and friends", lessons: 4 },
    { number: "04", title: "Mijn dag", fr: "Les jours, les heures et la routine", en: "Days, time and daily routines", lessons: 5 },
  ],
  "1.2": [
    { number: "01", title: "Afspraken maken", fr: "Prendre et modifier un rendez-vous", en: "Making and changing appointments", lessons: 4 },
    { number: "02", title: "Bij de huisarts", fr: "Expliquer un problème de santé", en: "Explaining a health problem", lessons: 5 },
    { number: "03", title: "Op het werk", fr: "Parler de ses tâches au travail", en: "Talking about tasks at work", lessons: 4 },
    { number: "04", title: "Gisteren en vandaag", fr: "Parler d’hier et d’aujourd’hui", en: "Talking about yesterday and today", lessons: 5 },
  ],
};

const choices = [
  { label: "Ik heet Sara.", correct: true },
  { label: "Mijn heet Sara.", correct: false },
  { label: "Ik zijn Sara.", correct: false },
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [localeReady, setLocaleReady] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("dutch-course-support-locale");
    if (saved === "fr" || saved === "en") setLocale(saved);
    setLocaleReady(true);
  }, []);
  useEffect(() => {
    if (localeReady) window.localStorage.setItem("dutch-course-support-locale", locale);
  }, [locale, localeReady]);
  const [level, setLevel] = useState<"1.1" | "1.2">("1.1");
  const [answer, setAnswer] = useState<number | null>(null);
  const [showLesson, setShowLesson] = useState(false);
  const t = copy[locale];

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nederlands Leren home">
          <span className="brand-mark">NL</span><span>Nederlands <strong>Leren</strong></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#leerpad">{t.navPath}</a><a href="#oefenen">{t.navPractice}</a><a href="#over">{t.navAbout}</a>
        </nav>
        <div className="header-actions">
          <div className="locale-switch" role="group" aria-label="Support language">
            <button className={locale === "fr" ? "active" : ""} onClick={() => setLocale("fr")} aria-pressed={locale === "fr"}>FR</button>
            <button className={locale === "en" ? "active" : ""} onClick={() => setLocale("en")} aria-pressed={locale === "en"}>EN</button>
          </div>
          <button className="profile-button" type="button" onClick={() => setShowLesson(true)}>{t.start} <span>→</span></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> {t.eyebrow}</div>
          <h1>{t.hero}</h1><p>{t.heroText}</p>
          <div className="hero-actions"><a className="primary-button" href="#leerpad">{t.viewPath} <span>↗</span></a><span className="hero-note">{t.beginner}</span></div>
          <div className="hero-stats">
            <div><strong>2</strong><span>{t.levels}</span></div><div><strong>4</strong><span>{t.skills}</span></div><div><strong>100%</strong><span>{t.ownPace}</span></div>
          </div>
        </div>
        <div className="hero-card" aria-label="Dutch lesson preview">
          <div className="card-topline"><span>{t.firstLesson}</span><span className="mini-pill">{t.starter}</span></div>
          <div className="lesson-illustration"><span className="bubble bubble-one">Hallo!</span><span className="person">☺</span><span className="bubble bubble-two">Goedemorgen!</span></div>
          <div className="lesson-card-copy"><span className="small-label">{t.lesson}</span><h3>{t.howAreYou}</h3><p>{t.learnGreeting}</p><div className="progress-line"><span /></div><div className="progress-caption"><span>{t.yourPath}</span><strong>{t.completed}</strong></div></div>
        </div>
      </section>

      <section className="skills" id="oefenen">
        <div className="section-intro"><span className="small-label">{t.fourSkills}</span><h2>{t.skillsTitle}</h2></div>
        <div className="skill-grid">
          <article className="skill-card"><span className="skill-icon reading">Aa</span><div><h3>{t.reading}</h3><p>{t.readingText}</p></div></article>
          <article className="skill-card"><span className="skill-icon listening">♫</span><div><h3>{t.listening}</h3><p>{t.listeningText}</p></div></article>
          <article className="skill-card"><span className="skill-icon writing">✎</span><div><h3>{t.writing}</h3><p>{t.writingText}</p></div></article>
          <article className="skill-card"><span className="skill-icon speaking">◌</span><div><h3>{t.speaking}</h3><p>{t.speakingText}</p></div></article>
        </div>
      </section>

      <section className="path-section" id="leerpad">
        <div className="path-heading">
          <div><span className="small-label">{t.yourLearningPath}</span><h2>{t.whereStart}</h2><p>{t.chooseLevel}</p></div>
          <div className="level-switch" role="group" aria-label="Choose level">
            <button className={level === "1.1" ? "selected" : ""} onClick={() => { setLevel("1.1"); setAnswer(null); }}>1.1 <small>{t.beginnerLevel}</small></button>
            <button className={level === "1.2" ? "selected" : ""} onClick={() => { setLevel("1.2"); setAnswer(null); }}>1.2 <small>{t.nextLevel}</small></button>
          </div>
        </div>
        <div className="unit-grid">{units[level].map((unit) => (
          <article className="unit-card" key={unit.number}>
            <div className="unit-top"><span className="unit-number">{unit.number}</span><span className="unit-level">{t.levelLabel} {level}</span></div>
            <h3>{unit.title}</h3><p>{unit[locale]}</p>
            <div className="unit-bottom"><span>{unit.lessons} {t.lessons}</span><button onClick={() => setShowLesson(true)}>{t.startLesson} <span>→</span></button></div>
          </article>
        ))}</div>
      </section>

      <section className="practice-section">
        <div className="practice-copy"><span className="small-label">{t.tryIt}</span><h2>{t.practiceTitle}</h2><p>{t.practiceText}</p></div>
        <div className="quiz-card">
          <div className="quiz-meta"><span>{t.quickExercise}</span><span>{t.oneQuestion}</span></div>
          <h3>{t.correctSentence}</h3><p className="quiz-hint">{t.exercisePrompt}</p>
          <div className="answers">{choices.map((choice, index) => <button key={choice.label} className={answer === index ? (choice.correct ? "answer correct" : "answer incorrect") : "answer"} onClick={() => setAnswer(index)}>{choice.label}<span>{answer === index ? (choice.correct ? "✓" : "×") : "○"}</span></button>)}</div>
          {answer !== null && <p className={choices[answer].correct ? "feedback good" : "feedback bad"}>{choices[answer].correct ? t.good : t.notQuite}</p>}
        </div>
      </section>

      <footer id="over"><div className="brand"><span className="brand-mark">NL</span><span>Nederlands <strong>Leren</strong></span></div><p>{t.footer}</p><span className="footer-note">{t.disclaimer}</span></footer>

      {showLesson && <div className="modal-backdrop" role="presentation" onClick={() => setShowLesson(false)}><section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowLesson(false)} aria-label={t.close}>×</button><span className="small-label">{t.lessonLabel}</span><h2 id="modal-title">Hallo! Ik ben Sara.</h2><p>{t.modalIntro}</p><div className="dialogue"><p><strong>Sara:</strong> Hallo! Ik ben Sara. Hoe heet jij?</p><p><strong>Ali:</strong> Hallo Sara. Ik heet Ali.</p></div><p className="translation"><strong>{t.dutchLabel}:</strong> {t.translation}</p><button className="primary-button modal-action" onClick={() => setShowLesson(false)}>{t.understood} <span>✓</span></button></section></div>}
    </main>
  );
}
