// =======================================================
// ✅ TypeScript – Tableaux (Array)
// =======================================================

// ⚠️ 1️⃣ Ne pas typer un tableau

// 🔹 Erreur :
const notes = [10, 12, 15]; // TypeScript infère : number[]
notes.push("20"); // ❌ si `noImplicitAny` est désactivé

// ✅ Corrigé :
const notesTyped: number[] = [10, 12, 15];
notesTyped.push(20);      // ✅ OK
// notesTyped.push("20"); // ❌ Erreur TS

// =======================================================

// ⚠️ 2️⃣ Mauvais typage du tableau

// 🔹 Erreur :
const noms: string[] = ["Kasongo", "Coder"];
noms.push(123); // ❌ 'number' n'est pas assignable à 'string'

// ✅ Corrigé :
const nomsOk: string[] = ["Kasongo", "Le Grand"];

// =======================================================

// ⚠️ 3️⃣ Mélanger des types sans union explicite

// 🔹 Erreur :
const mix = [1, "texte", true]; // ❌ Type: (string | number | boolean)[]
// pas toujours ce qu'on veut !

// ✅ Corrigé si intentionnel :
const mixTyped: (string | number | boolean)[] = [1, "texte", false];

// ✅ Ou encore mieux :
type Donnee = string | number | boolean;
const mixData: Donnee[] = ["ok", 42, true];

// =======================================================

// ⚠️ 4️⃣ Oublier de typer un tableau d’objets

// 🔹 Erreur :
const produits = [
  { id: 1, nom: "Tissu" },
  { id: 2, nom: "Fil" }
];
// produits[0].prix // ❌ Erreur silencieuse possible

// ✅ Corrigé :
type Produit = {
  id: number;
  nom: string;
};

const produitsTyped: Produit[] = [
  { id: 1, nom: "Tissu" },
  { id: 2, nom: "Fil" }
];

// =======================================================

// ⚠️ 5️⃣ Confondre array simple et tuple

// 🔹 Erreur :
let coord: number[] = [15, 30]; // Peut être [15], [15, 30, 45], etc.

// ✅ Corrigé pour un couple fixe (tuple) :
let coordFixe: [number, number] = [15, 30]; // ✅ longueur exacte

// =======================================================
// ✅ BONUS : Tableau générique avec Array<Type>
// =======================================================

const chiffres: Array<number> = [1, 2, 3]; // équivalent à number[]
const noms2: Array<string> = ["Ali", "Binta"];

// 💡 number[] = Array<number> → mêmes effets
