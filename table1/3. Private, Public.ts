// 3. Private, Public
// Private : On ne peut l’utiliser qu’à l’intérieur de la classe.

// Public : Accessible partout.

class Personne {
  private nom: string;
  public age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }
}
