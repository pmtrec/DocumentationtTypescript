
//  TOUTES les façons d'utiliser le ...spread
//  Dans TABLEAUX et OBJETS — avec exemples réels + explication claire

// ===================================================
//  I. Utilisation du SPREAD ... avec les tableaux
// ===================================================

//  1. Copier un tableau (clonage simple)
const original: number[] = [1, 2, 3];
const copie: number[] = [...original];
console.log(copie); // [1, 2, 3]

// 2. Fusionner plusieurs tableaux
const a: number[] = [1, 2];
const b: number[] = [3, 4];
const fusion: number[] = [...a, ...b];
console.log(fusion); // [1, 2, 3, 4]

// 3. Ajouter un élément au début ou à la fin
const fruits: string[] = ['pomme', 'banane'];
const newFruits: string[] = ['🍍', ...fruits, '🍓'];
console.log(newFruits); // ['🍍', 'pomme', 'banane', '🍓']

// 🟩 4. Supprimer des éléments (via destructuration)
const [first, ...rest]: number[] = [1, 2, 3, 4];
console.log(rest); // [2, 3, 4]

// 🟩 5. Convertir une string en tableau
const word: string = 'Kasongo';
const letters: string[] = [...word];
console.log(letters); // ['K', 'a', 's', 'o', 'n', 'g', 'o']

// 🟩 6. Copier un tableau multidimensionnel (shallow copy)
const arr: number[][] = [[1, 2], [3, 4]];
const copy: number[][] = [...arr];
copy[0][0] = 99;
console.log(arr[0][0]); // ⚠️ 99

// 🟩 7. Utiliser ... avec Math (décomposer un tableau en arguments)
const nums: number[] = [10, 20, 5, 8];
const max: number = Math.max(...nums);
console.log(max); // 20

// ===================================================
// ✅ II. Utilisation du SPREAD ... avec les objets
// ===================================================

interface Utilisateur {
  nom: string;
  age: number;
}

const user: Utilisateur = { nom: "Kasongo", age: 25 };
const copyUser: Utilisateur = { ...user };
console.log(copyUser); // { nom: "Kasongo", age: 25 }

const base = { nom: "Kasongo" };
const extra = { age: 30, pays: "SN" };
const userFusion = { ...base, ...extra };
console.log(userFusion); // { nom: "Kasongo", age: 30, pays: "SN" }

const updatedUser = { ...user, age: 26 };
console.log(updatedUser); // { nom: "Kasongo", age: 26 }

const { password, ...infos } = {
  nom: "Kasongo",
  password: "secret",
  age: 25,
};
console.log(infos); // { nom: "Kasongo", age: 25 }

const champ: string = "email";
const valeur: string = "kasongo@email.com";
const userDynamic = { [champ]: valeur, ...{ nom: "Kasongo" } };
console.log(userDynamic); // { email: 'kasongo@email.com', nom: 'Kasongo' }

function afficher({ nom, ...autres }: { nom: string; [key: string]: any }) {
  console.log(nom);     // Kasongo
  console.log(autres);  // { age: 30, pays: "SN" }
}
afficher({ nom: "Kasongo", age: 30, pays: "SN" });