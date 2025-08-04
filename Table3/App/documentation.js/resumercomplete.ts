// Titre : Documentation simplifiee des types et concepts TypeScript
// Auteur : Kasongo
// =======================================================
// SOMMAIRE :
// 1. Number
// 2. String
// 3. Boolean
// 4. Enum
// 5. Type union
// 6. Type never
// 7. Fonction generique (Extends)
// 8. Type object
// 9. Alias ou type personnalise
// 10. Type objet anonyme
// 11. Type de retour de fonction
// 12. Find
// 13. Type objet imbrique
// 14. Fn sans retour : void ou undefined
// 15. Array
// 16. Fn avec retour
// 17. Le type FUNCTION
// 18. Surcharge de methode et fonction
// =======================================================

// ===========================
// 1. NUMBER
// ===========================
let age: number = 25;
let price: number = 19.99;
let temperature: number = -5;
let infinity: number = Infinity;
let notANumber: number = NaN;

// Fonction avec paramètre number
function calculer(a: number, b: number): number {
    return a + b;
}

// ===========================
// 2. STRING
// ===========================
let nom: string = "Kasongo";
let message: string = `Bonjour ${nom}`;
let caractere: string = 'A';

// Template literals
function saluer(nom: string): string {
    return `Salut ${nom} !`;
}

// String avec union de valeurs littérales
let statut: "actif" | "inactif" | "suspendu" = "actif";

// ===========================
// 3. BOOLEAN
// ===========================
let estConnecte: boolean = true;
let estVisible: boolean = false;

function verifier(condition: boolean): boolean {
    return !condition;
}

// Souvent utilisé pour des flags
let debug: boolean = process?.env?.NODE_ENV === 'development';

// ===========================
// 4. ENUM
// ===========================
// Enum numérique (par défaut)
enum Couleur {
    Rouge,    // 0
    Vert,     // 1
    Bleu      // 2
}

// Enum avec valeurs personnalisées
enum StatusCode {
    Success = 200,
    NotFound = 404,
    ServerError = 500
}

// Enum string
enum Direction {
    Haut = "UP",
    Bas = "DOWN",
    Gauche = "LEFT",
    Droite = "RIGHT"
}

// Utilisation
let couleurFavorite: Couleur = Couleur.Bleu;
let reponse: StatusCode = StatusCode.Success;

function bouger(direction: Direction): void {
    console.log(`Se déplacer vers ${direction}`);
}

// ===========================
// 5. TYPE UNION
// ===========================
// Union simple
let id: string | number = 123;
id = "ABC123"; // Valide aussi

// Union avec littéraux
type Theme = "dark" | "light" | "auto";
let themeActuel: Theme = "dark";

// Fonction avec paramètre union
function afficher(valeur: string | number | boolean): void {
    console.log(valeur.toString());
}

// Type guard pour union
function traiterReponse(reponse: string | number): string {
    if (typeof reponse === "string") {
        return reponse.toUpperCase();
    } else {
        return reponse.toString();
    }
}

// ===========================
// 6. TYPE NEVER
// ===========================
// Fonction qui lance toujours une erreur
function lancerErreur(message: string): never {
    throw new Error(message);
}

// Fonction avec boucle infinie
function boucleInfinie(): never {
    while (true) {
        console.log("Boucle infinie");
    }
}

// Utile dans les switch exhaustifs
type Action = "save" | "load" | "delete";

function gererAction(action: Action): string {
    switch (action) {
        case "save":
            return "Sauvegarde...";
        case "load":
            return "Chargement...";
        case "delete":
            return "Suppression...";
        default:
            // Si on arrive ici, c'est qu'on a oublié un cas
            const exhaustiveCheck: never = action;
            return exhaustiveCheck;
    }
}

// ===========================
// 7. FONCTION GENERIQUE (EXTENDS)
// ===========================
// Fonction générique simple
function identite<T>(arg: T): T {
    return arg;
}

