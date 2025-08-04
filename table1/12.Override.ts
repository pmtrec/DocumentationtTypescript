// 12. Override
// Remplacer une méthode héritée par une nouvelle version.

class Animal {
  crier() {
    console.log("Cri animal");
  }
}

class Chiens extends Animal 
{
  override crier() {
    console.log("Wouf !");
  }
}
