"use client";

import { useState } from "react";

const units = [
  { number: "01", title: "Hallo! Ik ben…", detail: "Begroeten en jezelf voorstellen", lessons: 4, level: "1.1" },
  { number: "02", title: "Mijn gegevens", detail: "Naam, adres, telefoonnummer en taal", lessons: 5, level: "1.1" },
  { number: "03", title: "Familie en mensen", detail: "Praten over familie en vrienden", lessons: 4, level: "1.1" },
  { number: "04", title: "Mijn dag", detail: "Dagen, uren en dagelijkse routines", lessons: 5, level: "1.1" },
];

const choices = [
  { label: "Ik heet Sara.", correct: true },
  { label: "Mijn heet Sara.", correct: false },
  { label: "Ik zijn Sara.", correct: false },
];

export default function Home() {
  const [level, setLevel] = useState<"1.1" | "1.2">("1.1");
  const [answer, setAnswer] = useState<number | null>(null);
  const [showLesson, setShowLesson] = useState(false);

  const visibleUnits = level === "1.1"
    ? units
    : [
        { number: "01", title: "Afspraken maken", detail: "Een afspraak maken en wijzigen", lessons: 4, level: "1.2" },
        { number: "02", title: "Bij de huisarts", detail: "Een klacht uitleggen en advies begrijpen", lessons: 5, level: "1.2" },
        { number: "03", title: "Op het werk", detail: "Praten over taken en je werkdag", lessons: 4, level: "1.2" },
        { number: "04", title: "Gisteren en vandaag", detail: "Vertellen over wat je hebt gedaan", lessons: 5, level: "1.2" },
      ];

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nederlands Leren startpagina">
          <span className="brand-mark">NL</span>
          <span>Nederlands <strong>Leren</strong></span>
        </a>
        <nav aria-label="Hoofdnavigatie">
          <a href="#leerpad">Leerpad</a>
          <a href="#oefenen">Oefenen</a>
          <a href="#over">Over de cursus</a>
        </nav>
        <button className="profile-button" type="button" onClick={() => setShowLesson(true)}>Start leren <span>→</span></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> NEDERLANDS VOOR HET LEVEN IN VLAANDEREN</div>
          <h1>Elke dag een stapje dichter bij <em>vloeiend Nederlands.</em></h1>
          <p>Leer Nederlands op jouw tempo. Met duidelijke lessen, praktische situaties en oefeningen voor het dagelijkse leven in België.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#leerpad">Bekijk het leerpad <span>↗</span></a>
            <span className="hero-note">Voor beginners · Niveau 1.1 en 1.2</span>
          </div>
          <div className="hero-stats">
            <div><strong>2</strong><span>Beginnersniveaus</span></div>
            <div><strong>4</strong><span>Taalvaardigheden</span></div>
            <div><strong>100%</strong><span>Op eigen tempo</span></div>
          </div>
        </div>
        <div className="hero-card" aria-label="Voorbeeld van een Nederlandse les">
          <div className="card-topline"><span>JOUW EERSTE LES</span><span className="mini-pill">1.1 · STARTER</span></div>
          <div className="lesson-illustration"><span className="bubble bubble-one">Hallo!</span><span className="person">☺</span><span className="bubble bubble-two">Goedemorgen!</span></div>
          <div className="lesson-card-copy">
            <span className="small-label">LES 01 · BEGROETEN</span>
            <h3>Hoe gaat het?</h3>
            <p>Leer iemand begroeten en vragen hoe het gaat.</p>
            <div className="progress-line"><span /></div>
            <div className="progress-caption"><span>Jouw leerpad</span><strong>0% voltooid</strong></div>
          </div>
        </div>
      </section>

      <section className="skills" id="oefenen">
        <div className="section-intro"><span className="small-label">VIER VAARDIGHEDEN</span><h2>Een taal leer je door ze te gebruiken.</h2></div>
        <div className="skill-grid">
          <article className="skill-card"><span className="skill-icon reading">Aa</span><div><h3>Lezen</h3><p>Begrijp korte teksten en berichten.</p></div></article>
          <article className="skill-card"><span className="skill-icon listening">♫</span><div><h3>Luisteren</h3><p>Oefen met alledaagse gesprekken.</p></div></article>
          <article className="skill-card"><span className="skill-icon writing">✎</span><div><h3>Schrijven</h3><p>Maak zinnen en korte berichten.</p></div></article>
          <article className="skill-card"><span className="skill-icon speaking">◌</span><div><h3>Spreken</h3><p>Gebruik Nederlands in echte situaties.</p></div></article>
        </div>
      </section>

      <section className="path-section" id="leerpad">
        <div className="path-heading">
          <div><span className="small-label">JOUW LEERPAD</span><h2>Begin waar jij bent.</h2><p>Kies een niveau en werk stap voor stap verder.</p></div>
          <div className="level-switch" role="group" aria-label="Kies je niveau">
            <button className={level === "1.1" ? "selected" : ""} onClick={() => { setLevel("1.1"); setAnswer(null); }}>1.1 <small>Beginner</small></button>
            <button className={level === "1.2" ? "selected" : ""} onClick={() => { setLevel("1.2"); setAnswer(null); }}>1.2 <small>Verder leren</small></button>
          </div>
        </div>
        <div className="unit-grid">
          {visibleUnits.map((unit) => (
            <article className="unit-card" key={unit.number}>
              <div className="unit-top"><span className="unit-number">{unit.number}</span><span className="unit-level">NIVEAU {unit.level}</span></div>
              <h3>{unit.title}</h3><p>{unit.detail}</p>
              <div className="unit-bottom"><span>{unit.lessons} lessen</span><button onClick={() => setShowLesson(true)} aria-label={`Open les ${unit.title}`}>Start les <span>→</span></button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="practice-section">
        <div className="practice-copy"><span className="small-label">PROBEER HET ZELF</span><h2>Een klein beetje oefenen. Elke dag.</h2><p>Test meteen wat je al weet. Je krijgt direct feedback bij je antwoord.</p></div>
        <div className="quiz-card">
          <div className="quiz-meta"><span>SNELLE OEFENING</span><span>1 VRAAG</span></div>
          <h3>Welke zin is correct?</h3>
          <p className="quiz-hint">Choose the correct Dutch sentence.</p>
          <div className="answers">
            {choices.map((choice, index) => <button key={choice.label} className={answer === index ? (choice.correct ? "answer correct" : "answer incorrect") : "answer"} onClick={() => setAnswer(index)}>{choice.label}<span>{answer === index ? (choice.correct ? "✓" : "×") : "○"}</span></button>)}
          </div>
          {answer !== null && <p className={choices[answer].correct ? "feedback good" : "feedback bad"}>{choices[answer].correct ? "Goed gedaan! “Ik heet Sara” is correct." : "Nog niet helemaal. Gebruik: ik + heet + naam."}</p>}
        </div>
      </section>

      <footer id="over"><div className="brand"><span className="brand-mark">NL</span><span>Nederlands <strong>Leren</strong></span></div><p>Praktisch Nederlands voor het leven in Vlaanderen.</p><span className="footer-note">Een onafhankelijk leerproject · Geen officieel NT2-certificaat</span></footer>

      {showLesson && <div className="modal-backdrop" role="presentation" onClick={() => setShowLesson(false)}><section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowLesson(false)} aria-label="Sluiten">×</button><span className="small-label">NIVEAU 1.1 · LES 1</span><h2 id="modal-title">Hallo! Ik ben Sara.</h2><p>In deze les leer je iemand begroeten en jezelf voorstellen.</p><div className="dialogue"><p><strong>Sara:</strong> Hallo! Ik ben Sara. Hoe heet jij?</p><p><strong>Ali:</strong> Hallo Sara. Ik heet Ali.</p></div><p className="translation">English: Hello! I am Sara. What is your name? — Hello Sara. My name is Ali.</p><button className="primary-button modal-action" onClick={() => setShowLesson(false)}>Begrepen <span>✓</span></button></section></div>}
    </main>
  );
}
