import { Voiture } from "./Voitures";    
class Voitures {

  couleur = "bleue";

  demarrer() {
    console.log("👉 this dans demarrer =", this);

    // ❌ Mauvais this
    setTimeout(function () {
      console.log("❌ this dans function() =", this);
    }, 500);

    // ✅ Fonction fléchée
    setTimeout(() => {
      console.log("✅ this dans arrow function =", this);
    }, 1000);

    // ✅ Self = this
    const self = this;
    setTimeout(function () {
      console.log("✅ this via self =", self);
    }, 1500);

    // ✅ .bind(this)
    setTimeout(function () {
      console.log("✅ this via bind =", this);
    }.bind(this), 2000);
  }
}

const v = new Voiture();
v.demarrer();
