export type Locale = "fr" | "en";
export type ChoiceExercise = { id:string; kind:"choice"|"gap"|"translation"; prompt:[string,string]; options:string[]; correct:string; hint:[string,string]; explanation:[string,string] };
export type MatchingExercise = { id:string; kind:"matching"; prompt:[string,string]; pairs:{dutch:string;fr:string;en:string}[]; hint:[string,string]; explanation:[string,string] };
export type OrderingExercise = { id:string; kind:"ordering"; prompt:[string,string]; tokens:string[]; correct:string[]; hint:[string,string]; explanation:[string,string] };
export type Exercise = ChoiceExercise | MatchingExercise | OrderingExercise;
export const lesson = {
 title:"Hallo! Ik ben Sara.",
 vocabulary:[
  ["hallo","bonjour / salut","hello"],["goedemorgen","bonjour (le matin)","good morning"],["goedenavond","bonsoir","good evening"],["ik","je / moi","I"],["jij","tu / toi","you (informal)"],["heten","s’appeler","to be called"],["hoe heet jij?","comment tu t’appelles ?","what is your name?"],["aangenaam","enchanté(e)","pleased to meet you"]
 ] as [string,string,string][],
 dialogue:[
  ["Sara","Hallo! Ik ben Sara. Hoe heet jij?","Bonjour ! Je suis Sara. Comment tu t’appelles ?","Hello! I’m Sara. What is your name?"],
  ["Ali","Hallo Sara. Ik heet Ali.","Bonjour Sara. Je m’appelle Ali.","Hello Sara. My name is Ali."],
  ["Sara","Aangenaam, Ali!","Enchantée, Ali !","Nice to meet you, Ali!"],
  ["Ali","Aangenaam!","Enchanté !","Nice to meet you!"]
 ] as [string,string,string,string][],
 exercises:[
  {id:"e1",kind:"choice",prompt:["Choisissez la phrase correcte pour dire « Je m’appelle Sara ».","Choose the correct sentence for “My name is Sara”."],options:["Ik heet Sara.","Mijn heet Sara.","Ik zijn Sara."],correct:"Ik heet Sara.",hint:["Commencez par « Ik » et utilisez « heet ».","Start with “Ik” and use “heet”."],explanation:["« Ik heet Sara » signifie « Je m’appelle Sara ».","“Ik heet Sara” means “My name is Sara”."]},
  {id:"e2",kind:"matching",prompt:["Associez chaque expression à sa signification.","Match each Dutch phrase with its meaning."],pairs:[{dutch:"Hallo",fr:"bonjour",en:"hello"},{dutch:"Goedemorgen",fr:"bonjour (le matin)",en:"good morning"},{dutch:"Aangenaam",fr:"enchanté(e)",en:"nice to meet you"}],hint:["« Goedemorgen » s’utilise le matin.","Use “Goedemorgen” in the morning."],explanation:["Les trois associations sont correctes.","All three matches are correct."]},
  {id:"e3",kind:"ordering",prompt:["Remettez les mots dans l’ordre pour demander le nom de quelqu’un.","Put the words in order to ask someone’s name."],tokens:["jij?","Hoe","heet"],correct:["Hoe","heet","jij?"],hint:["La question commence par « Hoe ».","The question starts with “Hoe”."],explanation:["« Hoe heet jij? » est la question informelle correcte.","“Hoe heet jij?” is the correct informal question."]},
  {id:"e4",kind:"gap",prompt:["Complétez : « Ik ___ Sara. »","Complete: “Ik ___ Sara.”"],options:["heet","heten","heette"],correct:"heet",hint:["C’est la forme de « heten » avec « ik ».","It is the form of “heten” with “ik”."],explanation:["Avec « ik », on utilise « heet » au présent.","With “ik”, use “heet” in the present tense."]},
  {id:"e5",kind:"translation",prompt:["Traduisez en néerlandais : « Bonjour, je suis Ali. »","Translate into Dutch: “Hello, I am Ali.”"],options:["Hallo, ik ben Ali.","Hallo, jij bent Ali.","Goedemorgen, ik heet Sara."],correct:"Hallo, ik ben Ali.",hint:["« Je suis » se traduit par « ik ben ».","“I am” translates as “ik ben”."],explanation:["« Hallo, ik ben Ali » est une présentation naturelle.","“Hallo, ik ben Ali” is a natural introduction."]}
 ] satisfies Exercise[]
};
export function isExerciseCorrect(exercise:Exercise,answer:string|string[]|Record<string,string>):boolean {
 if(exercise.kind==="matching") {
  if(Array.isArray(answer)||typeof answer!=="object") return false;
  const keys=Object.keys(answer);
  return keys.length===exercise.pairs.length && exercise.pairs.every(pair=>answer[pair.dutch]===pair.dutch);
 }
 if(exercise.kind==="ordering") return Array.isArray(answer)&&answer.join(" ")===exercise.correct.join(" ");
 return typeof answer==="string"&&answer===exercise.correct;
}
