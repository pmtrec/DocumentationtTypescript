// 9. Decorator factory
// Une fonction spéciale pour ajouter des fonctionnalités à une classe ou méthode.
function Logger(message: string) {
  return function (constructor: Function) {
    console.log("Création de " + message);
  };
}

@Logger("Voiture")
class Voitures {}
