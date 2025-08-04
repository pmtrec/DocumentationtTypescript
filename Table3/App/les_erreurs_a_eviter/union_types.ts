// =======================================================
// ✅ TypeScript - Problèmes fréquents avec les Types Union
// =======================================================

// ⚠️ 1️⃣ Oublier de gérer tous les cas possibles

// 🔹 Erreur :
function printId(id: number | string) {
  console.log(id.toUpperCase()); // ❌ Erreur : toUpperCase n'existe pas sur type number | string
}

// ✅ Exemple corrigé :
function safePrintId(id: number | string) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

safePrintId("kasongo"); // KASONGO
safePrintId(42);        // 42.00

// =======================================================

// ⚠️ 2️⃣ Penser que les méthodes sont partagées

// 🔹 Erreur :
let value: boolean | string = "ok";
console.log(value.length); // ❌ Erreur potentielle si c’est un boolean

// ✅ Exemple corrigé :
if (typeof value === "string") {
  console.log("Longueur :", value.length);
} else {
  console.log("Booléen :", value);
}

// =======================================================

// ⚠️ 3️⃣ Mauvaise gestion dans les fonctions de retour

// 🔹 Erreur :
function parseInput(input: string): number | boolean {
  if (input === "") return false;
  return parseFloat(input);
}

let result = parseInput("123");
console.log(result.toFixed(2)); // ❌ Erreur : boolean peut ne pas avoir toFixed

// ✅ Exemple corrigé :
if (typeof result === "number") {
  console.log(result.toFixed(2));
} else {
  console.log("Entrée invalide");
}

// =======================================================

// ⚠️ 4️⃣ Mauvais usage de type union dans les objets

// 🔹 Erreur :
type Success = { ok: true; data: string };
type Failure = { ok: false; error: string };
type Result = Success | Failure;

function handle(result: Result) {
  console.log(result.data); // ❌ Erreur : Property 'data' does not exist on type 'Failure'
}

// ✅ Exemple corrigé :
function safeHandle(result: Result) {
  if (result.ok) {
    console.log("Données :", result.data);
  } else {
    console.log("Erreur :", result.error);
  }
}

// =======================================================

// ⚠️ 5️⃣ Ne pas restreindre le type de retour selon l'entrée

// 🔹 Erreur :
function format(input: string | number): string | number {
  return input.toUpperCase(); // ❌ Error: number n'a pas toUpperCase
}

// ✅ Exemple corrigé :
function safeFormat(input: string | number): string | number {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else {
    return input.toFixed(1);
  }
}

// =======================================================

// ⚠️ 6️⃣ Oublier d'utiliser les **type guards**

type Dog = { type: "dog"; bark: () => void };
type Cat = { type: "cat"; meow: () => void };
type Animal = Dog | Cat;

// 🔹 Erreur :
function makeSound(animal: Animal) {
  // animal.bark(); // ❌ bark n'existe pas sur type Cat
}

// ✅ Exemple corrigé avec discriminant :
function safeMakeSound(animal: Animal) {
  if (animal.type === "dog") {
    animal.bark();
  } else {
    animal.meow();
  }
}

// =======================================================
// Fin des erreurs fréquentes avec les types union
// =======================================================
