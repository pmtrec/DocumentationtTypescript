"use strict";
class Voiture {
    constructor(marque) {
        this.marque = marque;
    }
}
const v = new Voiture("Toyota");
console.log(v instanceof Voiture);
