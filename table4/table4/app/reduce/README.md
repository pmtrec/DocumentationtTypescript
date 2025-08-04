En TypeScript, la méthode reduce() d'un tableau est une fonction de haute ordre qui permet de réduire un tableau à une seule valeur en appliquant une fonction de rappel à chaque élément, accumulant le résultat à chaque étape. C'est un outil puissant pour effectuer des opérations complexes sur des tableaux, comme le calcul de sommes, de moyennes, ou la transformation de données


# Fonctionnement de reduce()

La méthode reduce() prend deux arguments principaux :

   ## 1. Une fonction de rappel (callback function):
    Cette fonction est appelée pour chaque élément du tableau. Elle prend quatre arguments :
        accumulator: La valeur accumulée des appels précédents de la fonction de rappel. Initialement, elle peut être une valeur fournie ou le premier élément du tableau. 

currentValue: La valeur de l'élément actuel du tableau en cours de traitement. 
currentIndex: L'index de l'élément actuel. 
array: Le tableau sur lequel la méthode reduce() est appelée. 

  ## 2. Une valeur initiale (optional):
C'est la valeur initiale de l'accumulateur. Si elle n'est pas fournie, le premier élément du tableau est utilisé comme valeur initiale, et la fonction de rappel commence à partir du deuxième élément



# Avantages de reduce()

    ## Code concis:
    reduce() permet de réduire un tableau à une seule valeur de manière concise et lisible, évitant les boucles for complexes. 

   ## Polyvalence:
Il peut être utilisé pour une grande variété d'opérations sur les tableaux, pas seulement des sommes. 
Manipulation de données:
Utile pour transformer des tableaux en d'autres structures de données ou pour extraire des informations spécifiques. 

En résumé, reduce() est un outil puissant en TypeScript pour effectuer des opérations sur les tableaux et transformer des données, en particulier lorsqu'il s'agit de manipuler des tableaux complexes ou de calculer des résultats à partir de plusieurs éléments. 


