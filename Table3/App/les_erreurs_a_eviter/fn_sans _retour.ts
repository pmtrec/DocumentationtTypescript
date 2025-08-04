// =======================================================
// ✅ TypeScript – Fonctions sans retour (void)
// =======================================================

// ⚠️ 1️⃣ Penser que toute fonction doit retourner quelque chose

// 🔹 Erreur :
function logName(name: string) {
  console.log("Nom :", name);
}

// ❌ Mauvais : on veut peut-être capturer un retour qui n’existe pas
const res = logName("Kasongo");
console.log(res.toUpperCase()); // ❌ res est void → erreur

// ✅ Corrigé :
function logNameFixed(name: string): void {
  console.log("Nom :", name);
}

logNameFixed("Kasongo"); // ✅ Aucun retour attendu

// =======================================================

// ⚠️ 2️⃣ Confondre `void`, `undefined`, `never`

| Type      | Signification                              |
|-----------|---------------------------------------------|
| `void`    | La fonction **ne retourne rien d’utile**    |
| `undefined` | La fonction **retourne explicitement undefined** |
| `never`   | La fonction **ne retourne jamais** (erreur, boucle infinie)

```ts
function sayHello(): void {
  console.log("Bonjour");
}

function returnsUndef(): undefined {
  return undefined;
}

function crash(): never {
  throw new Error("Erreur critique !");
}
