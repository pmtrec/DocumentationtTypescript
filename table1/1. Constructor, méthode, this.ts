// . Constructor, méthode, this
// Constructor (constructeur) : Une fonction spéciale utilisée pour créer un objet.
// Ex. : Quand tu construis une voiture, tu choisis la couleur, le modèle, etc.

// Méthode : Une action que peut faire l’objet.
// Ex. : Une voiture peut démarrer(), freiner(), etc.

// this : Mot-clé qui signifie "cet objet-ci". Il sert à parler de l’objet en cours.

class Voiture {
  couleur: string;

  constructor(couleur: string) {
    this.couleur = couleur; // "this" = la voiture qu’on est en train de construire
  }

  demarrer() {
    console.log("La voiture " + this.couleur + " démarre !");
  }
}
