// 2. Constructeur privé
// Un constructeur privé empêche de créer un objet de l'extérieur.

// Utilisé pour faire en sorte qu’il n’y ait qu’un seul objet d’un type (ex : patron d’entreprise).

class Patron {
  private static instance: Patron;

  private constructor() {} // Impossible de faire "new Patron()"

  static getInstance() {
    if (!Patron.instance) {
      Patron.instance = new Patron();
    }
    return Patron.instance;
  }
}
