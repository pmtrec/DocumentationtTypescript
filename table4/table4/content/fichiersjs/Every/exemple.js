"use strict";
const nbres = [1, 2, 3, 4, 5];
// Vérifie si tous les nombres sont pairs
const allEven = nbres.every(nombre => nombre % 2 === 0);
console.log(allEven);
const allPositive = nbres.every(nombre => nombre > 0);
console.log(allPositive);
