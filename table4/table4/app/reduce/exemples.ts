//  exemple 1
// calcule la somme des nombres dans un tableau
const numbrs = [1, 2, 3, 4, 5];

const sum = numbrs.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(sum); // Output: 15



// exemle 2

// transforme un tableau d'objets en un objet indexé par un identifiant

// const utilisateurs = [
//   { id: 1, nom: "Ali" },
//   { id: 2, nom: "Baye" }
// ];

// const utilisateurParId = utilisateurs.reduce((acc, user) => {
//   acc[user.id] = user.nom;
//   return acc;
// }, {} as Record<number, string>);

// console.log(utilisateurParId);
// { 1: "Ali", 2: "Baye" }






