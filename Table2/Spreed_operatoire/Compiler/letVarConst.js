"use strict";
// 📘 TypeScript complet avec quiz et exercices : var, let, const
// ===== 1. var =====
console.log('var before declaration:', xVar); // undefined (hoisting)
var xVar = 10;
function scopeVar() {
    var x = 1;
    if (true) {
        var x = 2; // redéclare dans même scope (fonction)
        console.log('var inside if:', x); // 2
    }
    console.log('var outside if:', x); // 2
}
scopeVar();
// QUESTION 1 : Quel sera affiché si on retire la déclaration var x = 2; dans le if ?
// TODO : Répondre ici en commentaire
// ===== 2. let =====
// console.log(xLet); // Error: Cannot access before initialization
let xLet = 10;
xLet = 20; // OK réaffectation
function scopeLet() {
    let y = 1;
    if (true) {
        let y = 2; // différent scope (bloc)
        console.log('let inside if:', y); // 2
    }
    console.log('let outside if:', y); // 1
}
scopeLet();
// EXERCICE 1 : Essaye de redéclarer let y dans la même portée. Que se passe-t-il ? 
// TODO : Essayer et noter le résultat ici
// ===== 3. const =====
const PI = 3.14;
// PI = 3.1415; // Error: Cannot reassign
const objConst = { name: 'Kasongo' };
objConst.name = 'Le Grand'; // OK, objet mutable
// objConst = {}; // Error: Cannot reassign
// QUESTION 2 : Pourquoi est-il possible de modifier objConst.name mais pas de réassigner objConst ?
// TODO : Répondre ici en commentaire
// ===== 4. Boucles et var/let =====
// var : même variable dans toute la fonction
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log('var i:', i), 1000); // Affiche 3,3,3
}
// let : variable par itération (bloc)
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log('let j:', j), 1000); // Affiche 0,1,2
}
// EXERCICE 2 : Modifie la boucle avec var pour utiliser une IIFE et corriger le comportement.  
// TODO : Écrire la correction ici
// ===== 5. Redéclaration =====
// var redéclare sans erreur
var xVar = 50; // OK
// let xLet = 30; // Error: Cannot redeclare
// const PI = 3.14159; // Error: Cannot redeclare
// QUESTION 3 : Explique pourquoi var permet la redéclaration et let/const non.
// TODO : Répondre ici
// ===== 6. Hoisting résumé =====
// var est hoisté et initialisé à undefined
console.log('hoisting var:', hoistVar); // undefined
var hoistVar = 100;
// let/const sont hoistés mais non initialisés (TDZ)
try {
    console.log('hoisting let:', hoistLet); // ReferenceError
}
catch (e) {
    console.log('hoisting let error:', e.message);
}
let hoistLet = 200;
try {
    console.log('hoisting const:', hoistConst); // ReferenceError
}
catch (e) {
    console.log('hoisting const error:', e.message);
}
const hoistConst = 300;
// QUESTION 4 : Qu’est-ce que la TDZ (Temporal Dead Zone) ?  
// TODO : Répondre ici
// ===== 7. Résumé rapide =====
// var : portée fonction, hoisting, redéclaration possible, réaffectation possible
// let : portée bloc, pas de redéclaration, réaffectation possible
// const : portée bloc, pas de redéclaration, pas de réaffectation
// ===== 8. Conclusion pratique =====
// Toujours préférer const par défaut, let si variable modifiable, éviter var sauf cas legacy
// EXERCICE FINAL : Essaie de déclarer des variables en var, let, const et observe les comportements.
// TODO : Écris ici ton code d’essai
