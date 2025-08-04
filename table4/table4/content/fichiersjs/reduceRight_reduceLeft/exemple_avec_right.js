"use strict";
const lettres = ["1", "2", "3"];
const gauche = lettres.reduce((acc, val) => acc + val); // "123"
const droite = lettres.reduceRight((acc, val) => acc + val); // "321"
console.log("Gauche :", gauche); // 123
console.log("Droite :", droite); // 321
