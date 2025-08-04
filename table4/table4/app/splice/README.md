
En TypeScript, comme en JavaScript, 
# splice() est une méthode de tableau qui modifie le tableau original en supprimant, en remplaçant ou en ajoutant des éléments.
 Elle prend en argument 
 ## un index de départ, 
 ## un nombre d'éléments à supprimer, 
 ## et éventuellement les nouveaux éléments à insérer.

  Elle renvoie un tableau contenant les éléments supprimés. 


# Fonctionnement détaillé:

   ## Suppression:
    Si vous indiquez un nombre d'éléments à supprimer, splice() les retire du tableau et les renvoie dans un nouveau tableau. 

   ## Remplacement:
    Si vous fournissez des éléments à insérer après le nombre d'éléments à supprimer, splice() remplace les éléments supprimés par ces nouveaux éléments. 

   ## Ajout:
Si vous indiquez 0 comme nombre d'éléments à supprimer, splice() ajoute simplement les nouveaux éléments au tableau à la position spécifiée.

## Syntaxe:
```typescript
array.splice(debut, nombreASupprimer, element1, element2, ...);