let nombre = identite<number>(42);
let texte = identite<string>("hello");

// Générique avec contrainte (extends)
interface AvecLongueur {
    length: number;
}

function obtenirLongueur<T extends AvecLongueur>(item: T): number {
    return item.length;
}

obtenirLongueur("hello");        // OK
obtenirLongueur([1, 2, 3]);      // OK
// obtenirLongueur(123);         // Erreur

// Générique avec plusieurs paramètres
function paire<T, U>(premier: T, second: U): [T, U] {
    return [premier, second];
}

let resultat = paire<string, number>("age", 25);

// Contrainte avec keyof
function obtenirPropriete<T, K extends keyof T>(obj: T, cle: K): T[K] {
    return obj[cle];
}

let personne = { nom: "Jean", age: 30 };
let nomPersonne = obtenirPropriete(personne, "nom"); // Type: string

// ===========================
// 8. TYPE OBJECT
// ===========================
// Type object générique (peu utilisé)
let obj: object = { nom: "Jean" };
let arr: object = [1, 2, 3];
let fn: object = function() {};

// Plus utile : types d'objets spécifiques
let utilisateur: { nom: string; age: number } = {
    nom: "Marie",
    age: 28
};

// Avec propriétés optionnelles
let config: { host: string; port?: number } = {
    host: "localhost"
    // port est optionnel
};

// Avec index signature
let scores: { [nom: string]: number } = {
    "Alice": 95,
    "Bob": 87
};

// ===========================
// 9. ALIAS OU TYPE PERSONNALISE
// ===========================
// Alias simple
type ID = string | number;
type Nom = string;

// Alias pour objet
type Utilisateur = {
    id: ID;
    nom: Nom;
    email: string;
    age?: number;
};

// Alias pour fonction
type Calculatrice = (a: number, b: number) => number;

// Utilisation
let user: Utilisateur = {
    id: 1,
    nom: "Jean",
    email: "jean@email.com"
};

let additionner: Calculatrice = (x, y) => x + y;

// Alias avec génériques
type Reponse<T> = {
    data: T;
    success: boolean;
    message?: string;
};

type UtilisateurReponse = Reponse<Utilisateur>;

// ===========================
// 10. TYPE OBJET ANONYME
// ===========================
// Objet anonyme dans une variable
let produit: {
    nom: string;
    prix: number;
    disponible: boolean;
} = {
    nom: "Laptop",
    prix: 999,
    disponible: true
};

// Objet anonyme en paramètre de fonction
function afficherUtilisateur(user: {
    nom: string;
    age: number;
    email?: string;
}): void {
    console.log(`${user.nom}, ${user.age} ans`);
}

// Retour d'objet anonyme
function creerPoint(): { x: number; y: number } {
    return { x: 0, y: 0 };
}

// Objet anonyme avec méthodes
let calculatriceAnnonyme: {
    addition: (a: number, b: number) => number;
    soustraction: (a: number, b: number) => number;
} = {
    addition: (a, b) => a + b,
    soustraction: (a, b) => a - b
};

// ===========================
// 11. TYPE DE RETOUR DE FONCTION
// ===========================
// Retour explicite
function multiplier(a: number, b: number): number {
    return a * b;
}

// Retour inféré (TypeScript devine que c'est number)
function diviser(a: number, b: number) {
    return a / b;
}

// Différents types de retour
function obtenirMessage(erreur: boolean): string | null {
    return erreur ? null : "Succès";
}

// Type de retour conditionnel
function traiter<T extends string | number>(
    valeur: T
): T extends string ? string : number {
    return typeof valeur === 'string' 
        ? (valeur.toUpperCase() as any)
        : (valeur * 2 as any);
}

// Utilisation du type ReturnType
type TypeRetour = ReturnType<typeof multiplier>; // number

// ===========================
// 12. FIND
// ===========================
// Array.find() retourne T | undefined
let nombres = [1, 2, 3, 4, 5];
let trouve: number | undefined = nombres.find(n => n > 3);

