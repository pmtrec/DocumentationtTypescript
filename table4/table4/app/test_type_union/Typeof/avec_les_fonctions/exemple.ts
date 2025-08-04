function saluer(nom: string) {
  return `Bonjour, ${nom} !`;
}

type FonctionSaluer = typeof saluer;

console.log(`Le type de la fonction saluer est : ${typeof saluer}`);

