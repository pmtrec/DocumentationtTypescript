🔢 1. Typage de base d’un tableau
➤ Syntaxe n°1 (la plus simple) :
ts
Copier
Modifier
const arr: number[] = [1, 2, 3];
✅ Ici, tu dis à TypeScript :
« Ce tableau contient uniquement des nombres (number) »

➤ Syntaxe n°2 (avec Array<T> générique) :
ts
Copier
Modifier
const arr: Array<number> = [1, 2, 3];
Identique au précédent. C’est une question de style ou de préférence.

🧑‍🎓 2. Autres types possibles
📚 Tableau de chaînes
ts
Copier
Modifier
const noms: string[] = ["Kasongo", "Le Grand"];
💡 Tableau de booléens
ts
Copier
Modifier
const flags: boolean[] = [true, false, true];
🧱 Tableau d’objets
ts
Copier
Modifier
const users: { nom: string; age: number }[] = [
  { nom: "Kasongo", age: 24 },
  { nom: "Nina", age: 20 },
];
🔁 Ou avec un type personnalisé :

ts
Copier
Modifier
type Utilisateur = {
  nom: string;
  age: number;
};

const users: Utilisateur[] = [
  { nom: "Kasongo", age: 24 },
  { nom: "Nina", age: 20 },
];
🛑 TypeScript t’aidera si tu fais une erreur
ts
Copier
Modifier
const scores: number[] = [10, 20, "30"]; // ❌ erreur ! "30" est une string
🧪 Bonus : tableaux mixtes (tu peux mais ⚠️)
ts
Copier
Modifier
const mixte: (number | string)[] = [1, "Kasongo", 42]; // OK