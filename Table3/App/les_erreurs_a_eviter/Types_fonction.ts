// =======================================================
// ✅ TypeScript – Le type FUNCTION
// =======================================================

// ⚠️ 1️⃣ Utiliser `Function` seul → trop vague et dangereux

// 🔹 Erreur :
let action: Function;

action = () => console.log("Kasongo");
action = 42; // ❌ Pas bloqué par TS si 'Function' est mal configuré

// ✅ Corrigé avec typage précis :
let logAction: () => void;
logAction = () => console.log("Kasongo"); // ✅ OK
// logAction = 42; // ❌ Erreur : 'number' n'est pas une fonction

// =======================================================

// ⚠️ 2️⃣ Oublier les paramètres et le type de retour

// 🔹 Erreur :
let add: Function;
add = (a: number, b: number) => a + b; // Type = Function (vague)

// ✅ Corrigé :
let addTyped: (a: number, b: number) => number;
addTyped = (a, b) => a + b;

// =======================================================

// ⚠️ 3️⃣ Fonction typée avec `any`

// 🔹 Erreur :
let greet: (...args: any[]) => any;

// ✅ Corrigé :
let greetTyped: (name: string) => string;
greetTyped = (name) => `Bonjour ${name}`;

// =======================================================

// ⚠️ 4️⃣ Ne pas utiliser les types de fonctions réutilisables

// 🔹 Mauvais :
const sum = (a: number, b: number): number => a + b;
const mult = (x: number, y: number): number => x * y;

// ✅ Corrigé avec un type alias :
type Operation = (a: number, b: number) => number;

const sumTyped: Operation = (a, b) => a + b;
const multTyped: Operation = (x, y) => x * y;

// =======================================================

// ⚠️ 5️⃣ Mal typé dans les paramètres de fonction

// 🔹 Mauvais :
function execute(fn: Function) {
  fn(); // ❌ on ne sait rien sur ce qu’elle attend
}

// ✅ Corrigé :
function executeTyped(callback: () => void) {
  callback(); // ✅ sûr, on sait que ça ne prend rien et ne retourne rien
}

// ✅ Ou plus complexe :
function withParams(fn: (name: string) => string) {
  console.log(fn("Kasongo"));
}
