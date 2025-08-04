"use strict";
// nullishCoalescence.ts
// Exemple basique avec null et undefined
let noms = null;
let nomParDefaut = "Invité";
let resultat = noms ?? nomParDefaut;
console.log(resultat); // "Invité"
// Avec undefined
let ages = undefined;
let ageParDefaut = 18;
let ageResultat = ages ?? ageParDefaut;
console.log(ageResultat); // 18
// Avec une valeur définie (non null/undefined)
let ville = "Paris";
let villeParDefaut = "Londres";
let villeResultat = ville ?? villeParDefaut;
console.log(villeResultat); // "Paris"
// Différence avec l'opérateur || (OR logique)
let valeurZero = 0;
console.log(valeurZero || 42); // 42 car 0 est falsy
console.log(valeurZero ?? 42); // 0 car 0 n'est pas null ni undefined
// Utilisation dans une fonction
function saluer(nom) {
    // Si nom est null ou undefined, on utilise "Invité"
    const nomAffiche = nom ?? "Invité";
    console.log(`Bonjour, ${nomAffiche} !`);
}
saluer("Kasongo"); // Bonjour, Kasongo !
saluer(); // Bonjour, Invité !
// Avec valeurs falsy autres que null/undefined
let fauxVide = "";
console.log(fauxVide || "Valeur par défaut"); // "Valeur par défaut"
console.log(fauxVide ?? "Valeur par défaut"); // "" (vide)
