// ========================================================
// 📘 INDEX SIGNATURE (Propriété d'index) - TypeScript
// Auteur : Le grand codeur Kasongo 👑
// ========================================================

// --------------------------------------------------------
// 1. Exemple simple : Notes des élèves
// --------------------------------------------------------

type NotesParEleve = {
  [nom: string]: number;
};

const notes: NotesParEleve = {
  Kasongo: 18,
  Mabiala: 16,
  Theo: 12,
  // Erreur si tu fais : "Toto": "excellent", car ce n'est pas un number
};

// --------------------------------------------------------
// 2. Exemple : Traductions par langue
// --------------------------------------------------------

type Traductions = {
  [langue: string]: string;
};

const texte: Traductions = {
  fr: "Bonjour",
  en: "Hello",
  es: "Hola",
  ar: "Salam",
};

// --------------------------------------------------------
// 3. Clé numérique : tableau indexé (similaire à un tableau)
// --------------------------------------------------------

type TableauDeValeurs = {
  [index: number]: string;
};

const valeurs: TableauDeValeurs = {
  0: "zéro",
  1: "un",
  2: "deux",
};

// --------------------------------------------------------
// 4. Mauvaise pratique : conflit de type
// --------------------------------------------------------

/*
type Mauvais = {
  [clé: string]: number;
  nom: string; // ❌ Erreur : string ≠ number
};
*/

// --------------------------------------------------------
// 5. Correction : séparer la propriété fixe et respecter les types
// --------------------------------------------------------

type ArticleStock = {
  total: number;
  [code: string]: number; // toutes les autres clés doivent aussi être des nombres
};

const stock: ArticleStock = {
  total: 100,
  "A001": 12,
  "B005": 25,
  // "description": "chaussettes", ❌ Erreur si décommenté
};

// --------------------------------------------------------
// 6. Fonction qui utilise une index signature
// --------------------------------------------------------

function afficherNotes(notes: NotesParEleve): void {
  for (const nom in notes) {
    console.log(`${nom} a eu ${notes[nom]}/20`);
  }
}

afficherNotes(notes);

// --------------------------------------------------------
// 7. Exemple concret : dictionnaire multilingue
// --------------------------------------------------------

type Dictionnaire = {
  [mot: string]: {
    fr: string;
    en: string;
    es?: string;
  };
};

const dictionnaire: Dictionnaire = {
  bonjour: {
    fr: "Bonjour",
    en: "Hello",
    es: "Hola",
  },
  maison: {
    fr: "Maison",
    en: "House",
  },
};

// Utilisation
console.log(dictionnaire["bonjour"].en); // Hello
console.log(dictionnaire["maison"].fr);  // Maison

// --------------------------------------------------------
// ✅ Résumé en commentaire
// --------------------------------------------------------

/*

📌 À retenir :

1. [clé: string]   → permet d’avoir des objets dynamiques avec des clés textes
2. [clé: number]   → pour des index numériques comme un tableau
3. ⚠️ Toutes les propriétés doivent suivre le type défini dans l’index signature
4. Copier les types quand on veut éviter les erreurs de type
5. Utiliser les index signature dans les cas dynamiques : dictionnaires, configurations, stocks

*/

