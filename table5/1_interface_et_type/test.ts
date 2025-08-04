// 1. Pourquoi utiliser interface ?

   // Définir un contrat clair pour les objets ou les classes (exemple : un objet utilisateur, une classe qui doit implémenter certaines méthodes).
   // Faciliter la maintenance et la lisibilité du code.
   // Bénéficier de la fusion automatique des interfaces (utile quand on veut étendre ou compléter un type défini ailleurs).
   // Travail collaboratif : plusieurs modules peuvent étendre une même interface.

   // Comment?

interface Utilisateur {
  nom: string;
  age: number;
}

const user: Utilisateur = {
  nom: "Alassane",
  age: 30
};
console.log(user.nom);

//Peut être utilisée pour implémenter des classes :

class Client implements Utilisateur {
  constructor(public nom: string, public age: number) {}
}



 // Pourquoi utiliser type ?
// Pourquoi ?

    // Plus flexible que l’interface, car il peut représenter des types complexes :

        // Unions (string | number),

        // Intersections (TypeA & TypeB),

        // Tuples ([string, number]),

        // Alias de types primitifs ou littéraux.

    // Idéal pour des types combinés ou des définitions plus riches.


type utilisateur = {
  nom: string;
  age: number;
}
const User: utilisateur = {
  nom: 'Alou',
  age: 35
}
console.log(User);




