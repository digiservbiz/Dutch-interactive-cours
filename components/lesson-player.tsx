"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { isExerciseCorrect, lesson, type Exercise, type Locale } from "../content/lessons/nt2-11-lesson-001";

type Answer = string | string[] | Record<string, string>;
const copy = {
  fr: { goal:"Objectif", vocabulary:"Vocabulaire", grammar:"Grammaire", dialogue:"Dialogue", practice:"Exercices", hint:"Indice", check:"Vérifier", next:"Continuer", finish:"Voir le résultat", close:"Fermer", done:"Leçon terminée", score:"Résultat", restart:"Recommencer", hide:"Masquer l’aide", show:"Afficher l’aide", correct:"Bonne réponse !", retry:"Essayez encore. Vous pouvez afficher un indice.", back:"Retour à l’accueil", moveUp:"Monter", moveDown:"Descendre", selectMeaning:"Choisissez la signification", matchDone:"Associations terminées" },
  en: { goal:"Learning goal", vocabulary:"Vocabulary", grammar:"Grammar", dialogue:"Dialogue", practice:"Practice", hint:"Hint", check:"Check answer", next:"Continue", finish:"See results", close:"Close", done:"Lesson completed", score:"Your score", restart:"Try again", hide:"Hide support", show:"Show support", correct:"Correct!", retry:"Try again. You can reveal a hint.", back:"Back to home", moveUp:"Move up", moveDown:"Move down", selectMeaning:"Choose the meaning", matchDone:"Matching complete" }
};
export default function LessonPlayer({locale,onClose}:{locale:Locale;onClose:()=>void}) {
  const fr = locale === "fr";
  const t = copy[locale];
  const dialogRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  const [step,setStep] = useState(0);
  const [answers,setAnswers] = useState<Record<string,Answer>>({});
  const [checked,setChecked] = useState(false);
  const [hint,setHint] = useState(false);
  const [support,setSupport] = useState(true);
  const exercise = lesson.exercises[step-1];
  const answer = exercise ? answers[exercise.id] : undefined;
  const correct = !!exercise && answer !== undefined && isExerciseCorrect(exercise,answer);
  const score = useMemo(() => lesson.exercises.filter(x => answers[x.id] !== undefined && isExerciseCorrect(x,answers[x.id])).length,[answers]);
  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const closeButton = dialog?.querySelector<HTMLElement>(".modal-close");
    closeButton?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(element => element.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, []);
  const setAnswer = (value: Answer) => { if (!exercise) return; setAnswers(old => ({...old,[exercise.id]:value})); setChecked(false); };
  const labels = lesson.vocabulary;
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={dialogRef} className="lesson-modal lesson-player" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" onClick={onClose} aria-label={t.close}>×</button>
      <div className="lesson-player-head"><span className="small-label">NT2 · 1.1 · LESSON 01</span><span className="lesson-step">{step === 0 ? "1 / 7" : step <= 5 ? (step+1)+" / 7" : "7 / 7"}</span></div>
      <div className="lesson-player-progress"><span style={{width:((step+1)/7*100)+"%"}} /></div>
      {step === 0 && <>
        <h2 id="modal-title">{lesson.title}</h2>
        <p className="lesson-objective">{t.goal}: {fr ? "À la fin de cette leçon, vous pourrez saluer quelqu’un, dire votre nom et demander le nom d’une autre personne." : "By the end of this lesson, you can greet someone, say your name and ask another person's name."}</p>
        <div className="lesson-content-section"><h3>{t.vocabulary}</h3><div className="vocab-grid">{labels.map(v => <div className="vocab-item" key={v[0]}><strong>{v[0]}</strong><span>{v[fr?1:2]}</span></div>)}</div></div>
        <div className="lesson-content-section"><h3>{t.grammar}</h3><h4>{fr ? "Dire son nom avec « heten »" : "Say your name with “heten”"}</h4>{support && <p>{fr ? "Pour dire comment vous vous appelez, utilisez « Ik heet + prénom ». Pour demander le nom d’une personne que vous tutoiez, dites « Hoe heet jij? ». « Ik ben… » signifie « Je suis… » et fonctionne aussi pour se présenter." : "To say your name, use “Ik heet + name”. To ask an informal person their name, say “Hoe heet jij?”. “Ik ben…” means “I am…” and also works for introductions."}</p>}<div className="grammar-examples"><span>Ik heet Sara.</span><span>Ik ben Ali.</span><span>Hoe heet jij?</span></div></div>
        <div className="lesson-content-section"><h3>{t.dialogue}</h3><div className="dialogue">{lesson.dialogue.map((d,i)=><div className="dialogue-line" key={i}><strong>{d[0]}</strong><p>{d[1]}</p>{support && <small>{d[fr?2:3]}</small>}</div>)}</div></div>
        <div className="support-toggle"><span>{fr ? "Aide progressive : guidée" : "Gradual support: guided"}</span><button onClick={()=>setSupport(!support)}>{support?t.hide:t.show}</button></div>
        <button className="primary-button modal-action" onClick={()=>setStep(1)}>{t.practice} <span>→</span></button>
      </>}
      {step > 0 && step <= 5 && exercise && <>
        <span className="small-label">{t.practice} · {step} / 5</span><h2 id="modal-title">{exercise.prompt[fr?0:1]}</h2>
        {exercise.kind === "matching" && <div className="matching-exercise">
          <p className="exercise-description">{t.selectMeaning}</p>
          {exercise.pairs.map(pair => <div className="matching-row" key={pair.dutch}><strong>{pair.dutch}</strong><select aria-label={pair.dutch} value={typeof answer === "object" && !Array.isArray(answer) ? answer[pair.dutch] || "" : ""} onChange={event => setAnswer({...((answer && typeof answer === "object" && !Array.isArray(answer)) ? answer : {}),[pair.dutch]:event.target.value})}><option value="">—</option>{exercise.pairs.map(option => <option key={option.dutch} value={option.dutch}>{option[fr?"fr":"en"]}</option>)}</select></div>)}
        </div>}
        {exercise.kind === "ordering" && <div className="ordering-exercise"><p className="exercise-description">{fr?"Utilisez les flèches pour déplacer les mots.":"Use the arrows to move the words."}</p>{(Array.isArray(answer)?answer:exercise.tokens).map((token,index,array)=><div className="ordering-row" key={token}><strong>{token}</strong><div><button type="button" aria-label={t.moveUp+" "+token} disabled={index===0} onClick={()=>{const next=[...array];[next[index-1],next[index]]=[next[index],next[index-1]];setAnswer(next);}}>↑</button><button type="button" aria-label={t.moveDown+" "+token} disabled={index===array.length-1} onClick={()=>{const next=[...array];[next[index+1],next[index]]=[next[index],next[index+1]];setAnswer(next);}}>↓</button></div></div>)}</div>}
        {(exercise.kind === "choice" || exercise.kind === "gap" || exercise.kind === "translation") && <div className="exercise-options">{exercise.options.map(option=><button type="button" key={option} className={answer===option?"exercise-option chosen":"exercise-option"} aria-pressed={answer===option} onClick={()=>setAnswer(option)}>{option}</button>)}</div>}
        {hint && <p className="exercise-hint">{t.hint}: {exercise.hint[fr?0:1]}</p>}
        {checked && <p className={correct?"feedback good":"feedback bad"} role="status" aria-live="polite">{correct?t.correct+" "+exercise.explanation[fr?0:1]:t.retry}</p>}
        <div className="exercise-controls"><button className="text-button" onClick={()=>setHint(!hint)}>{hint?t.hide:t.hint}</button><button className="primary-button" disabled={answer===undefined || (exercise.kind==="matching" && Object.keys(answer as object).length!==exercise.pairs.length)} onClick={()=>{if(!checked)setChecked(true);else if(correct){setStep(step+1);setChecked(false);setHint(false);}}}>{checked?(step===5?t.finish:t.next):t.check}<span> →</span></button></div>
      </>}
      {step===6 && <><span className="small-label">{t.done}</span><h2 id="modal-title">{t.done} 🎉</h2><p>{t.score}: {score} / 5</p><p className="lesson-objective">{fr?"Vous avez travaillé les salutations, les présentations et les questions simples.":"You practised greetings, introductions and simple questions."}</p><button className="primary-button modal-action" onClick={onClose}>{t.back} <span>✓</span></button><button className="text-button" onClick={()=>{setStep(1);setAnswers({});setChecked(false);setHint(false);}}>{t.restart}</button></>}
    </section>
  </div>;
}
