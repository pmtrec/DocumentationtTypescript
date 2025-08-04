# Spread Operator
# Operateur de propagation
C’est une syntaxe JavaScript (et donc aussi TypeScript) pour copier ou fusionner des objets ou tableaux.
## Exemple d'utilisation
✅ 1. Déploiement de tableaux
🔸 Réel : Tu veux copier une liste d’éléments dans une nouvelle.
const tab1= [1, 2, 3];
const tab2 = [...tab1];
console.log(tab2);
🛑 Ne pas utiliser [...] (spread) si tu dois transformer chaque élément → utilise plutôt .map() ou .reduce().

🔥 Réponse rapide :
L’opérateur spread [...] sert à copier ou concaténer,
👉 pas à transformer les valeurs.
Il ne sait pas "lire et modifier" chaque élément, juste les copier tels quels.



