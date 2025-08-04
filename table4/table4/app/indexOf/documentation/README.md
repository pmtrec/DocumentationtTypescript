# C'est quoi indexOf?
La méthode indexOf() en TypeScript, comme en JavaScript, sert à rechercher la première occurrence d'une sous-chaîne (ou d'un élément dans un tableau) dans une chaîne (ou un tableau) existante et retourne son index. Si la sous-chaîne (ou l'élément) n'est pas trouvée, la méthode renvoie -1


# Pour les chaînes de caractères:
La méthode indexOf() appliquée à une chaîne recherche une sous-chaîne spécifique et retourne l'index de la première occurrence

# Pour les tableaux:
La méthode indexOf() appliquée à un tableau recherche un élément spécifique et retourne l'index de la première occurrence. 


# Points clés:

   # Recherche la première occurrence:
    indexOf() retourne toujours l'index de la première occurrence, même si la valeur cherchée apparaît plusieurs fois. 

   # Sensible à la casse:
Pour les chaînes, indexOf() est sensible à la casse. Les majuscules et minuscules sont considérées différentes. 
    ##  Retourne -1 si non trouvé:
Si la valeur recherchée n'est pas trouvée dans la chaîne ou le tableau, la méthode retourne -1. 

# Position de départ (optionnel):
Pour les chaînes, il est possible de spécifier un index de départ pour la recherche. La recherche commencera alors à partir de cet index. 
