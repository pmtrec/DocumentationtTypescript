En TypeScript (et JavaScript), 
# l’opérateur in 
permet de vérifier si une clé (propriété) existe dans un objet.

Retourne true si la propriété existe (dans l'objet ou dans son prototype).

Retourne false sinon.


# Pourquoi c’est utile en TypeScript ?

En plus de vérifier des propriétés, TypeScript utilise in pour faire du type narrowing :
C’est-à-dire que TypeScript rétrécit (narrow) un type général vers un type plus précis, selon les conditions.

