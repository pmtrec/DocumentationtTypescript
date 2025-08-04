// =======================================================
// ✅ TypeScript – Surcharge de méthode ou de fonction
// =======================================================

/*
📌 Définition :
La **surcharge** permet à une même fonction ou méthode
d'accepter différents types ou nombres d'arguments,
tout en gardant un typage fort.
*/

// =======================================================
// ⚠️ 1️⃣ Utiliser une seule signature imprécise avec union

// 🔹 Mauvais :
function parse(value: string | number): string {
  if (typeof value === "number") {
    return value.toString();
  }
  return value.toUpperCase();
}

// ❌ Mauvais car :
/*
- Impossible pour TS de savoir que `parse(123)` retournera une `string`
- Pas de complétion/intellisense par type de paramètre
*/

// ✅ Corrigé avec surcharge :
function parse(value: number): string;
function parse(value: string): string;
function parse(value: string | number): string {
  if (typeof value === "number") {
    return value.toString();
  }
  return value.toUpperCase();
}

console.log(parse("kasongo")); // ✅ KASONGO
console.log(parse(42));        // ✅ "42"

// =======================================================
// ⚠️ 2️⃣ Surcharger une méthode sans implémentation globale

// 🔹 Erreur :
class Logger {
  log(message: string): void;
  log(message: number): void;
  // ❌ manquant : implémentation réelle
}

// ✅ Corrigé :
class LoggerFixed {
  log(message: string): void;
  log(message: number): void;
  log(message: string | number): void {
    console.log("Message:", message);
  }
}

const logger = new LoggerFixed();
logger.log("Kasongo");
logger.log(2025);

// =======================================================
// ⚠️ 3️⃣ Mauvaise utilisation dans les fonctions fléchées

// 🔹 Impossible :
/*
const greet = (x: string): string;
const greet = (x: number): string; ❌ Erreur de syntaxe

// Pas possible avec arrow functions
*/

// ✅ Solution : utiliser `function` classique
function greet(x: string): string;
function greet(x: number): string;
function greet(x: string | number): string {
  return "Bonjour " + x;
}

// =======================================================
// ✅ BONUS : Exemple concret – surcharge + objet

type User = { id: number; name: string };
type Admin = { id: number; role: "admin" };

function getProfile(user: User): string;
function getProfile(user: Admin): string;
function getProfile(user: User | Admin): string {
  if ("role" in user) {
    return `Admin ID ${user.id}`;
  }
  return `User: ${user.name}`;
}

