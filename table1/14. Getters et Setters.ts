// 14. Getters et Setters
// Pour contrôler l’accès à des attributs.

class Produit {
  private _prix: number = 0;

  get prix() {
    return this._prix;
  }

  set prix(valeur: number) {
    if (valeur >= 0) this._prix = valeur;
  }
}
