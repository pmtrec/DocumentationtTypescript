type Personne = {
  nom: string;
  age: number;
};

const personnes: Personne[] = [
  { nom: "Alice", age: 25 },
  { nom: "Bob", age: 17 },
  { nom: "Charlie", age: 30 },
];

// Filtrer les personnes majeures (âge >= 18)
const majeurs = personnes.filter(p => p.age >= 18);

console.log(majeurs);
// [
//   { nom: "Alice", age: 25 },
//   { nom: "Charlie", age: 30 }
// ]
