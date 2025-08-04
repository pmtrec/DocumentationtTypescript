// =======================================================
// ✅ TypeScript – Alias de type (type personnalisé)
// =======================================================

// ⚠️ 1️⃣ Utiliser plusieurs fois le même objet sans alias

// 🔹 Erreur :
function createUser(user: { name: string; age: number }) {}
function updateUser(user: { name: string; age: number }) {}
function deleteUser(user: { name: string; age: number }) {}

// ❌ Répétition → difficile à maintenir

// ✅ Exemple corrigé :
type User = {
  name: string;
  age: number;
};

function createUserFixed(user: User) {}
function updateUserFixed(user: User) {}
function deleteUserFixed(user: User) {}

// 👍 Lisible, réutilisable, cohérent

// =======================================================

// ⚠️ 2️⃣ Croire qu’un `type` est équivalent à une `interface` à 100%

// 🔹 Erreur :
type A = { a: string };
type B = { b: string };

// type C = A & B; ✅ Fusion possible (intersection)
// Mais :
// type D = A | B; // Union ok, mais usage doit être sécurisé

// ✅ Conseil :
/*
  - `type` = plus flexible (union, intersection, tuples, etc.)
  - `interface` = extensible par héritage (`extends`)
*/

// =======================================================

// ⚠️ 3️⃣ Utiliser `type` mais oublier les types littéraux

// 🔹 Erreur :
function setStatus(status: string) {
  // Accepté : "pending", "ok", "error", "bonjour", "pizza" 😅
}

// ✅ Exemple corrigé :
type Status = "pending" | "ok" | "error";

function setStatusTyped(status: Status) {
  console.log("Status:", status);
}

setStatusTyped("ok");      // ✅
setStatusTyped("pending"); // ✅
// setStatusTyped("raté"); // ❌ Erreur TS : not assignable to type 'Status'

// =======================================================

// ⚠️ 4️⃣ Oublier que les alias sont aussi valables pour fonctions, unions, tuples…

// 🔹 Erreur :
function logUser(user: { id: number; name: string; active: boolean }) {}
function logTuple(x: [string, number]) {}

// ✅ Exemple amélioré :
type UserLog = {
  id: number;
  name: string;
  active: boolean;
};

type UserTuple = [string, number];

function logUserFixed(u: UserLog) {}
function logTupleFixed(x: UserTuple) {}

// =======================================================

// ⚠️ 5️⃣ Oublier d’utiliser les alias pour les unions complexes

// 🔹 Erreur :
function handleResponse(r: "ok" | "error" | "timeout" | "offline") {
  console.log(r);
}

// ✅ Exemple avec alias :
type ResponseStatus = "ok" | "error" | "timeout" | "offline";

function handleResponseFixed(r: ResponseStatus) {
  console.log("État :", r);
}

// =======================================================

// ⚠️ 6️⃣ Utiliser un alias trop général

// 🔹 Erreur :
type MyData = any; // ❌ Le type est inutile, pas mieux qu’un "any"

// ✅ Correction :
type ID = number | string;
type Json = Record<string, unknown>;
type Nullable<T> = T | null;

let x: Nullable<string> = null;
let obj: Json = { name: "Kasongo" };

// =======================================================

// ✅ BONUS : Génériques avec type alias

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

type Product = {
  id: number;
  label: string;
};

const response: ApiResponse<Product> = {
  success: true,
  data: {
    id: 1,
    label: "Tissu brodé"
  }
};
