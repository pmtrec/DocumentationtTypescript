// variableParams.ts

// Fonction qui additionne un nombre variable de nombres
function somme(...nombres: number[]): number {
  return nombres.reduce((total, n) => total + n, 0);
}

// Fonction qui affiche un nombre variable de messages (chaînes de caractères)
function afficherMessages(...messages: string[]): void {
  messages.forEach((msg, index) => {
    console.log(`Message ${index + 1}: ${msg}`);
  });
}

// Fonction avec un paramètre fixe + un paramètre rest
function prefixer(prefix: string, ...nombres: number[]): void {
  nombres.forEach(n => {
    console.log(`${prefix} ${n}`);
  });
}

// Exemple d'utilisation
console.log("Exemple somme:");
console.log(somme(1, 2, 3)); // 6
console.log(somme(10, 20));   // 30
console.log(somme());         // 0

console.log("\nExemple afficherMessages:");
afficherMessages("Bonjour", "Salut", "Au revoir");

console.log("\nExemple prefixer:");
prefixer("Valeur:", 5, 10, 15);
