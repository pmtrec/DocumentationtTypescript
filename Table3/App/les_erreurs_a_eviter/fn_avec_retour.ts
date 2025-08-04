// =======================================================
// ✅ TypeScript – Fonctions avec retour typé
// =======================================================

// ⚠️ 1️⃣ Ne pas spécifier le type de retour → inférence floue

// 🔹 Erreur :
function getUsername() {
  return "Kasongo";
}

const name: number = getUsername(); // ❌ Erreur de type si mal utilisé

// ✅ Corrigé :
function getUsernameTyped(): string {
  return "Kasongo";
}

const nameOk = getUsernameTyped(); // ✅ string

// =======================================================

// ⚠️ 2️⃣ Mauvais type de retour spécifié

// 🔹 Erreur :
function sum(a: number, b: number): string {
  return a + b; // ❌ Type 'number' is not assignable to type 'string'
}

// ✅ Corrigé :
function sumCorrect(a: number, b: number): number {
  return a + b;
}

// =======================================================

// ⚠️ 3️⃣ Ne pas gérer les retours conditionnels correctement

// 🔹 Erreur :
function findUser(id: number): { id: number; name: string } {
  if (id === 1) return { id, name: "Kasongo" };
  return null; // ❌ Erreur : `null` n’est pas assignable au type
}

// ✅ Corrigé :
type User = { id: number; name: string };

function findUserSafe(id: number): User | null {
  if (id === 1) return { id, name: "Kasongo" };
  return null;
}

// =======================================================

// ⚠️ 4️⃣ Fonction async : mauvais type de retour

// 🔹 Erreur :
async function fetchData(): string {
  return "data"; // ❌ retourne une Promise<string>, pas string
}

// ✅ Corrigé :
async function fetchDataCorrect(): Promise<string> {
  return "data";
}

fetchDataCorrect().then((res) => console.log(res));

// =======================================================

// ⚠️ 5️⃣ Fonction générique avec type de retour

// 🔹 Erreur :
function identity(x: any): any {
  return x; // ❌ Pas de sécurité, pas de typage réel
}

// ✅ Corrigé :
function identityTyped<T>(x: T): T {
  return x;
}

const result = identityTyped<number>(42); // ✅ T = number
