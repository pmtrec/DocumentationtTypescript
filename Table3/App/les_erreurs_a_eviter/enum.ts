// =======================================================
// ✅ TypeScript - Problèmes fréquents avec les enums
// =======================================================

// ⚠️ 1️⃣ Confusion entre enums numériques et string enums

// 🔹 Erreur :
// Par défaut, les enums sont numériques (0, 1, 2, ...), ce qui peut créer des comportements inattendus

// ❌ Mauvais exemple :
enum Status {
  Pending,    // 0
  InProgress, // 1
  Done        // 2
}

let s: Status = 0; // Valide, mais pas très lisible
console.log(s); // 0

// ✅ Exemple corrigé :
enum StatusString {
  Pending = "PENDING",
  InProgress = "IN_PROGRESS",
  Done = "DONE"
}

let statusCorrect: StatusString = StatusString.Pending;
console.log(statusCorrect); // "PENDING"

// =======================================================

// ⚠️ 2️⃣ Accès inverse involontaire (reverse mapping avec enums numériques)

// 🔹 Erreur :
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

console.log(Direction[0]); // "Up" (accès inversé possible)

// Peut être dangereux si tu fais :
let d: any = 2;
console.log(Direction[d]); // "Left" (ok... mais dangereux si `d` est invalide !)

// ✅ Exemple corrigé :
enum SafeDirection {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}

function move(dir: SafeDirection) {
  console.log("Direction choisie :", dir);
}

move(SafeDirection.Left); // 👍
// move("LEFT"); // Ne compile pas si ce n’est pas un membre de l’enum

// =======================================================

// ⚠️ 3️⃣ Utiliser des valeurs qui ne sont pas dans l'enum

// 🔹 Erreur :
enum Role {
  Admin = "ADMIN",
  User = "USER"
}

function isAdmin(role: Role) {
  return role === Role.Admin;
}

let input = "ADMIN";
console.log(isAdmin(input as Role)); // Type coercion dangereuse ❌

// ✅ Exemple corrigé :
function safeIsAdmin(role: unknown): boolean {
  if (role === Role.Admin) return true;
  return false;
}

console.log(safeIsAdmin("ADMIN")); // true
console.log(safeIsAdmin("SUPERADMIN")); // false

// OU mieux : créer une fonction de validation
function isValidRole(value: any): value is Role {
  return Object.values(Role).includes(value);
}

// =======================================================

// ⚠️ 4️⃣ Enum utilisé comme objet… mais pas typé

// 🔹 Erreur :
const ActionType = {
  Create: "CREATE",
  Delete: "DELETE"
};

function dispatchAction(action: string) {
  if (action === ActionType.Create) {
    console.log("Création");
  }
}

// Problème : `action` accepte n’importe quelle chaîne

// ✅ Exemple corrigé :
enum ActionEnum {
  Create = "CREATE",
  Delete = "DELETE"
}

function dispatch(action: ActionEnum) {
  switch (action) {
    case ActionEnum.Create:
      console.log("Création");
      break;
    case ActionEnum.Delete:
      console.log("Suppression");
      break;
    default:
      throw new Error("Action inconnue");
  }
}

dispatch(ActionEnum.Create); // OK
// dispatch("CREATE"); // ❌ Ne compile pas

// =======================================================

// ⚠️ 5️⃣ Trop de responsabilités dans un enum

// 🔹 Erreur :
// Enum trop surchargé (ex : codes d'erreur, messages, types, etc.)

enum Response {
  OK = 200,
  NotFound = 404,
  Message = "Erreur serveur" // ❌ mélange types number et string
}

// ✅ Exemple corrigé :
enum StatusCode {
  OK = 200,
  NotFound = 404
}

enum ErrorMessage {
  ServerError = "Erreur serveur",
  InvalidRequest = "Requête invalide"
}

// Mieux structuré, plus lisible, plus facile à tester

// =======================================================
// Fin des cas d'erreur liés au type enum
// =======================================================
