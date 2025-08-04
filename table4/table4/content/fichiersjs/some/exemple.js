"use strict";
const utilisateurs = [
    { nom: "Alice", estConnecte: false },
    { nom: "Bob", estConnecte: false },
    { nom: "Charlie", estConnecte: true },
];
const auMoinsUnConnecte = utilisateurs.some((u) => u.estConnecte);
console.log(auMoinsUnConnecte); // 👉 true
