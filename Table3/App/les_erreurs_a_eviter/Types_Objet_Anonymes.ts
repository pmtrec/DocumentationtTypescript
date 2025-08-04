// =======================================================
// ✅ TypeScript – Type objet anonyme
// =======================================================

// ⚠️ 1️⃣ Ne pas typer un objet → perte d’autocomplétion, erreurs silencieuses

// 🔹 Erreur :
function greet(user: { name: string; age: number }) {
  console.log(`Bonjour ${user.name}, ${user.age} ans`);
}

greet({ name: "Kasongo", age: 30 }); // ✅ OK
greet({ name: "Kasongo" }); // ❌ Erreur : age manquant

// ✅ C'est un objet **anonyme typé** directement dans le paramètre

// =======================================================

// ⚠️ 2️⃣ Répéter le même type anonyme plusieurs fois

// 🔹 Erreur :
function login(user: { email: string; password: string }) {}
function register(user: { email: string; password: string }) {}

// ✅ Exemple corrigé :
type Credentials = {
  email: string;
  password: string;
};

function loginTyped(user: Credentials) {}
function registerTyped(user: Credentials) {}

// 🔎 👉 Les **objets anonymes** sont parfaits pour les cas simples et ponctuels,
// mais si tu le répètes ➜ crée un `type` alias.

// =======================================================

// ⚠️ 3️⃣ Type d’objet anonyme trop vague : `{}` ou `object`

// 🔹 Erreur :
function print(o: {}): void {
  // console.log(o.name); // ❌ Erreur : `name` n'existe pas sur type {}
}

// ✅ Corrigé :
function printCorrect(o: { name: string }) {
  console.log(o.name);
}

// =======================================================

// ⚠️ 4️⃣ Objet anonyme mal inféré

// 🔹 Erreur :
const article = {
  id: 1,
  label: "Tissu",
  price: 40
};

// TypeScript infère bien, mais on peut forcer :
function logArticle(a: { id: number; label: string; price: number }) {
  console.log(a.label);
}

// ✅ Encore mieux avec destructuration :
function logArticleDestructured({ label }: { label: string }) {
  console.log(label);
}

// =======================================================

// ⚠️ 5️⃣ Oublier les types pour des objets anonymes imbriqués

// 🔹 Erreur :
function handleConfig(cfg: {
  server: string;
  options: { retry: number; timeout: number };
}) {
  console.log(cfg.options.retry);
}

// ✅ Exemple propre avec `type` intermédiaire :
type Options = {
  retry: number;
  timeout: number;
};

function handleConfigTyped(cfg: {
  server: string;
  options: Options;
}) {
  console.log(cfg.options.retry);
}

// =======================================================

// ⚠️ 6️⃣ Objet anonyme dans un tableau mal typé

// 🔹 Erreur :
const users = [
  { id: 1, name: "Kasongo" },
  { id: 2, name: "Coder" }
];

// ✅ Typage automatique ici, mais on peut aussi préciser :
const typedUsers: { id: number; name: string }[] = users;

function printUsers(arr: { id: number; name: string }[]) {
  arr.forEach(user => console.log(user.name));
}