// Avec type guard
function estNombre(valeur: any): valeur is number {
    return typeof valeur === 'number';
}

let melange = [1, "hello", 2, "world"];
let premierNombre = melange.find(estNombre); // number | undefined

// Find avec objets
type Personne = {
    nom: string;
    age: number;
};

let personnes: Personne[] = [
    { nom: "Alice", age: 25 },
    { nom: "Bob", age: 30 }
];

let adulte = personnes.find(p => p.age >= 18);

// FindIndex
let index: number = personnes.findIndex(p => p.nom === "Alice");

// Fonction find personnalisée
function trouver<T>(
    tableau: T[], 
    predicat: (item: T) => boolean
): T | undefined {
    for (let item of tableau) {
        if (predicat(item)) {
            return item;
        }
    }
    return undefined;
}

// ===========================
// 13. TYPE OBJET IMBRIQUE
// ===========================
// Objet imbriqué simple
type Adresse = {
    rue: string;
    ville: string;
    codePostal: string;
};

type UtilisateurAvecAdresse = {
    nom: string;
    age: number;
    adresse: Adresse;
};

// Objet profondément imbriqué
type Entreprise = {
    nom: string;
    employes: {
        nom: string;
        poste: string;
        contact: {
            email: string;
            telephone?: string;
        };
    }[];
};

// Utilisation
let userAvecAdresse: UtilisateurAvecAdresse = {
    nom: "Marie",
    age: 30,
    adresse: {
        rue: "123 Main St",
        ville: "Paris",
        codePostal: "75001"
    }
};

// Accès aux propriétés imbriquées
console.log(userAvecAdresse.adresse.ville);

// Type pour navigation imbriquée
type CheminPropriete<T, K extends keyof T> = T[K] extends object
    ? K | `${K & string}.${CheminPropriete<T[K], keyof T[K]> & string}`
    : K;

// ===========================
// 14. FONCTION SANS RETOUR : VOID OU UNDEFINED
// ===========================
// Type void
function afficherMessage(message: string): void {
    console.log(message);
    // pas de return ou return sans valeur
}

// Void avec return vide
function nettoyer(): void {
    console.log("Nettoyage...");
    return; // OK
}

// Type undefined explicite
function initialiser(): undefined {
    console.log("Initialisation");
    return undefined; // Obligatoire
}

// Différence pratique
let resultVoid: void = afficherMessage("Hello");
let resultUndefined: undefined = initialiser();

// Callback avec void
function executerCallback(callback: () => void): void {
    callback();
}

// Fonction async sans retour
async function sauvegarder(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Sauvegardé");
}

// Méthode de classe void
class Logger {
    log(message: string): void {
        console.log(`[LOG] ${message}`);
    }
}

// ===========================
// 15. ARRAY
// ===========================
// Syntaxes pour déclarer des arrays
let nombresArray: number[] = [1, 2, 3];
let nomsArray: Array<string> = ["Alice", "Bob"];

// Array d'objets
type ProduitArray = {
    nom: string;
    prix: number;
};

let produitsArray: ProduitArray[] = [
    { nom: "Laptop", prix: 999 },
    { nom: "Souris", prix: 25 }
];

// Array multidimensionnel
let matrice: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
];

// Array avec union types
let melangeArray: (string | number)[] = [1, "hello", 2, "world"];

// Array readonly
let constantes: readonly number[] = [1, 2, 3];
// constantes.push(4); // Erreur

// Tuple (array avec taille et types fixes)
let coordonnees: [number, number] = [10, 20];
let utilisateurInfo: [string, number, boolean] = ["Jean", 25, true];

// Array methods avec types
let ages = [20, 25, 30, 35];
let adultesArray = ages.filter(age => age >= 18); // number[]
let agesString = ages.map(age => age.toString()); // string[]
let sommeArray = ages.reduce((acc, age) => acc + age, 0); // number

