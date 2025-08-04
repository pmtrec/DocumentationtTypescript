// =======================================================
// ✅ TypeScript – Méthode .find()
// =======================================================

// 📌 Syntaxe :
array.find(callbackFn)

// Elle renvoie le **premier élément** qui satisfait la condition,
// ou `undefined` si aucun élément trouvé

// =======================================================
// ⚠️ 1️⃣ Ne pas vérifier le retour possible de `undefined`

// 🔹 Erreur :
const users = [
  { id: 1, name: "Kasongo" },
  { id: 2, name: "Coder" }
];

const found = users.find(u => u.id === 3);
console.log(found.name); // ❌ Erreur possible si `found` est undefined

// ✅ Corrigé :
if (found) {
  console.log(found.name); // ✅ OK
} else {
  console.log("Utilisateur non trouvé");
}

// =======================================================
// ⚠️ 2️⃣ Mauvais typage de l’élément trouvé

// 🔹 Erreur :
const numbers = [1, 2, 3];
const result: number = numbers.find(n => n > 10); // ❌ Type 'number | undefined' not assignable to 'number'

// ✅ Corrigé :
const resultSafe: number | undefined = numbers.find(n => n > 10);

// Ou encore mieux :
if (typeof resultSafe === "number") {
  console.log("Trouvé :", resultSafe);
} else {
  console.log("Aucun résultat");
}

// =======================================================
// ⚠️ 3️⃣ Utiliser find pour récupérer un index (mauvaise méthode)

const names = ["kasongo", "le", "grand"];

// ❌ Mauvais usage :
const person = names.find(n => n === "le");
const index = names.indexOf(person!); // marche, mais inefficace

// ✅ Meilleur : utiliser .findIndex directement
const index2 = names.findIndex(n => n === "le"); // ✅ Rapide, direct

// =======================================================
// ⚠️ 4️⃣ Oublier de typer un tableau d’objets

// 🔹 Erreur :
const produits = [{ id: 1, nom: "Tissu" }, { id: 2, nom: "Fil" }];
const p = produits.find(x => x.id === 1);
console.log(p.nom); // ❌ Possible erreur si `p` est undefined

// ✅ Corrigé :
type Produit = { id: number; nom: string };
const stock: Produit[] = [{ id: 1, nom: "Tissu" }, { id: 2, nom: "Fil" }];

const article = stock.find(p => p.id === 1);

if (article) {
  console.log(article.nom); // ✅
} else {
  console.log("Article introuvable");
}

// =======================================================
// ✅ BONUS : find avec des types génériques
// =======================================================

function safeFind<T>(
  array: T[],
  predicate: (item: T) => boolean
): T | undefined {
  return array.find(predicate);
}

const clients = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Binta" }
];

const client = safeFind(clients, c => c.id === 2);

if (client) {
  console.log(client.name); // ✅ Binta
}
