function existeDansTableau(tab: string[], mot: string): boolean {
  return tab.indexOf(mot) !== -1;
}

const animaux = ["chat", "chien", "cheval"];

console.log(existeDansTableau(animaux, "chien")); 
console.log(existeDansTableau(animaux, "lion"));  
    