// ===========================
// 16. FONCTION AVEC RETOUR
// ===========================
// Fonction simple avec retour
function additionnerRetour(a: number, b: number): number {
    return a + b;
}

// Fonction avec retour conditionnel
function obtenirSalutation(heure: number): string {
    if (heure < 12) {
        return "Bonjour";
    } else if (heure < 18) {
        return "Bon après-midi";
    } else {
        return "Bonsoir";
    }
}

// Fonction retournant un objet
function creerUtilisateur(nom: string, age: number): { nom: string; age: number; id: string } {
    return {
        nom,
        age,
        id: Math.random().toString(36)
    };
}

// Fonction avec retour générique
function premier<T>(tableau: T[]): T | undefined {
    return tableau[0];
}

// Fonction async avec retour
async function chargerDonnees(): Promise<string[]> {
    // Simulation d'API call
    return new Promise(resolve => {
        setTimeout(() => resolve(["data1", "data2"]), 1000);
    });
}

// Fonction avec retour union
function parseValeur(input: string): number | string {
    const nombreParse = Number(input);
    return isNaN(nombreParse) ? input : nombreParse;
}

// High-order function
function creerMultiplicateur(facteur: number): (x: number) => number {
    return (x: number) => x * facteur;
}

let doubler = creerMultiplicateur(2);
console.log(doubler(5)); // 10

// ===========================
// 17. LE TYPE FUNCTION
// ===========================
// Type Function générique (peu recommandé)
let maFonction: Function = function(x: number) { return x * 2; };

// Types de fonction spécifiques (recommandé)
let calculerFunction: (a: number, b: number) => number;
calculerFunction = (x, y) => x + y;

// Avec type alias
type OperationMath = (a: number, b: number) => number;
let multiplierFunction: OperationMath = (a, b) => a * b;
let diviserFunction: OperationMath = (a, b) => a / b;

// Fonction comme propriété d'objet
type CalculatriceFunction = {
    addition: (a: number, b: number) => number;
    soustraction: (a: number, b: number) => number;
    operation: OperationMath;
};

// Fonction avec paramètres optionnels
type LoggerFunction = (message: string, niveau?: "info" | "warn" | "error") => void;

// Fonction avec rest parameters
type Sommateur = (...nombres: number[]) => number;
let sommeFunction: Sommateur = (...nums) => nums.reduce((a, b) => a + b, 0);

// Fonction générique
type Transformateur<T, U> = (input: T) => U;
let toStringFunction: Transformateur<number, string> = n => n.toString();

// Callback patterns
function executerAvecCallback(
    data: string,
    callback: (result: string) => void,
    onError?: (error: Error) => void
): void {
    try {
        const result = data.toUpperCase();
        callback(result);
    } catch (error) {
        onError?.(error as Error);
    }
}

// Interface pour fonction
interface EventHandler {
    (event: Event): void;
}

// Constructeur function
type Constructeur<T = {}> = new (...args: any[]) => T;

// ===========================
// 18. SURCHARGE DE METHODE ET FONCTION
// ===========================
// Surcharge de fonction
function combiner(a: string, b: string): string;
function combiner(a: number, b: number): number;
function combiner(a: boolean, b: boolean): boolean;
function combiner(a: any, b: any): any {
    return a + b;
}

// Utilisation
let texteCombine = combiner("Hello", " World");    // string
let nombreCombine = combiner(1, 2);                // number  
let booleanCombine = combiner(true, false);        // boolean

// Surcharge avec différents nombres de paramètres
function creerElement(tag: string): HTMLElement;
function creerElement(tag: string, contenu: string): HTMLElement;
function creerElement(tag: string, contenu: string, classe: string): HTMLElement;
function creerElement(tag: string, contenu?: string, classe?: string): HTMLElement {
    const element = document.createElement(tag);
    if (contenu) element.textContent = contenu;
    if (classe) element.className = classe;
    return element;
}

