// Qu’est-ce que l’héritage en TypeScript ?
// L’héritage permet à une classe enfant d’hériter des propriétés et méthodes d’une classe parente, comme en Programmation Orientée Objet (POO) classique.

// Exemple

class Animal {
  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }
   parler() {
    console.log(`${this.nom} fait un bruit.`);
  }
}
  

class Chat extends Animal {
  constructor(nom: string) {
    super(nom); // Appelle le constructeur de Animal
  }

  parler() {
    super.parler(); // Appelle parler() de Animal
    console.log(`${this.nom} miaule.`);
  }
}

const felix = new Chat("Félix");
felix.parler();
// Félix fait un bruit.
// Félix miaule.
