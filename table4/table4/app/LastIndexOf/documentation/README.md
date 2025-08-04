La méthode lastIndexOf() en TypeScript, comme en JavaScript, permet de trouver le dernier index d'un élément spécifique dans un tableau ou d'une sous-chaîne dans une chaîne de caractères.

# Elle recherche à partir de la fin du tableau ou de la chaîne, contrairement à indexOf() qui recherche au début. 

 Si l'élément ou la sous-chaîne est trouvé, la méthode renvoie son index (un nombre commençant à 0 pour le premier élément ou caractère). Si l'élément ou la sous-chaîne n'est pas trouvé, elle renvoie -1. 
Pour les tableaux:
La méthode lastIndexOf() prend deux arguments : 

    searchElement: L'élément que vous recherchez dans le tableau.
    fromIndex: (Optionnel) L'index à partir duquel commencer la recherche. Si omis, la recherche démarre à la fin du tableau.