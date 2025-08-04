// =======================================================
// ✅ TypeScript – Types de retour des fonctions
// =======================================================

// ⚠️ 1️⃣ Oublier de spécifier le type de retour

// 🔹 Erreur :
function getAge() {
  return "30"; // TypeScript déduit : string
}

const age: number = getAge(); // ❌ Erreur si on s’attend à number

// ✅ Corrigé :
function getAgeCorrect(): number {
  return 30;
}

// 👍 Toujours spécifier le type si le retour est important

// =======================================================

// ⚠️ 2️⃣ Mauvais type de retour déclaré

// 🔹 Erreur :
function add(x: number, y: number): string {
  return x + y; // ❌ Type 'number' is not assignable to type 'string'
}

// ✅ Corrigé :
function addCorrect(x: number, y: number): number {
  return x + y;
}

// =======================================================

// ⚠️ 3️⃣ Utiliser `void` au lieu de `never` ou `any` sans réfléchir

// 🔹 Erreur :
function fail(): void {
  throw new Error("Erreur"); // ❌ Mauvais retour : c’est `never`, pas `void`
}

// ✅ Corrigé :
function failProper(): never {
  throw new Error("Erreur fatale");
}

// ✅ Différences :
/*
  - `void` : la fonction ne retourne rien (mais termine normalement)
  - `never` : la fonction ne termine jamais (throw ou boucle infinie)
*/

// =======================================================

// ⚠️ 4️⃣ Retour `void` mais on essaie d’utiliser le résultat

// 🔹 Erreur :
function logMessage(msg: string): void {
  console.log(msg);
}

const result = logMessage("Hello");
result.toUpperCase(); // ❌ Erreur : void n’a pas de méthode

// ✅ Corrigé :
function logAndReturn(msg: string): string {
  console.log(msg);
  return msg;
}

const r = logAndReturn("Kasongo");
console.log(r.toUpperCase()); // ✅

```ts

// =======================================================

// ⚠️ 5️⃣ Type de retour trop vague : `any`

// 🔹 Erreur :
function getData(): any {
  return { id: 1, name: "Kasongo" };
}

const data = getData(); 
// ❌ Pas de sécurité : data.toUpperCase() compiles même si c’est un objet

// ✅ Corrigé :
type User = { id: number; name: string };

function getDataTyped(): User {
  return { id: 1, name: "Kasongo" };
}

// =======================================================

// ⚠️ 6️⃣ Fonction qui retourne plusieurs types mal gérés

// 🔹 Erreur :
function getResult(success: boolean): string | number {
  return success ? "ok" : 404;
}

// Problème : le type est flou

// ✅ Corrigé :
type Result = { status: "ok"; data: string } | { status: "error"; code: number };

function getResultTyped(success: boolean): Result {
  if (success) return { status: "ok", data: "Réussi" };
  return { status: "error", code: 404 };
}
