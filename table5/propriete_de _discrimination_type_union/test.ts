 // C’est quoi une propriété de discrimination ?
// Une propriété de discrimination est une clé commune (souvent appelée type ou kind) dans plusieurs types d’union.
// Elle sert à identifier clairement quel type tu manipules à un instant donné.

// Pourquoi l'utiliser ?
// Pour éviter les erreurs de type et pour rendre le code plus lisible et maintenable.
// Permet du type-checking ultra-sécurisé
// Rend ton code plus lisible
// Très utile avec les switch

// Exemple
function afficherValeur(val: string | number) {
  if (typeof val === "string") {
    // Ici, TypeScript sait que `val` est une string uniquement
    console.log(val.toUpperCase());
  } else {
    // Ici, TypeScript sait que `val` est un number uniquement
    console.log(val.toFixed(2));
  }
}

afficherValeur("Hello");
afficherValeur(42);


