// Parfait Kasongo, c’est exactement la bonne démarche.
// On va prendre chaque problème du type number, je vais te détailler :

// 1️⃣ l'erreur courante
// 2️⃣ pourquoi ça arrive
// 3️⃣ l'exemple de code qui provoque l'erreur
// 4️⃣ comment le résoudre
// 5️⃣ exemple corrigé

// =======================================================

// ⚠️ 1️⃣ Pas de contrôle de type précis

// 🔹 Erreur :
// On croit qu’on a un int, mais TypeScript ne fait pas de différence :
// number accepte int, float, hex, etc.

// ❌ Mauvais exemple :
let ageIncorrect: number = 25.5; // On attendait un âge entier
console.log(ageIncorrect); // 25.5 (pas logique pour un âge)

// ✅ Exemple corrigé :
let age: number = Math.floor(25.5); // force à entier
console.log(age); // 25

// Ou avec une fonction :
function toInteger(n: number): number {
  if (!Number.isInteger(n)) throw new Error("Doit être un entier");
  return n;
}

let validAge = toInteger(25); // OK
// let invalidAge = toInteger(25.5); // Erreur levée

// =======================================================

// ⚠️ 2️⃣ Problème de précision flottante

// 🔹 Erreur :
console.log(0.1 + 0.2 === 0.3); // false

// ✅ Exemple corrigé :
const epsilon = 0.000001;
console.log(Math.abs(0.1 + 0.2 - 0.3) < epsilon); // true

// =======================================================

// ⚠️ 3️⃣ Division par zéro

// 🔹 Erreur :
console.log(10 / 0); // Infinity

// ✅ Exemple corrigé :
function safeDivide(a: number, b: number): number {
  if (b === 0) throw new Error("Division par zéro interdite");
  return a / b;
}

console.log(safeDivide(10, 2)); // 5
// console.log(safeDivide(10, 0)); // Erreur levée

// =======================================================

// ⚠️ 4️⃣ Propagation de NaN

// 🔹 Erreur :
const result = Math.sqrt(-1); // NaN
console.log(result + 5); // NaN

// ✅ Exemple corrigé :
const resultChecked = Math.sqrt(-1);

if (isNaN(resultChecked)) {
  console.log("Erreur : résultat non numérique");
} else {
  console.log(resultChecked + 5);
}

// =======================================================

// ⚠️ 5️⃣ Comparaison douteuse (flottants)

// 🔹 Erreur :
const x = 0.1 + 0.2;
console.log(x === 0.3); // false

// ✅ Exemple corrigé :
const y = 0.3;
console.log(Math.abs(x - y) < epsilon); // true

// =======================================================

// ⚠️ 6️⃣ Valeurs spéciales non gérées

// 🔹 Erreur :
let special = Infinity;
if (special > 1000000) {
  console.log("Très grand nombre"); // Mais ce n'est pas vraiment un nombre
}

// ✅ Exemple corrigé :
if (isFinite(special)) {
  console.log("Nombre valide:", special);
} else {
  console.log("Valeur spéciale détectée");
}

// =======================================================
// Fin des cas d'erreur liés au type number
// =======================================================
