// =======================================================
// ✅ TypeScript – Problèmes fréquents avec le type object
// =======================================================

// ⚠️ 1️⃣ Utiliser `object` seul : trop vague

// 🔹 Erreur :
function show(obj: object) {
  console.log(obj.name); // ❌ Property 'name' does not exist on type 'object'
}

// Pourquoi ?
// Le type `object` signifie “n’importe quel objet”, mais sans aucune propriété connue.

// ✅ Exemple corrigé :
function showCorrect(obj: { name: string }) {
  console.log(obj.name.toUpperCase());
}

showCorrect({ name: "Kasongo" }); // ✅ KASONGO

// Ou plus générique :
type User = { name: string; age: number };

function showUser(user: User) {
  console.log(`${user.name} a ${user.age} ans`);
}

// =======================================================

// ⚠️ 2️⃣ Confondre `object`, `{}`, `Record`, `any`, `unknown`

// 🔹 Erreur :
let data: object = { id: 1 };
// data.id; // ❌ Propriété inaccessible

// ✅ Correction : utiliser `Record<string, any>` pour un objet dynamique
let dynamic: Record<string, any> = { id: 1, name: "Kasongo" };
console.log(dynamic.name); // ✅

/*
  🔎 Comparaison rapide :
  - `object`          → objet sans accès garanti aux props
  - `{}`              → vide, mais accepte presque tout
  - `Record<K, V>`    → objet indexé
  - `any`             → accepte tout sans vérification (dangereux)
  - `unknown`         → accepte tout mais oblige la vérification avant usage
*/

// =======================================================

// ⚠️ 3️⃣ Trop ouvrir le type : `{}` accepte presque tout

// 🔹 Erreur :
function logAnything(value: {}): void {
  // value.toUpperCase(); // ❌ Propriété inconnue
}

// ✅ Correction :
function logText(value: string | { toUpperCase(): string }) {
  console.log(value.toUpperCase());
}

logText("Kasongo"); // ✅

const customObj = {
  toUpperCase() {
    return "KASONGO 🎯";
  }
};

logText(customObj); // ✅

// =======================================================

// ⚠️ 4️⃣ Mutation d’objet typé `object`

// 🔹 Erreur :
function mutate(o: object) {
  // o.newProp = 5; // ❌ Erreur : impossible d’ajouter une prop à type `object`
}

// ✅ Correction avec index signature :
function mutateSafe(o: Record<string, any>) {
  o["newProp"] = 5;
  console.log(o);
}

mutateSafe({ a: 1 }); // ✅ { a: 1, newProp: 5 }

// =======================================================

// ⚠️ 5️⃣ Croire que `object` accepte tous les types

// 🔹 Erreur :
let val: object;

val = {};            // ✅
val = [];            // ✅ (array est un objet)
val = () => {};      // ✅ (function est un objet)
val = null;          // ❌ null n’est pas un objet
val = 42;            // ❌ number n’est pas un objet

// ✅ Correction :
let valSafe: object | null = {}; // accepte aussi null si besoin

// =======================================================
// ✅ Bonus : typer un objet proprement avec interface ou type
// =======================================================

type Article = {
  id: number;
  title: string;
  price?: number; // propriété optionnelle
};

function printArticle(article: Article) {
  console.log(`ID: ${article.id}, Titre: ${article.title}`);
  if (article.price !== undefined) {
    console.log(`Prix: ${article.price}€`);
  }
}

printArticle({ id: 1, title: "Couture Pro", price: 45 });
printArticle({ id: 2, title: "Couture DIY" }); // prix optionnel

// =======================================================