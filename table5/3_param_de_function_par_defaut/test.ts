// Définition simple
// Un paramètre par défaut est un paramètre qui a une valeur automatique si on ne l’indique pas lors de l’appel de la fonction.

 // Pourquoi c’est utile ?
// Pour éviter les undefined
// Pour simplifier les appels de fonction
// Pour gérer des comportements optionnels

// Exemple de code
function saluer(nom: string = "visiteur") {
  return `Bonjour ${nom}`;
}
console.log(saluer()); // Bonjour visiteur
console.log(saluer("Kasongo")); // Bonjour Kasongo

function calculerPrix(prixHT: number, taxe: number = 0.2): number {
  return prixHT * (1 + taxe);
}
console.log(calculerPrix(100)); // 120
console.log(calculerPrix(100, 0.1)); // 110

function lancerJeu(config = { niveau: "facile", vies: 3 }) {
  console.log(`Niveau: ${config.niveau}, Vies: ${config.vies}`);
}
lancerJeu(); // Niveau: facile, Vies: 3
lancerJeu({ niveau: "difficile", vies: 1 }); // Niveau: difficile, Vies: 1


 //À éviter
//Mauvaise pratique	Explication
//Mettre des paramètres par défaut avant les obligatoires	TypeScript ne le permet pas
//Oublier de gérer undefined dans un objet passé	Peut provoquer crash runtime
//Mettre trop de logique dans les valeurs par défaut	Rend la fonction dure à lire

