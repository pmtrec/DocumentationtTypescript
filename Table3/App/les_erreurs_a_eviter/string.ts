// Parfait Kasongo, voici la même démarche pour le type `string`
// On va prendre chaque problème lié aux strings, détaillé comme tu veux :

// 1️⃣ l'erreur courante
// 2️⃣ pourquoi ça arrive
// 3️⃣ l'exemple de code qui provoque l'erreur
// 4️⃣ comment le résoudre
// 5️⃣ exemple corrigé

// =======================================================

// ⚠️ 1️⃣ Accès à des méthodes sur undefined ou null

// 🔹 Erreur :
let nom: string | null = null;
// console.log(nom.toUpperCase()); // ❌ Erreur à l’exécution

// ✅ Solution : vérifier la valeur avant d'utiliser une méthode
if (nom !== null) {
  console.log(nom.toUpperCase());
} else {
  console.log("Nom absent");
}

// Ou utiliser l’opérateur optionnel :
console.log(nom?.toUpperCase()); // ✅ ne plante pas

// =======================================================

// ⚠️ 2️⃣ Comparaison stricte de chaînes sensibles à la casse

// 🔹 Erreur :
const a = "kasongo";
const b = "Kasongo";
console.log(a === b); // false ❌ alors que c'est presque pareil

// ✅ Solution : normaliser les deux chaînes avant comparaison
console.log(a.toLowerCase() === b.toLowerCase()); // true ✅

// =======================================================

// ⚠️ 3️⃣ Concaténation inefficace dans les boucles

// 🔹 Erreur :
let result = "";
for (let i = 0; i < 1000; i++) {
  result += i + ", "; // inefficace ❌
}

// ✅ Solution : utiliser un tableau + join (plus performant)
let arr: string[] = [];
for (let i = 0; i < 1000; i++) {
  arr.push(i.toString());
}
const resultOptimized = arr.join(", ");
console.log(resultOptimized);

// =======================================================

// ⚠️ 4️⃣ Mauvaise gestion des espaces et trims

// 🔹 Erreur :
const input = "   kasongo   ";
if (input === "kasongo") {
  console.log("match");
} else {
  console.log("pas match ❌");
}

// ✅ Solution : utiliser trim()
if (input.trim() === "kasongo") {
  console.log("match ✅");
}

// =======================================================

// ⚠️ 5️⃣ Mauvaise utilisation des modèles de chaîne (template literals)

// 🔹 Erreur :
const name = "Kasongo";
const age = 30;
const msg1 = "Nom : " + name + ", âge : " + age; // fonctionne mais peu lisible ❌

// ✅ Solution : utiliser template literals (backticks)
const msg2 = `Nom : ${name}, âge : ${age}`; // ✅ plus clair
console.log(msg2);

// =======================================================

// ⚠️ 6️⃣ Injection de code ou caractères spéciaux mal gérés

// 🔹 Erreur :
const unsafeInput = "<script>alert('pirate')</script>";
const html = `<div>${unsafeInput}</div>`; // ❌ vulnérable

// ✅ Solution : échapper les caractères spéciaux avant d'injecter
function escapeHtml(input: string): string {
  return input.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const safeHtml = `<div>${escapeHtml(unsafeInput)}</div>`;
console.log(safeHtml); // ✅ sécurisé

// =======================================================
// Fin des cas d'erreur liés au type string
// =======================================================
