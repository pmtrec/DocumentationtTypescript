// =======================================================

// ⚠️ 1️⃣ Mauvaise interprétation des valeurs falsy en Boolean

// 🔹 Erreur :
// En JavaScript/TypeScript, certaines valeurs comme 0, "", null, undefined sont "falsy"
// mais ne sont pas forcément des booléens explicites.

// ❌ Mauvais exemple :
let isActiveIncorrect: boolean = 0 as unknown as boolean; // Conversion incorrecte
console.log(isActiveIncorrect); // 0 (qui est falsy, mais pas un bool)

// if (isActiveIncorrect) {
  // Ce bloc ne sera pas exécuté car 0 est falsy, mais ce n’est pas un vrai booléen.
// }

// ✅ Exemple corrigé :
let isActive: boolean = Boolean(0); // Converti explicitement en false
console.log(isActive); // false

if (isActive) {
  console.log("Actif");
} else {
  console.log("Inactif");
}

// =======================================================

// ⚠️ 2️⃣ Mauvaise utilisation de l'opérateur logique

// 🔹 Erreur :
// Confondre l'opérateur d'assignation "=" et l'opérateur de comparaison "==", "==="

// ❌ Mauvais exemple :
let flag: boolean = false;

if (flag = true) {  // Affectation au lieu de comparaison
  console.log("Vrai");
} else {
  console.log("Faux");
}
// Cela affichera "Vrai" car flag = true affecte la valeur true et retourne true

// ✅ Exemple corrigé :
let flagCorrect: boolean = false;

if (flagCorrect === true) { // Comparaison correcte
  console.log("Vrai");
} else {
  console.log("Faux");
}

// =======================================================

// ⚠️ 3️⃣ Comparaison avec valeurs non booléennes

// 🔹 Erreur :
// Comparer un boolean à des chaînes ou nombres directement

// ❌ Mauvais exemple :
let isEnabled: boolean = true;

if (isEnabled === "true") {  // Toujours false
  console.log("Activé");
} else {
  console.log("Désactivé");
}

// ✅ Exemple corrigé :
let isEnabledCorrect: boolean = true;

if (isEnabledCorrect === true) {
  console.log("Activé");
} else {
  console.log("Désactivé");
}

// Ou, plus simplement :
if (isEnabledCorrect) {
  console.log("Activé");
} else {
  console.log("Désactivé");
}

// =======================================================

// ⚠️ 4️⃣ Utiliser Boolean() pour convertir d'autres types en booléens

// 🔹 Erreur :
// Parfois on oublie de convertir explicitement

// ❌ Mauvais exemple :
let someValue: any = "hello";

if (someValue) {
  console.log("Truthy");
}

// Cela marche, mais est-ce clair ? Et si someValue vaut "false" (string) ?

// ✅ Exemple corrigé :
let someValueCorrect: any = "false";

if (Boolean(someValueCorrect)) { // Conversion explicite
  console.log("Truthy");
} else {
  console.log("Falsy");
}

// =======================================================

// ⚠️ 5️⃣ Ne pas confondre booléens et string "true"/"false"

// 🔹 Erreur :
let inputValue: string = "true";

if (inputValue === true) {  // false, car types différents
  console.log("Vrai");
} else {
  console.log("Faux");
}

// ✅ Exemple corrigé :
// Convertir la chaîne en booléen explicitement
let boolFromString = inputValue === "true";

if (boolFromString) {
  console.log("Vrai");
} else {
  console.log("Faux");
}

// =======================================================
// Fin des cas d'erreur liés au type boolean
// =======================================================
