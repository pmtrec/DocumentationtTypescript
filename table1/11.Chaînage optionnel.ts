// 11. Chaînage optionnel
// Permet d’éviter une erreur si quelque chose est absent.

let utilisateur = { nom: "Alice", adresse: null };

console.log(utilisateur.adresse?.ville); // Pas d’erreur même si adresse est null
