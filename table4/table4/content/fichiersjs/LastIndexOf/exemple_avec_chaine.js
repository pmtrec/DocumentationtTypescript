"use strict";
const phrase = "Ceci est une phrase, une phrase avec des mots.";
const lastPhraseIndex = phrase.lastIndexOf("phrase");
const lastPhraseIndexFrom20 = phrase.lastIndexOf("phrase", 20);
const lastWordIndex = phrase.lastIndexOf("mot");
console.log(`Dernier index de "phrase": ${lastPhraseIndex}`);
console.log(`Dernier index de "phrase" jusqu'à l'index 20: ${lastPhraseIndexFrom20}`);
console.log(`Dernier index de "mot": ${lastWordIndex}`);
