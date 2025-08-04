// 8. Interface et classe abstraite
// Interface : 100% contrat, aucune logique.

// Classe abstraite : Peut avoir du code partiel et forcer l’héritage.


interface Forme {
  aire(): number; // Méthode pour calculer l'aire
}

abstract class FormeAbstraite implements Forme {
  abstract aire(): number; // Méthode abstraite à implémenter dans les sous-classes
}

class Cercle extends FormeAbstraite {
  rayon: number;

  constructor(rayon: number) {
    super();
    this.rayon = rayon;
  }

  aire(): number {
    return Math.PI * this.rayon * this.rayon; // Calcul de l'aire du cercle
  }
}
