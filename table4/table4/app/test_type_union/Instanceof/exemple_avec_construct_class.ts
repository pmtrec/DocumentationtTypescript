class Voiture {
  constructor(public marque: string) {}
}

const v = new Voiture("Toyota");

console.log(v instanceof Voiture); 