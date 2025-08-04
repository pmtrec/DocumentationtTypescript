// 4. Interface et classe concrète
// Interface : Un contrat. Dit ce qu’un objet doit avoir, mais pas comment.

// Classe concrète : L’objet réel qui suit ce contrat.

interface Animal {
  nom: string;
  crier(): void;
}

class Chien implements Animal {
  nom: string = "Rex";

  crier() {
    console.log("Wouf !");
  }
}
