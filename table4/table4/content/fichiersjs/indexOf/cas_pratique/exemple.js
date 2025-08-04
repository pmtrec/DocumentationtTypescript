"use strict";
function existeDansTableau(tab, mot) {
    return tab.indexOf(mot) !== -1;
}
const animaux = ["chat", "chien", "cheval"];
console.log(existeDansTableau(animaux, "chien"));
console.log(existeDansTableau(animaux, "lion"));