// Surcharge de méthode dans une classe
class CalculatriceSurcharge {
    // Surcharges
    add(a: number, b: number): number;
    add(a: string, b: string): string;
    add(a: number[], b: number[]): number[];
    
    // Implémentation
    add(a: any, b: any): any {
        if (typeof a === 'number' && typeof b === 'number') {
            return a + b;
        }
        if (typeof a === 'string' && typeof b === 'string') {
            return a + b;
        }
        if (Array.isArray(a) && Array.isArray(b)) {
            return [...a, ...b];
        }
        throw new Error('Types non supportés');
    }
}

// Surcharge avec génériques
function transformer<T>(input: T[]): T[];
function transformer<T>(input: T[], mapper: (item: T) => T): T[];
function transformer<T, U>(input: T[], mapper: (item: T) => U): U[];
function transformer<T, U>(
    input: T[], 
    mapper?: (item: T) => T | U
): (T | U)[] {
    if (mapper) {
        return input.map(mapper);
    }
    return [...input];
}

// Interface avec surcharge
interface API {
    get(url: string): Promise<any>;
    get<T>(url: string, parser: (data: any) => T): Promise<T>;
}

// Surcharge conditionnelle
type ApiResponse<T extends boolean> = T extends true 
    ? { success: true; data: any }
    : { success: false; error: string };

function appelerApi<T extends boolean>(
    succes: T
): ApiResponse<T> {
    if (succes) {
        return { success: true, data: "données" } as ApiResponse<T>;
    } else {
        return { success: false, error: "erreur" } as ApiResponse<T>;
    }
}

// ===========================
// EXEMPLES D'UTILISATION PRATIQUES
// ===========================

// Exemple complet combinant plusieurs concepts
class GestionnaireUtilisateurs {
    private utilisateurs: Utilisateur[] = [];

    // Méthode avec surcharge
    ajouter(utilisateur: Utilisateur): void;
    ajouter(nom: string, email: string, age?: number): void;
    ajouter(utilisateurOuNom: Utilisateur | string, email?: string, age?: number): void {
        if (typeof utilisateurOuNom === 'string') {
            this.utilisateurs.push({
                id: this.genererID(),
                nom: utilisateurOuNom,
                email: email!,
                age
            });
        } else {
            this.utilisateurs.push(utilisateurOuNom);
        }
    }

    // Méthode générique avec contrainte
    rechercher<K extends keyof Utilisateur>(
        propriete: K, 
        valeur: Utilisateur[K]
    ): Utilisateur[] {
        return this.utilisateurs.filter(user => user[propriete] === valeur);
    }

    // Méthode avec type union et type guard
    obtenirPar(critere: string | number): Utilisateur | undefined {
        if (typeof critere === 'string') {
            return this.utilisateurs.find(u => u.nom === critere || u.email === critere);
        } else {
            return this.utilisateurs.find(u => u.id === critere);
        }
    }

    // Méthode retournant une fonction (high-order)
    creerFiltre(age: number): (user: Utilisateur) => boolean {
        return (user: Utilisateur) => (user.age ?? 0) >= age;
    }

    private genererID(): ID {
        return Math.random().toString(36).substr(2, 9);
    }
}

// Test des fonctionnalités
const gestionnaire = new GestionnaireUtilisateurs();

// Utilisation des surcharges
gestionnaire.ajouter("Alice", "alice@email.com", 25);
gestionnaire.ajouter({
    id: "user123",
    nom: "Bob",
    email: "bob@email.com",
    age: 30
});

// Utilisation des génériques
const utilisateursParNom = gestionnaire.rechercher("nom", "Alice");
const utilisateursParAge = gestionnaire.rechercher("age", 25);

// Utilisation des type guards
const utilisateurTrouve = gestionnaire.obtenirPar("Alice");
const utilisateurParID = gestionnaire.obtenirPar(123);

// Utilisation des high-order functions
const filtreAdultes = gestionnaire.creerFiltre(18);

console.log("Documentation TypeScript complète avec exemples pratiques !");