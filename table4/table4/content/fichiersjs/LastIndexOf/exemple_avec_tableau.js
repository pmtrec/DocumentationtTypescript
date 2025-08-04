"use strict";
const fruits = ["apple", "banana", "orange", "banana", "grape"];
const lastBananaIndex = fruits.lastIndexOf("banana");
const lastAppleIndex = fruits.lastIndexOf("apple", 2);
const lastPineappleIndex = fruits.lastIndexOf("pineapple");
console.log(`Dernier index de "banana": ${lastBananaIndex}`);
console.log(`Dernier index de "apple" jusqu'à l'index 2: ${lastAppleIndex}`);
console.log(`Dernier index de "pineapple": ${lastPineappleIndex}`);
