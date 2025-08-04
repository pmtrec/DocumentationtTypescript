"use strict";
// ========================================================
// 📘 INDEX SIGNATURE (Propriété d'index) - TypeScript
// Auteur : Le grand codeur Kasongo 👑
// ========================================================
const notes = {
    Kasongo: 18,
    Mabiala: 16,
    Theo: 12,
    // Erreur si tu fais : "Toto": "excellent", car ce n'est pas un number
};
const texte = {
    fr: "Bonjour",
    en: "Hello",
    es: "Hola",
    ar: "Salam",
};
const valeurs = {
    0: "zéro",
    1: "un",
    2: "deux",
};
const stock = {
    total: 100,
    "A001": 12,
    "B005": 25,
    // "description": "chaussettes", ❌ Erreur si décommenté
};
// --------------------------------------------------------
// 6. Fonction qui utilise une index signature
// --------------------------------------------------------
function afficherNotes(notes) {
    for (const nom in notes) {
        console.log(`${nom} a eu ${notes[nom]}/20`);
    }
}
afficherNotes(notes);
const dictionnaire = {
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
console.log(dictionnaire["maison"].fr); // Maison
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
