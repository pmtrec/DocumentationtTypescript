// 10. Attribut en lecture seule dans une interface
// On ne peut pas changer la valeur après l’avoir définie.

interface User {
  readonly id: number;
  nom: string;
}
