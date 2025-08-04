// =======================================================
// ✅ TypeScript – Typage d'objet imbriqué
// =======================================================

// ⚠️ 1️⃣ Oublier de typer les niveaux internes

// 🔹 Erreur :
const user = {
  id: 1,
  name: "Kasongo",
  address: {
    street: "Rue 123",
    city: "Kinshasa"
  }
};

// ❌ Mauvais typage :
type BadUser = {
  id: number;
  name: string;
  address: object; // ❌ Trop vague
};

function showUser(u: BadUser) {
  // console.log(u.address.city); ❌ Erreur : 'city' n'existe pas sur type 'object'
}

// ✅ Corrigé avec typage imbriqué :
type Address = {
  street: string;
  city: string;
};

type User = {
  id: number;
  name: string;
  address: Address;
};

function showUserCorrect(u: User) {
  console.log(`${u.name} vit à ${u.address.city}`);
}

// =======================================================

// ⚠️ 2️⃣ Tout mettre dans un seul type sans réutilisabilité

// 🔹 Erreur :
type Product = {
  id: number;
  name: string;
  category: {
    id: number;
    label: string;
  };
};

// ✅ Corrigé :
type Category = {
  id: number;
  label: string;
};

type ProductBetter = {
  id: number;
  name: string;
  category: Category;
};

// Avantage : tu peux réutiliser `Category` ailleurs 👍

// =======================================================

// ⚠️ 3️⃣ Ne pas rendre une partie optionnelle

// 🔹 Erreur :
type Client = {
  name: string;
  contact: {
    email: string;
    phone: string;
  };
};

const c: Client = {
  name: "Kasongo",
  // ❌ contact est obligatoire ici
  contact: {
    email: "k@site.com",
    phone: "000"
  }
};

// ✅ Corrigé :
type Contact = {
  email: string;
  phone: string;
};

type ClientOptional = {
  name: string;
  contact?: Contact;
};

const c2: ClientOptional = {
  name: "Kasongo"
}; // ✅ OK

// =======================================================

// ⚠️ 4️⃣ Propriétés profondément imbriquées non typées

// 🔹 Mauvais :
type Order = {
  id: number;
  client: any; // ❌ pas de vérification
};

// ✅ Corrigé :
type OrderCorrect = {
  id: number;
  client: {
    id: number;
    name: string;
    address: {
      street: string;
      city: string;
    };
  };
};

const myOrder: OrderCorrect = {
  id: 99,
  client: {
    id: 1,
    name: "Kasongo",
    address: {
      street: "Rue Textile",
      city: "Lubumbashi"
    }
  }
};

console.log(myOrder.client.address.city); // ✅ "Lubumbashi"
