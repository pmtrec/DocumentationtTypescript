// L’intersection de types permet de combiner plusieurs types ensemble pour en former un nouveau.
// Cela signifie que le nouveau type doit contenir toutes les propriétés de tous les types intersectés.

//  Syntaxe et Exemple

type A = { nom: string };
type B = { age: number };

type C = A & B; // type C a nom + age

// C = {

   // nom: string,
   // age: number

// }

let user: C = {
    nom: 'Kassonko',
    age: 23
};

console.log(user);




