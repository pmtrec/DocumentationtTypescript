const user = {
  name: "Alice",
  age: 30,
};

type Utilisateur = typeof user;

// console.log(`Le type de l'utilisateur est : ${typeof user}`);

console.log({
    name: typeof user.name,
    age: typeof user.age,
  
});
