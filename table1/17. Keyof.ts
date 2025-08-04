// 17. Keyof
// Obtenir les noms des attributs d’un type.

type    Ndamare = {
  marque: string;
  annee: number;
};

type CleNdamare = keyof Ndamare; // "marque" | "annee"
