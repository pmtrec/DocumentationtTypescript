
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

// Number
let ages: number = 30;

// String
let noms: string = "Kasongo";

// Boolean
let isOnline: boolean = true;

// Enum
enum Role {
Admins,
Users,
Guests
}
let role: Role = Role.Admins;

// Type union
let id: number | string;
id = 10;
id = "ABC123";

// Type never
function throwError(): never {
throw new Error("Erreur fatale");
}

// Fonction generique (Function Generique / Extends)
function identity<T>(value: T): T {
return value;
}
identity<number>(5);
identity<string>("Hello");

// Type object
let userObj: object = { name: "Kasongo" };

// Alias ou type personnalise
type UserId = number | string;
let userId: UserId = 123;

// Type objet anonyme
let user = {
name: "Kasongo",
age: 25
};

// Type de retour de fonction
function add(a: number, b: number): number {
return a + b;
}

// Find
const numbers =[1, 2, 3, 4, 5];
const found = numbers.find(n => n > 2); // number | undefined

// Type objet imbrique
type Address = {
street: string;
city: string;
};

type User = {
name: string;
address: Address;
};

const exampleUser: User = {
name: "Kasongo",
address: {
street: "123 Rue Principale",
city: "Dakar"
}
};

// Fn sans retour : void ou undefined
function logMessage(): void {
console.log("Hello world");
}

// Array
let numArray: number[] = [1, 2, 3, 4];
let nameArray: string[] = ["Alice", "Bob"];

// Fn avec retour
function greet(name: string): string {
return `Hello, ${name}`;
}

// Le type FUNCTION
type Greeting = (name: string) => string;

const sayHello: Greeting = (name) => `Hello, ${name}`;

// Surcharge de methode et fonction
function combine(a: string, b: string): string;
function combine(a: number, b: number): number;
function combine(a: any, b: any): any {
return a + b;
}

combine(1, 2); // 3
combine("Hello ", "World"); // "Hello World"

// =======================================================
// EXERCICES PRATIQUES
// =======================================================

// 1️⃣ Creer une fonction generique qui prend un tableau de n'importe quel type et retourne le premier element
type FirstElement<T> = (array: T[]) => T;

const firstElement: FirstElement<any> = (array) => array[0];
console.log(firstElement([10, 20, 30]));
console.log(firstElement(["Kasongo", "Coder"]));

// 2️⃣ Creer un type alias pour un produit avec id, nom et prix
type Product = {
id: number;
name: string;
price: number;
};

const produit1: Product = {
id: 1,
name: "T-shirt",
price: 20
};

// 3️⃣ Ecrire une fonction qui retourne "En ligne" si boolean true, sinon "Hors ligne"
function userStatus(isOnline: boolean): string {
return isOnline ? "En ligne" : "Hors ligne";
}
console.log(userStatus(true));
console.log(userStatus(false));

// 4️⃣ Creer une enum pour les etats de commande: EN\_COURS, EXPEDIEE, LIVREE
enum OrderStatus {
EN_COURS = "En cours",
EXPEDIEE = "Expédiée",
LIVREE = "Livée"
}

const currentOrderStatus: OrderStatus = OrderStatus.EXPEDIEE;
console.log(currentOrderStatus);

// 5️⃣ Faire une surcharge de fonction pour concatener soit des strings soit des nombres
function concat(a: string, b: string): string;
function concat(a: number, b: number): number;
function concat(a: any, b: any): any {
return a + b;
}

console.log(concat("Hello ", "Kasongo"));
console.log(concat(5, 10));

// =======================================================
// Fin du fichier
// =======================================================
