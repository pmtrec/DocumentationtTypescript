"use strict";
//  TOUTES les façons d'utiliser le ...spread
//  Dans TABLEAUX et OBJETS — avec exemples réels + explication claire
// ===================================================
//  I. Utilisation du SPREAD ... avec les tableaux
// ===================================================
//  1. Copier un tableau (clonage simple)
const original = [1, 2, 3];
const copie = [...original];
console.log(copie); // [1, 2, 3]
// 2. Fusionner plusieurs tableaux
const a = [1, 2];
const b = [3, 4];
const fusion = [...a, ...b];
console.log(fusion); // [1, 2, 3, 4]
// 3. Ajouter un élément au début ou à la fin
const fruits = ['pomme', 'banane'];
const newFruits = ['🍍', ...fruits, '🍓'];
console.log(newFruits); // ['🍍', 'pomme', 'banane', '🍓']
// 🟩 4. Supprimer des éléments (via destructuration)
const [first, ...rest] = [1, 2, 3, 4];
console.log(rest); // [2, 3, 4]
// 🟩 5. Convertir une string en tableau
const word = 'Kasongo';
const letters = [...word];
console.log(letters); // ['K', 'a', 's', 'o', 'n', 'g', 'o']
// 🟩 6. Copier un tableau multidimensionnel (shallow copy)
const arr = [[1, 2], [3, 4]];
const copy = [...arr];
copy[0][0] = 99;
console.log(arr[0][0]); // ⚠️ 99
// 🟩 7. Utiliser ... avec Math (décomposer un tableau en arguments)
const nums = [10, 20, 5, 8];
const max = Math.max(...nums);
console.log(max); // 20
const user = { nom: "Kasongo", age: 25 };
const copyUser = { ...user };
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
const champ = "email";
const valeur = "kasongo@email.com";
const userDynamic = { [champ]: valeur, ...{ nom: "Kasongo" } };
console.log(userDynamic); // { email: 'kasongo@email.com', nom: 'Kasongo' }
function afficher({ nom, ...autres }) {
    console.log(nom); // Kasongo
    console.log(autres); // { age: 30, pays: "SN" }
}
afficher({ nom: "Kasongo", age: 30, pays: "SN" });
