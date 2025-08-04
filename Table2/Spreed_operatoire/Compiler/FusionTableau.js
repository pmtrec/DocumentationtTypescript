"use strict";
// 1. Trois groupes d'utilisateurs
const admins = ["Kasongo", "Nina"];
const devs = ["Alpha", "Beta"];
const guests = ["Visitor1", "Visitor2"];
// 2. Fusion complète avec valeurs insérées
const allUsers = [
    ...admins, // ajoute "Kasongo", "Nina"
    "SuperAdmin", // insère manuellement un rôle spécial
    ...devs, // ajoute "Alpha", "Beta"
    ...guests, // ajoute "Visitor1", "Visitor2"
    "Guest+" // ajoute un invité supplémentaire
];
// 3. Affichage du résultat
console.log(allUsers);
// Résultat : ["Kasongo", "Nina", "SuperAdmin", "Alpha", "Beta", "Visitor1", "Visitor2", "Guest+"]
