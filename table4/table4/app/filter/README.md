
En TypeScript (comme en JavaScript), filter est une méthode utilisée sur les tableaux pour filtrer les éléments selon une condition. Elle retourne un nouveau tableau contenant uniquement les éléments pour lesquels la fonction de test retourne true.
# Syntaxe de base

 # tableau.filter((element, index, array) => condition);

    element : l’élément actuel du tableau.

    index (optionnel) : l’index de l’élément.

    array (optionnel) : le tableau complet.

    condition : une expression qui retourne true pour garder l’élément, ou false pour l’exclure.