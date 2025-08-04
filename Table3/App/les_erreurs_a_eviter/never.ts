// =======================================================
// ✅ TypeScript - Problèmes fréquents avec le type never
// =======================================================

// ⚠️ 1️⃣ Ne pas comprendre ce que signifie `never`

// 🔹 Erreur conceptuelle :
// Le type `never` signifie "n’arrive jamais" :
// – une fonction qui ne retourne **rien du tout** (parce qu’elle lève une exception ou boucle infinie)

// ❌ Mauvais exemple :
function fail(): never {
  return "erreur"; // ❌ Type '"erreur"' is not assignable to type 'never'
}

// ✅ Exemple corrigé :
function failProperly(): never {
  throw new Error("Une erreur est survenue");
}

// =======================================================

// ⚠️ 2️⃣ Fonctions qui **semblent** retourner quelque chose mais sont typées `never`

// 🔹 Erreur :
function processValue(x: string | number): never {
  if (typeof x === "string") {
    console.log("Chaîne :", x);
  } else if (typeof x === "number") {
    console.log("Nombre :", x);
  }
  // ❌ TypeScript dit : "Function lacks ending return statement and return type does not include 'undefined'"
// Car tu as promis `never`, donc tu ne dois jamais atteindre la fin

// ✅ Exemple corrigé :
function processValueFixed(x: string | number): void {
  if (typeof x === "string") {
    console.log("Chaîne :", x);
  } else if (typeof x === "number") {
    console.log("Nombre :", x);
  }
}

// =======================================================

// ⚠️ 3️⃣ Oublier un cas dans une union discriminée

// 🔹 Erreur :
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    // ❌ Pas de case "square"
    // TypeScript détecte que tu n’as **pas géré tous les cas**
  }
}

// ✅ Exemple corrigé avec case + `never` comme filet de sécurité :
function getAreaSafe(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      throw new Error(`Cas non traité : ${_exhaustiveCheck}`);
  }
}

// =======================================================

// ⚠️ 4️⃣ Affecter `never` à une variable normale

// 🔹 Erreur :
let value: never = "text"; // ❌ Type '"text"' is not assignable to type 'never'

// ✅ Exemple corrigé :
let impossible: never;
// impossible = "ok"; // ❌ Impossible. Par définition, `never` ne peut rien contenir

// Utilisation typique : uniquement pour signaler qu’un cas **ne doit jamais arriver**

// =======================================================

// ⚠️ 5️⃣ Utiliser `never` dans les types trop tôt (au lieu de `unknown` ou `void`)

// 🔹 Erreur de conception :
function doNothing(): never {
  // ❌ Mauvais choix de type
}

// ✅ Exemple corrigé :
function doNothingCorrect(): void {
  // Ne fait rien. `void` est le bon type ici
}

// =======================================================
// ✅ Résumé rapide
// =======================================================

/*
  🔸 `never` signifie : "ça ne retourne jamais" → utilisé dans :
     - fonctions qui **jettent une erreur**
     - boucles infinies
     - logique de sécurité (exhaustivité dans switch)
  🔸 `never` est **inassignable** → on ne lui donne jamais de valeur
  🔸 C’est le type le plus restrictif → sous-type de tous les autres
*/

