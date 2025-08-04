// destructurationErreurs.ts

// ===========================================
// 🧠 ERREUR 1 : Destructuration sur undefined ou null
// ===========================================
try {
  const obj1 = undefined;
  // const { a } = obj1; // ❌ Erreur si décommenté
  const { a } = obj1 ?? {}; // ✅ Solution
  console.log("a =", a); // undefined
} catch (e) {
  console.log("Erreur 1 :", e);
}

// ===========================================
// 🧠 ERREUR 2 : Propriété absente = undefined
// ===========================================
const obj2 = { x: 42 };
const { y } = obj2;
console.log("y =", y); // undefined

// ✅ Solution avec valeur par défaut
const { y: yAvecDefaut = 0 } = obj2;
console.log("yAvecDefaut =", yAvecDefaut); // 0

// ===========================================
// 🧠 ERREUR 3 : Mauvais nom de propriété
// ===========================================
const obj3 = { nom: "Kasongo" };
const { name } = obj3; // ❌ undefined

console.log("name (mauvais nom) =", name); // undefined

// ✅ Solution : renommage correct
const { nom: nameCorrect } = obj3;
console.log("nameCorrect =", nameCorrect); // Kasongo

// ===========================================
// 🧠 ERREUR 4 : Trop peu d'éléments dans un tableau
// ===========================================
const arr = [1];
const [a, b] = arr;
console.log("a =", a); // 1
console.log("b =", b); // undefined

// ✅ Solution : valeur par défaut
const [x, y2 = 99] = arr;
console.log("y2 =", y2); // 99

// ===========================================
// 🧠 ERREUR 5 : Mauvais type (TypeScript)
// ===========================================

function afficher1({ nom }: { nom: string }) {
  console.log("nom =", nom);
}

// afficher1({}); // ❌ Erreur car "nom" est requis

// ✅ Solution : rendre "nom" optionnel
function afficher2({ nom }: { nom?: string }) {
  console.log("nom =", nom ?? "Invité");
}

afficher2({}); // OK

// ===========================================
// 🧠 ERREUR 6 : Confusion entre tableau et objet
// ===========================================
const fauxTableau = { 0: "a", 1: "b" };

// const [e1, e2] = fauxTableau; // ❌ Erreur : Not iterable
// ✅ Solution : utiliser un vrai tableau
const vraiTableau = ["a", "b"];
const [e1, e2] = vraiTableau;
console.log("e1 =", e1, "e2 =", e2);

// ===========================================
// ✅ Cas avancé : Destructuration avec le rest operator
// ===========================================
const users = {
  nom: "Kasongo",
  age: 25,
  pays: "RD Congo",
};

const { nom, ...infosRestantes } = user;
console.log("nom =", nom); // Kasongo
console.log("infosRestantes =", infosRestantes); // { age: 25, pays: "RD Congo" }

const user = null;
const { name } = user; // ❗💥 ERREUR
// TypeScript (ou JavaScript) tente de récupérer des propriétés (name) à partir de null, ce qui n’est pas un objet.

// Tu obtiens cette erreur :

// TypeError: Cannot destructure property 'name' of 'null' as it is null.


