// =======================================================
// ✅ TypeScript – Fonctions génériques : erreurs fréquentes
// =======================================================

// ⚠️ 1️⃣ Fonction trop "any" → perte du typage

// 🔹 Erreur :
function echoBad(value: any): any {
  return value;
}

let result = echoBad("Kasongo");
result.toUpperCase(); // ❌ Pas d’aide au typage : any

// ✅ Exemple corrigé :
function echoGood<T>(value: T): T {
  return value;
}

let correct = echoGood("Kasongo");
console.log(correct.toUpperCase()); // ✅ auto-complétion OK

// =======================================================

// ⚠️ 2️⃣ Ne pas contraindre le type `T` quand c’est nécessaire

// 🔹 Erreur :
function getLength<T>(value: T): number {
  return value.length; // ❌ Property 'length' does not exist on type 'T'
}

// ✅ Exemple corrigé avec une contrainte :
function getLengthFixed<T extends { length: number }>(value: T): number {
  return value.length;
}

getLengthFixed("Kasongo");       // ✅ string a length
getLengthFixed([1, 2, 3]);       // ✅ array a length
// getLengthFixed(123);          // ❌ number n'a pas length

// =======================================================

// ⚠️ 3️⃣ Mauvais usage dans un tableau

// 🔹 Erreur :
function firstElementBad(arr: any[]): any {
  return arr[0];
}

// ✅ Exemple générique :
function firstElement<T>(arr: T[]): T {
  return arr[0];
}

const num = firstElement<number>([10, 20, 30]); // number
const str = firstElement(["a", "b", "c"]);      // string

// =======================================================

// ⚠️ 4️⃣ Utiliser plusieurs types génériques sans lien clair

// 🔹 Erreur :
function combine<T, U>(a: T, b: U): T {
  return b; // ❌ Erreur : Type 'U' is not assignable to type 'T'
}

// ✅ Exemple corrigé :
function combineFixed<T, U>(a: T, b: U): [T, U] {
  return [a, b];
}

let pair = combineFixed("Nom", 42); // ✅ tuple [string, number]

// =======================================================

// ⚠️ 5️⃣ Générique inutilisé ou inutile

// 🔹 Erreur :
function useless<T>(value: number): number {
  return value;
}
// Ici `T` ne sert à rien ! 😅

// ✅ Supprimer ou utiliser :
function identity<T>(value: T): T {
  return value;
}

// =======================================================

// ⚠️ 6️⃣ Mauvaise inférence automatique du type générique

// 🔹 Erreur :
let val = identity(null); // Type 'any'

// ✅ Exemple corrigé : forcer le type
let valTyped = identity<string>("Kasongo");
console.log(valTyped.toUpperCase()); // OK

// Ou avec une meilleure signature par défaut :
function identitySafe<T = unknown>(value: T): T {
  return value;
}

// =======================================================
// ✅ Bonus : exemple pro d’une fonction générique filtrée
// =======================================================

function filterByProp<T>(items: T[], key: keyof T, value: T[keyof T]): T[] {
  return items.filter(item => item[key] === value);
}

const users = [
  { id: 1, name: "Kasongo" },
  { id: 2, name: "Le Grand" }
];

const resultUsers = filterByProp(users, "name", "Kasongo");
console.log(resultUsers); // ✅ [{ id: 1, name: "Kasongo" }]
