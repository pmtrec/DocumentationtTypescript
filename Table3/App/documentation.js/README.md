// =======================================================
// RÉSUMÉ TYPESCRIPT - DOCUMENTATION KASONGO
// =======================================================

// 📊 TYPES PRIMITIFS
let age: number = 25;
let nom: string = "Kasongo";
let actif: boolean = true;

// 🎯 TYPES AVANCÉS
// Enum
enum Couleur { Rouge, Vert, Bleu }

// Union
let id: string | number = 123;

// Never
function erreur(): never { 
    throw new Error("Erreur fatale"); 
}

// ⚡ GÉNÉRIQUES
function identite<T>(arg: T): T { 
    return arg; 
}

interface AvecLongueur {
    length: number;
}

function obtenirLongueur<T extends AvecLongueur>(item: T): number {
    return item.length;
}

// 📦 OBJETS & TYPES
// Alias
type User = { 
    id: number; 
    nom: string; 
    age?: number; 
};

// Anonyme  
let produit: { nom: string; prix: number } = {
    nom: "Laptop",
    prix: 999
};

// Imbriqué
type Adresse = { 
    rue: string; 
    ville: string; 
};

type UserAvecAdresse = { 
    nom: string; 
    adresse: Adresse; 
};

// 🔧 FONCTIONS
// Avec retour
function calculer(a: number, b: number): number { 
    return a + b; 
}

// Sans retour  
function log(msg: string): void { 
    console.log(msg); 
}

// Type fonction
type Operation = (a: number, b: number) => number;
let addition: Operation = (x, y) => x + y;

// 📋 COLLECTIONS
let nombres: number[] = [1, 2, 3];
let tuple: [string, number] = ["age", 25];
let trouve = nombres.find(n => n > 2); // number | undefined

// 🔄 SURCHARGE
function combiner(a: string, b: string): string;
function combiner(a: number, b: number): number;
function combiner(a: any, b: any): any { 
    return a + b; 
}

// 💡 EXEMPLE PRATIQUE
class GestionnaireUtilisateurs {
    private users: User[] = [];

    // Surcharge
    ajouter(user: User): void;
    ajouter(nom: string, email: string, age?: number): void;
    ajouter(userOuNom: User | string, email?: string, age?: number): void {
        if (typeof userOuNom === 'string') {
            this.users.push({
                id: Date.now(),
                nom: userOuNom,
                age
            });
        } else {
            this.users.push(userOuNom);
        }
    }

    // Générique avec contrainte
    rechercher<K extends keyof User>(prop: K, val: User[K]): User[] {
        return this.users.filter(user => user[prop] === val);
    }

    // Type guard
    obtenirPar(critere: string | number): User | undefined {
        if (typeof critere === 'string') {
            return this.users.find(u => u.nom === critere);
        } else {
            return this.users.find(u => u.id === critere);
        }
    }
}

// 🚀 UTILISATION
const gestionnaire = new GestionnaireUtilisateurs();

// Test surcharge
gestionnaire.ajouter("Alice", "alice@email.com", 25);
gestionnaire.ajouter({ id: 1, nom: "Bob", age: 30 });

// Test générique
const usersByName = gestionnaire.rechercher("nom", "Alice");
const usersByAge = gestionnaire.rechercher("age", 25);

// Test type guard
const userFound = gestionnaire.obtenirPar("Alice");
const userById = gestionnaire.obtenirPar(1);

console.log("✅ TypeScript : JavaScript + Types = Code plus sûr et maintenable !");

// =======================================================
// OBJECTIF : Sécuriser JavaScript avec un système de types 
// robuste pour éviter les erreurs et améliorer la maintenabilité !
// =======================================================