// ==============================
// 🎯 FICHIER : decorateurs-exemple.ts
// Objectif : comprendre les décorateurs avec des exemples simples
// Auteur : Le grand codeur Kasongo 👑
// ==============================

import 'reflect-metadata'; // Nécessaire si tu veux utiliser des métadonnées (optionnel ici)

// ==============================
// 🧩 1. Décorateur de classe
// ==============================
function Logger(constructor: Function) {
  console.log(`✅ Classe chargée : ${constructor.name}`);
}

// ==============================
// 🧩 2. Décorateur de méthode
// ==============================
function LogAppel(target: any, methodName: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`📞 Appel de ${methodName} avec arguments :`, args);
    return originalMethod.apply(this, args);
  };
}

// ==============================
// 🧩 3. Décorateur de propriété
// ==============================
function ReadOnly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false,
    configurable: false
  });
}

// ==============================
// 🧩 4. Décorateur de paramètre
// ==============================
function LogParametre(target: Object, methodName: string, paramIndex: number) {
  console.log(`🧪 Paramètre #${paramIndex} décoré dans la méthode ${methodName}`);
}

// ==============================
// 🏫 Classe utilisant les décorateurs
// ==============================
@Logger // On décore toute la classe
class Utilisateur {
  
  @ReadOnly // Propriété non modifiable
  id: number = 1;

  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }

  @LogAppel // Décorateur de méthode
  direBonjour(@LogParametre message: string) {
    console.log(`${message}, je suis ${this.nom}`);
  }
}

// ==============================
// 🧪 Exemple d'utilisation
// ==============================
const user = new Utilisateur("Kasongo");

user.direBonjour("Bonjour"); // Appel surveillé
user.id = 99;                // ❌ Ne marchera pas : propriété en lecture seule
console.log("ID réel :", user.id);
