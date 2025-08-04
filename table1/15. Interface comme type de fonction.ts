// 15. Interface comme type de fonction
// Définir ce que doit recevoir et retourner une fonction.

interface Addition {
  (a: number, b: number): number;
}

let addition: Addition = (x, y) => x + y;
