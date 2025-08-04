// =========================================
// 🔍 TYPES PRIMITIFS vs TYPES RÉFÉRENCE
// Auteur : Le grand codeur Kasongo 👑
// =========================================

// -----------------------------------------
// 🎯 1. TYPES PRIMITIFS (Par valeur)
// -----------------------------------------

// 👉 Ce sont les briques de base du langage
let nom: string = "Kasongo"; // Chaîne de caractères
let age: number = 30; // Nombres (entiers ou à virgule)
let actif: boolean = true; // Vrai ou faux

let rien: null = null; // Absence intentionnelle de valeur
let inconnu: undefined = undefined; // Valeur non définie
let symbole: symbol = Symbol("id"); // Identifiant unique
let grandNombre: bigint = 12345678901234567890n; // Très grands nombres

// 🧠 MÉMO : Chaque valeur primitive est stockée et copiée PAR VALEUR (pas de lien entre elles)

// Exemple réel :
// - Tu écris ton prénom "Kasongo" sur une feuille (c'est une copie, pas la vraie personne)

let x = 10;
let y = x; // Copie
y = 20;

console.log("x =", x); // 10
console.log("y =", y); // 20

// ⚠️ ERREUR À ÉVITER :
/*
Ne pense pas que changer y changera x : ils sont complètement indépendants !
*/

// -----------------------------------------
// 🔧 2. TYPES RÉFÉRENCE (Objets, Tableaux, Fonctions)
// -----------------------------------------

// 👉 Ce sont des objets complexes. Ce qui est stocké en mémoire, c’est une RÉFÉRENCE (une adresse)

// Exemple du monde réel :
// - Tu donnes l’adresse de ta maison à ton ami. Il modifie quelque chose chez toi.
//   => Toi aussi tu verras le changement, car vous pointez tous les deux vers la même maison.

let personne = {
  nom: "Kasongo",
  age: 30
};

let copiePersonne = personne;
copiePersonne.age = 35;

console.log("personne.age =", personne.age); // 35

// 🧠 Ici, `personne` et `copiePersonne` partagent la MÊME référence en mémoire

// Autre exemple :
let panier = ["pomme", "banane"];
let panierCopie = panier;

panierCopie.push("orange");
console.log("panier original :", panier); // ["pomme", "banane", "orange"]

// ⚠️ ERREUR À ÉVITER :
/*
Croire que faire let b = a crée une copie indépendante pour les objets/tableaux. Faux !
Cela crée une référence, donc les modifications se répercutent sur l’original.
*/

// ✅ SOLUTION : COPIE PAR VALEUR (pour objets/tableaux)
let panierCloné = [...panier]; // spread operator
panierCloné.push("fraise");

console.log("panier cloné :", panierCloné);      // ["pomme", "banane", "orange", "fraise"]
console.log("panier original :", panier);        // ["pomme", "banane", "orange"]

// -----------------------------------------
// 🧠 COMPARAISON PAR RÉFÉRENCE
// -----------------------------------------

let aa = { nom: "Kasongo" };
let bb = { nom: "Kasongo" };

console.log(aa === bb); // false ❌
// Car même contenu, mais deux références différentes

let c = aa ;
console.log(aa === c); // true ✅
// Car même adresse mémoire

// -----------------------------------------
// 💼 DANS UN PROJET RÉEL
// -----------------------------------------

/*
🧱 Quand utiliser un PRIMITIF ?
- Pour des données simples et fixes : age, nom, prix, statut
- Quand tu veux éviter les effets de bord (copie indépendante)

📦 Quand utiliser un TYPE RÉFÉRENCE ?
- Pour gérer des collections : utilisateurs, produits, messages
- Pour passer des objets complexes entre fonctions (par référence)
*/

// Exemple projet : gestion utilisateurs
type Utilisateurs = {
  id: number;
  nom: string;
  roles: string[];
};

// ❌ Mauvaise pratique : réutiliser le même objet
function ajouteRole(utilisateur: Utilisateurs, role: string) {
  utilisateur.roles.push(role); // Mutabilité dangereuse
}

// ✅ Bonne pratique : créer une copie
function ajouteRoleSansEffetDeBord(utilisateur: Utilisateurs, role: string): Utilisateurs {
  return {
    ...utilisateur,
    roles: [...utilisateur.roles, role]
  };
}

// -----------------------------------------
// 🧪 TEST RAPIDE
// -----------------------------------------

let u1: Utilisateurs = { id: 1, nom: "Kasongo", roles: ["admin"] };
let u2 = ajouteRoleSansEffetDeBord(u1, "moderateur");

console.log("u1 :", u1); // ["admin"]
console.log("u2 :", u2); // ["admin", "moderateur"]

// Résultat : Pas de modification accidentelle de u1 ! ✅

// -----------------------------------------
// 📌 RÉCAP TABLEAU
// -----------------------------------------

/*
| Type              | Exemple             | Stockage        | Copie             | Mutabilité | Comparaison |
|-------------------|---------------------|------------------|-------------------|------------|--------------|
| Primitif          | string, number...   | Par valeur       | Indépendante      | Immuable   | Par valeur   |
| Référence         | Object, Array...    | Par adresse      | Partagée          | Mutable    | Par référence|
*/

// -----------------------------------------
// 🧠 CONSEILS PRO
// -----------------------------------------

/*
✅ Toujours cloner les objets/arrays quand tu ne veux pas d’effet secondaire.
✅ Utilise const pour des objets non modifiés (référence fixe, contenu modifiable).
✅ Ne compare jamais des objets avec === sauf si tu es sûr que c’est la même instance.
✅ Utilise des outils comme `lodash.cloneDeep()` si tu veux copier profondément un objet imbriqué.
*/

