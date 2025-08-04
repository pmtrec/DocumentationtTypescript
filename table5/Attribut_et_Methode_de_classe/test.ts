 // Attribut (ou propriété)
//C’est une variable définie dans une classe, représentant une caractéristique de l’objet.
//Méthode
//C’est une fonction définie dans une classe, représentant un comportement ou une action.

// Exemple

class Voiture {
  marque: string; // attribut
  vitesse: number; // attribut

  constructor(marque: string, vitesse: number) {
    this.marque = marque;
    this.vitesse = vitesse;
  }

  demarrer() { // méthode
    console.log(`${this.marque} démarre à ${this.vitesse} km/h`);
  }
}

const v = new Voiture("Toyota", 120);
v.demarrer(); // Toyota démarre à 120 km/h


//Modificateurs d’accès :
//public	Partout
//private	Seulement dans la classe
//protected	Classe + sous-classes