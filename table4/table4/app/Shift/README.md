
La méthode shift() en TypeScript, comme en JavaScript, est une fonction qui permet de supprimer le premier élément d'un tableau et de le renvoyer. Cette opération modifie le tableau d'origine en réduisant sa longueur de 1 et en décalant les éléments suivants vers le début du tableau. 

# Voici une explication plus détaillée : 

     ##  Fonctionnement :

    La méthode shift() supprime l'élément situé à l'index 0 du tableau. Elle renvoie cet élément supprimé. Tous les autres éléments du tableau sont ensuite décalés vers la gauche d'une position, de sorte que l'ancien deuxième élément devient le premier, l'ancien troisième devient le deuxième, et ainsi de suite.

    ## Modification du tableau :
    
    La méthode shift() modifie le tableau d'origine en supprimant l'élément. Le tableau devient plus court d'un élément après l'appel de cette méthode.

    ## Valeur de retour :
    
    La méthode shift() retourne l'élément qui a été supprimé du tableau. Si le tableau est vide, elle retourne undefined.
    Syntaxe :
    La syntaxe de la méthode est simple : array.shift(), où array est le tableau à partir duquel on souhaite supprimer le premier élément. 