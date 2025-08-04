En TypeScript, la méthode join() d'un tableau permet de convertir tous ses éléments en une seule chaîne de caractères, en les séparant par un séparateur spécifié. Si aucun séparateur n'est fourni, une virgule est utilisée par défaut. 
Voici une explication plus détaillée :
Fonctionnement de join()
La méthode join() est une méthode d'instance de l'objet Array en JavaScript, et donc également disponible en TypeScript. Elle prend un argument facultatif, le séparateur, qui est une chaîne de caractères utilisée pour joindre les éléments du tableau


## Syntaxe:


array.join(separateur?: string): string

array: Le tableau dont on souhaite joindre les éléments. 
separateur (facultatif): La chaîne de caractères utilisée pour séparer les éléments dans la chaîne résultante. Si omis, la méthode utilise une virgule. 



## Utilisations courantes:

    Affichage de données:
    Joindre les éléments d'un tableau pour afficher une liste dans une chaîne de caractères.
    Construction de chaînes de requête:
    Créer des chaînes de requête pour des requêtes HTTP en joignant des paires clé-valeur.
    Formatage de données:
    Transformer un tableau en une chaîne de caractères avec un format spécifique. 

En résumé, join() est un outil pratique pour convertir un tableau en une chaîne de caractères formatée, en utilisant un séparateur personnalisé ou le séparateur par défaut (virgule). 
