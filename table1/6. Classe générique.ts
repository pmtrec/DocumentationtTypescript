// 6. Classe générique
// Une boîte magique qui fonctionne pour plusieurs types.

class Boite<T> {
  contenu: T;

  constructor(contenu: T) {
    this.contenu = contenu;
  }
}

let boiteDeBonbons = new Boite<string>("Caramel");
let boiteDeNombres = new Boite<number>(5);
