"use strict";
const fruitsList = ["pomme", "banane", "cerise"];
const fruitsChaines = fruitsList.join();
const fruitsChaines2 = fruitsList.join(" - ");
console.log(fruitsChaines); // Affiche "pomme,banane,cerise"
console.log(fruitsChaines2); // Affiche "pomme - banane - cerise"
