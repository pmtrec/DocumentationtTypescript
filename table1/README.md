# Guide Complet sur TypeScript

## 1. Introduction à TypeScript

TypeScript, développé par Microsoft, est un sur-ensemble open-source de JavaScript qui compile en JavaScript simple. Il a été conçu pour pallier les lacunes de JavaScript dans le développement d'applications à grande échelle, en introduisant le typage statique et des fonctionnalités orientées objet robustes. En d'autres termes, TypeScript ajoute une couche de sécurité et de structure au code JavaScript, permettant aux développeurs de détecter les erreurs plus tôt dans le cycle de développement, souvent avant même l'exécution du code.

### Qu'est-ce que TypeScript ?

TypeScript est un langage de programmation qui étend JavaScript en lui ajoutant des types statiques. Cela signifie que vous pouvez déclarer le type des variables, des paramètres de fonction, des objets, etc. Le compilateur TypeScript (tsc) utilise ces informations de type pour vérifier la validité de votre code et identifier les erreurs potentielles au moment de la compilation, plutôt qu'à l'exécution. Une fois compilé, le code TypeScript devient du JavaScript standard, qui peut être exécuté dans n'importe quel environnement JavaScript (navigateur, Node.js, etc.).

### Problèmes résolus par TypeScript

JavaScript, étant un langage dynamiquement typé, offre une grande flexibilité mais peut également être une source d'erreurs difficiles à débusquer, surtout dans les projets de grande envergure. TypeScript résout plusieurs de ces problèmes :

1.  **Erreurs de type à l'exécution (Runtime Errors)** : En JavaScript, une faute de frappe dans un nom de propriété ou une mauvaise utilisation d'une variable peut entraîner une erreur uniquement lorsque le code est exécuté. TypeScript, grâce à son système de typage statique, détecte ces erreurs au moment de la compilation, ce qui réduit considérablement le nombre de bugs en production.
2.  **Manque de clarté et de documentation** : Le typage statique agit comme une forme de documentation auto-générée. En voyant les types attendus pour les paramètres d'une fonction ou la structure d'un objet, les développeurs comprennent immédiatement comment interagir avec le code, sans avoir à se référer à une documentation externe ou à deviner les intentions du code.
3.  **Refactoring difficile** : Modifier du code JavaScript existant peut être risqué, car une modification dans une partie du code peut avoir des effets inattendus ailleurs. Avec TypeScript, le compilateur vous avertit des endroits où vos modifications ont un impact, rendant le refactoring plus sûr et plus rapide.
4.  **Expérience de développement améliorée (Developer Experience - DX)** : Les éditeurs de code comme VS Code, qui ont un support natif pour TypeScript, peuvent offrir une auto-complétion intelligente, des suggestions de code, une navigation rapide vers les définitions et une détection d'erreurs en temps réel. Cela augmente la productivité des développeurs et rend le processus de codage plus agréable.
5.  **Collaboration en équipe** : Dans les grandes équipes, maintenir la cohérence du code et s'assurer que tout le monde utilise les mêmes conventions peut être un défi. TypeScript impose une structure et des contrats clairs entre les différentes parties du code, facilitant la collaboration et réduisant les malentendus.

### Pourquoi choisir TypeScript plutôt que JavaScript ?

Le choix entre TypeScript et JavaScript dépend des besoins du projet, mais TypeScript offre des avantages significatifs qui le rendent souvent préférable pour les applications modernes et complexes :

*   **Fiabilité accrue** : Le typage statique permet de capturer une grande catégorie d'erreurs avant même que le code ne soit exécuté, ce qui conduit à des applications plus robustes et moins sujettes aux bugs.
*   **Maintenabilité améliorée** : Le code typé est plus facile à comprendre, à modifier et à maintenir sur le long terme, surtout lorsque le projet grandit et que de nouveaux développeurs rejoignent l'équipe.
*   **Productivité des développeurs** : Bien qu'il y ait une courbe d'apprentissage initiale, les outils de développement améliorés et la détection précoce des erreurs compensent largement, augmentant la vitesse de développement à mesure que le projet progresse.
*   **Évolutivité** : TypeScript est particulièrement adapté aux applications à grande échelle où la complexité du code et le nombre de développeurs sont élevés. Il aide à gérer cette complexité en imposant une structure et des contrats clairs.
*   **Accès aux fonctionnalités JavaScript futures** : TypeScript intègre souvent les dernières fonctionnalités d'ECMAScript (la spécification sur laquelle JavaScript est basé) avant qu'elles ne soient entièrement prises en charge par tous les environnements d'exécution, vous permettant d'utiliser des syntaxes modernes tout en ciblant des versions plus anciennes de JavaScript.

### Cas d'utilisation principaux

TypeScript est largement adopté dans divers domaines du développement logiciel :

*   **Applications Web Front-end** : Avec des frameworks comme React, Angular (qui utilise TypeScript nativement) et Vue.js, TypeScript est devenu un choix populaire pour construire des interfaces utilisateur complexes et interactives. Il aide à gérer l'état des composants, les props et les événements de manière typée.
*   **Applications Back-end (Node.js)** : Pour les serveurs Node.js, TypeScript apporte la même robustesse et maintenabilité. Il est couramment utilisé avec des frameworks comme Express.js ou NestJS (qui est également basé sur TypeScript) pour construire des APIs RESTful, des microservices et des applications en temps réel.
*   **Outils de développement et CLI (Command Line Interface)** : De nombreux outils de build, linters et utilitaires en ligne de commande sont écrits en TypeScript pour bénéficier de sa robustesse et de sa facilité de maintenance.
*   **Bibliothèques et Frameworks** : De nombreuses bibliothèques JavaScript populaires fournissent désormais des définitions de types TypeScript, ce qui permet aux développeurs de les utiliser avec les avantages du typage statique.
*   **Développement de jeux** : Bien que moins courant que pour le web, TypeScript est également utilisé dans le développement de jeux, notamment avec des moteurs comme Phaser ou Babylon.js, pour structurer le code du jeu et gérer les entités de manière typée.

En résumé, TypeScript est un outil puissant qui améliore la qualité, la maintenabilité et l'évolutivité du code JavaScript, le rendant idéal pour les projets de toute taille, mais particulièrement pour les applications complexes et les équipes de développement importantes.




## 2. Installation et Configuration

Pour commencer à utiliser TypeScript, la première étape consiste à l'installer et à configurer votre environnement de développement. TypeScript est un outil basé sur Node.js, ce qui signifie que vous aurez besoin de Node.js et de son gestionnaire de paquets npm (Node Package Manager) ou yarn installés sur votre machine.

### Installation de TypeScript

L'installation de TypeScript est simple et se fait généralement via npm. Ouvrez votre terminal ou invite de commande et exécutez la commande suivante pour installer TypeScript globalement sur votre système :

```bash
npm install -g typescript
```

L'option `-g` (ou `--global`) installe le paquet TypeScript de manière à ce qu'il soit accessible depuis n'importe quel répertoire de votre système. Une fois l'installation terminée, vous pouvez vérifier la version de TypeScript installée en exécutant :

```bash
tsc --version
```

Cela devrait afficher la version du compilateur TypeScript (tsc) que vous venez d'installer.

### Configuration du compilateur (tsconfig.json)

Le cœur de la configuration de TypeScript réside dans le fichier `tsconfig.json`. Ce fichier indique au compilateur TypeScript comment compiler votre code. Il est recommandé de créer un fichier `tsconfig.json` à la racine de chaque projet TypeScript. Vous pouvez générer un fichier `tsconfig.json` de base en exécutant la commande suivante dans le répertoire de votre projet :

```bash
tsc --init
```

Cette commande crée un fichier `tsconfig.json` avec des options par défaut commentées. Voici quelques-unes des options les plus courantes et importantes que vous trouverez dans ce fichier :

*   `target`: Spécifie la version ECMAScript cible pour le code JavaScript généré. Par exemple, `'ES5'`, `'ES2015'` (ES6), `'ES2020'`, etc. Choisir une cible plus ancienne assure une meilleure compatibilité avec les navigateurs et environnements plus anciens, tandis qu'une cible plus récente permet d'utiliser des fonctionnalités JavaScript modernes sans transpilation supplémentaire.
*   `module`: Spécifie le système de modules à utiliser dans le code JavaScript généré (par exemple, `'CommonJS'`, `'ESNext'`, `'UMD'`). `'CommonJS'` est couramment utilisé pour les applications Node.js, tandis que `'ESNext'` ou `'ES2020'` est souvent préféré pour les applications front-end avec des bundlers comme Webpack ou Vite.
*   `outDir`: Spécifie le répertoire de sortie pour les fichiers JavaScript compilés. Par exemple, si vous avez un dossier `src` pour votre code source TypeScript, vous pourriez définir `"outDir": "./dist"` pour que les fichiers JavaScript générés soient placés dans un dossier `dist`.
*   `rootDir`: Spécifie le répertoire racine de tous les fichiers d'entrée TypeScript. Utile pour structurer les projets.
*   `strict`: Active un ensemble de vérifications de type strictes qui améliorent la robustesse du code. Il est fortement recommandé de le définir à `true` pour les nouveaux projets. Cela inclut des options comme `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, etc.
*   `esModuleInterop`: Permet une meilleure interopérabilité entre les modules CommonJS et ES modules. Il est souvent défini à `true`.
*   `forceConsistentCasingInFileNames`: Force l'utilisation d'une casse cohérente pour les noms de fichiers. Utile pour éviter les problèmes sur les systèmes de fichiers sensibles à la casse.
*   `skipLibCheck`: Saute la vérification de type des fichiers de déclaration de bibliothèque (`.d.ts`). Peut accélérer la compilation mais désactive les vérifications de type pour les bibliothèques tierces.

Un exemple simple de `tsconfig.json` pourrait ressembler à ceci :

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

Les sections `include` et `exclude` définissent quels fichiers TypeScript doivent être inclus ou exclus de la compilation. Dans cet exemple, tous les fichiers `.ts` dans le dossier `src` et ses sous-dossiers seront compilés, à l'exception de ceux dans `node_modules`.

### Intégration avec les éditeurs de code

L'un des plus grands avantages de TypeScript est son intégration profonde avec les éditeurs de code modernes, en particulier Visual Studio Code (VS Code). VS Code a un support natif pour TypeScript, offrant des fonctionnalités telles que :

*   **Auto-complétion intelligente (IntelliSense)** : Basée sur les types définis, l'éditeur peut suggérer des propriétés, des méthodes et des arguments pertinents au fur et à mesure que vous tapez.
*   **Détection d'erreurs en temps réel** : Les erreurs de type sont soulignées directement dans l'éditeur, vous permettant de les corriger instantanément sans avoir à exécuter le compilateur manuellement.
*   **Refactoring automatisé** : Des outils de refactoring comme le renommage de symboles, l'extraction de fonctions, ou l'organisation des imports sont conscients des types et peuvent être effectués en toute sécurité.
*   **Navigation de code** : Vous pouvez facilement naviguer vers la définition d'une variable, d'une fonction ou d'une classe, ou trouver toutes les références d'un symbole dans votre codebase.

Pour d'autres éditeurs comme Sublime Text, Atom, WebStorm ou Vim, des plugins ou des configurations spécifiques peuvent être nécessaires pour obtenir un support TypeScript complet. Cependant, VS Code est souvent le choix privilégié pour le développement TypeScript en raison de son intégration transparente et de ses puissantes fonctionnalités.

### Outils de développement

En plus du compilateur TypeScript (`tsc`), plusieurs outils de développement sont couramment utilisés dans un workflow TypeScript :

*   **Node.js et npm/yarn** : Indispensables pour installer TypeScript et gérer les dépendances du projet.
*   **Bundlers (Webpack, Rollup, Parcel, Vite)** : Pour les applications front-end, les bundlers sont utilisés pour regrouper les modules JavaScript (y compris le code TypeScript transpilé) et d'autres ressources (CSS, images) en fichiers optimisés pour le navigateur. Ils intègrent souvent des loaders ou des plugins pour TypeScript.
*   **Linters (ESLint)** : ESLint est un outil d'analyse statique de code qui aide à maintenir la qualité du code en identifiant les problèmes de style, les erreurs potentielles et les mauvaises pratiques. Il existe des plugins spécifiques pour TypeScript (par exemple, `@typescript-eslint/parser` et `@typescript-eslint/eslint-plugin`) qui permettent à ESLint de comprendre la syntaxe TypeScript et d'appliquer des règles de linting basées sur les types.
*   **Test Runners (Jest, Mocha, Vitest)** : Pour tester votre code TypeScript, vous utiliserez des frameworks de test qui peuvent exécuter des fichiers TypeScript directement ou après transpilation. Jest est un choix populaire qui offre un excellent support pour TypeScript.
*   **Gestionnaires de versions (Git)** : Bien que non spécifique à TypeScript, un système de contrôle de version comme Git est essentiel pour collaborer sur des projets et suivre les modifications du code.

En mettant en place ces outils, vous créerez un environnement de développement robuste et efficace pour vos projets TypeScript.




## 3. Système de Types

Le système de types est la pierre angulaire de TypeScript. Il permet de décrire la forme des objets, des fonctions et des variables, offrant ainsi une meilleure compréhension du code, une détection précoce des erreurs et une expérience de développement améliorée. TypeScript utilise l'inférence de type pour déduire les types lorsque c'est possible, mais vous pouvez également les déclarer explicitement.

### 3.1 Types de base

TypeScript prend en charge tous les types de données JavaScript, et y ajoute ses propres types pour une meilleure expressivité.

#### Types primitifs (string, number, boolean, etc.)

Ce sont les types les plus fondamentaux en JavaScript et en TypeScript.

*   **`number`**: Représente les nombres à virgule flottante. Contrairement à d'autres langages, TypeScript n'a pas de types distincts pour les entiers ou les flottants.
    ```typescript
    let age: number = 30;
    let price: number = 19.99;
    ```
    *Problème résolu*: Évite les opérations arithmétiques sur des valeurs non numériques qui résulteraient en `NaN` à l'exécution en JavaScript.
    *Comment l'utiliser*: Déclarez explicitement le type `number` pour les variables numériques.
    *Pourquoi l'utiliser*: Assure que seules des valeurs numériques sont assignées, permettant au compilateur de détecter les erreurs d'affectation.
    *Exemple concret*: Calculer le total d'une commande dans un e-commerce.
    *Erreur fréquente*: Tenter d'assigner une chaîne de caractères à une variable de type `number`. Le compilateur TypeScript le détectera immédiatement.
    ```typescript
    let quantity: number = "cinq"; // Erreur: Type 'string' n'est pas assignable au type 'number'.
    ```

*   **`string`**: Représente les séquences de caractères (texte).
    ```typescript
    let name: string = "Alice";
    let greeting: string = `Hello, ${name}!`; // Supporte les template literals
    ```
    *Problème résolu*: Empêche les opérations de chaîne sur des valeurs non-chaînes, comme appeler `toUpperCase()` sur un nombre.
    *Comment l'utiliser*: Déclarez explicitement le type `string` pour les variables textuelles.
    *Pourquoi l'utiliser*: Garantit que les opérations de chaîne sont effectuées sur des données valides.
    *Exemple concret*: Afficher le nom d'un utilisateur ou un message dans une application web.
    *Erreur fréquente*: Oublier de typer une variable qui devrait être une chaîne, et lui assigner accidentellement un autre type.
    ```typescript
    let message = 123; // TypeScript infère 'number'
    message.toUpperCase(); // Erreur: La propriété 'toUpperCase' n'existe pas sur le type 'number'.
    ```

*   **`boolean`**: Représente une valeur logique, `true` ou `false`.
    ```typescript
    let isActive: boolean = true;
    let hasPermission: boolean = false;
    ```
    *Problème résolu*: Évite les erreurs logiques dues à des valeurs non-booléennes utilisées dans des contextes conditionnels.
    *Comment l'utiliser*: Déclarez explicitement le type `boolean` pour les drapeaux ou les conditions.
    *Pourquoi l'utiliser*: Assure la clarté et la correction des expressions conditionnelles.
    *Exemple concret*: Vérifier si un utilisateur est connecté ou si une fonctionnalité est activée.
    *Erreur fréquente*: Utiliser des valeurs 

non-booléennes (comme `0`, `1`, `""`, `null`, `undefined`) dans des conditions, ce qui peut entraîner des comportements inattendus en JavaScript.
    ```typescript
    let userCount = 0; // TypeScript infère number
    if (userCount) { // En JavaScript, 0 est falsy, donc ce bloc ne s'exécuterait pas
      console.log("Utilisateurs présents");
    }
    // En TypeScript, si userCount était typé comme boolean, cette erreur serait détectée.
    ```

#### Type `null` et `undefined`

Ces deux types représentent l'absence de valeur. En JavaScript, `null` est une valeur assignée intentionnellement pour indiquer l'absence de valeur, tandis que `undefined` signifie qu'une variable a été déclarée mais n'a pas encore reçu de valeur, ou qu'une propriété n'existe pas.

```typescript
let data: string | null = null; // Peut être une chaîne ou null
let user: { name: string, email?: string } = { name: "Bob" }; // email est optionnel, donc potentiellement undefined
```
*Problème résolu*: Évite les erreurs `TypeError: Cannot read property 'x' of undefined` ou `null` qui sont très courantes en JavaScript. TypeScript, surtout avec `strictNullChecks` activé, force le développeur à gérer explicitement les cas où une variable pourrait être `null` ou `undefined`.
*Comment l'utiliser*: Utilisez l'union de types (`Type | null` ou `Type | undefined`) pour indiquer qu'une variable peut contenir une valeur ou être `null`/`undefined`. Le compilateur vous obligera alors à vérifier ces cas avant d'accéder aux propriétés ou d'appeler des méthodes.
*Pourquoi l'utiliser*: Rend le code plus robuste en s'assurant que les valeurs `null` ou `undefined` sont traitées explicitement, réduisant ainsi les erreurs à l'exécution.
*Exemple concret*: Récupérer des données d'une API qui peuvent parfois retourner `null` si aucune donnée n'est trouvée, ou gérer des champs de formulaire optionnels.
*Erreur fréquente*: Oublier de vérifier si une variable est `null` ou `undefined` avant de l'utiliser, surtout lorsque `strictNullChecks` est désactivé. Avec `strictNullChecks` activé, TypeScript vous forcera à faire cette vérification.
```typescript
function greetUser(name: string | undefined) {
  console.log(name.toUpperCase()); // Erreur si strictNullChecks est activé: L'objet est potentiellement 'undefined'.
}

// Correction:
function greetUserCorrected(name: string | undefined) {
  if (name) {
    console.log(name.toUpperCase());
  }
}
```

#### Type `symbol`

Introduit en ES6, le type `symbol` est un type de données primitif dont les valeurs sont uniques et immuables. Les symboles sont souvent utilisés comme clés de propriétés d'objets pour éviter les collisions de noms.

```typescript
const id = Symbol('id');
let userProfile = {
  [id]: 123,
  name: "Charlie"
};
```
*Problème résolu*: Empêche les collisions de noms de propriétés dans les objets, surtout lors de l'ajout de propriétés à des objets existants ou lors de l'utilisation de bibliothèques tierces.
*Comment l'utiliser*: Créez un `Symbol` en appelant `Symbol()` (avec une description optionnelle pour le débogage). Utilisez-le comme clé de propriété dans un objet.
*Pourquoi l'utiliser*: Assure l'unicité des clés de propriétés, ce qui est utile pour les métadonnées ou les propriétés internes qui ne doivent pas interférer avec d'autres propriétés.
*Exemple concret*: Ajouter des métadonnées privées à un objet qui ne devraient pas être énumérées ou écrasées accidentellement.
*Erreur fréquente*: Tenter de créer un `Symbol` avec `new Symbol()`, ce qui n'est pas autorisé car `Symbol` n'est pas un constructeur.
```typescript
const mySymbol = new Symbol(); // Erreur: 'Symbol' ne peut pas être appelé en tant que constructeur.
```

#### Type `bigint`

Introduit en ES2020, le type `bigint` permet de représenter des nombres entiers arbitrairement grands. En JavaScript, le type `number` ne peut représenter des entiers que jusqu'à `2^53 - 1` (`Number.MAX_SAFE_INTEGER`). Pour les nombres plus grands, `bigint` est nécessaire.

```typescript
let largeNumber: bigint = 9007199254740991n; // Le 'n' à la fin indique un BigInt
let anotherLargeNumber: bigint = BigInt("12345678901234567890");
```
*Problème résolu*: Permet de manipuler des nombres entiers qui dépassent la limite de sécurité du type `number` de JavaScript, évitant ainsi les pertes de précision ou les calculs incorrects pour de très grands nombres.
*Comment l'utiliser*: Ajoutez un `n` à la fin d'un littéral numérique pour en faire un `bigint`, ou utilisez la fonction `BigInt()` pour convertir une chaîne ou un nombre en `bigint`.
*Pourquoi l'utiliser*: Indispensable pour les applications nécessitant des calculs avec de très grands nombres entiers, comme les identifiants uniques générés par des bases de données, les calculs cryptographiques, ou les systèmes financiers.
*Exemple concret*: Gérer des identifiants de transaction uniques dans un système bancaire ou des horodatages de haute précision.
*Erreur fréquente*: Mélanger des opérations entre `number` et `bigint` sans conversion explicite, ce qui entraînera une erreur de type.
```typescript
let num: number = 10;
let bigNum: bigint = 20n;
let result = num + bigNum; // Erreur: L'opérateur '+' ne peut pas être appliqué aux types 'number' et 'bigint'.

// Correction:
let resultCorrected = BigInt(num) + bigNum; // Convertir le nombre en BigInt
```

#### Type `any` et `unknown`

Ces deux types sont des types 


spéciaux qui offrent une flexibilité différente.

*   **`any`**: Le type `any` est le type le moins restrictif en TypeScript. Une variable de type `any` peut contenir n'importe quelle valeur, et vous pouvez effectuer n'importe quelle opération sur elle sans que TypeScript ne vérifie les types. C'est comme revenir à JavaScript pur.
    ```typescript
    let value: any = "Hello";
    value = 123;
    value.doSomething(); // Aucune erreur de compilation, mais pourrait échouer à l'exécution
    ```
    *Problème résolu*: Permet une transition progressive de JavaScript vers TypeScript, ou d'interagir avec du code JavaScript non typé ou des bibliothèques tierces sans définitions de type. Il peut être utilisé comme un 


échappatoire lorsque les informations de type ne sont pas disponibles ou sont trop complexes à définir.
    *Comment l'utiliser*: Utilisez `any` avec parcimonie. Il est préférable de l'utiliser comme une solution temporaire ou pour des cas très spécifiques où le typage statique est impossible ou trop coûteux.
    *Pourquoi l'utiliser*: Pour la compatibilité descendante avec le code JavaScript existant ou pour des scénarios où la flexibilité dynamique est absolument nécessaire. Cependant, son utilisation excessive annule les avantages du typage statique de TypeScript.
    *Exemple concret*: Traiter des données JSON dont la structure est imprévisible, ou interagir avec une API tierce sans documentation de type.
    *Erreur fréquente*: Abuser du type `any`. Cela conduit à un code qui perd les avantages de la vérification de type de TypeScript, rendant les erreurs plus difficiles à détecter et le code plus difficile à maintenir.
    ```typescript
    function processData(data: any) {
      // Aucune erreur de compilation, même si data.value pourrait ne pas exister
      console.log(data.value.property);
    }
    processData({ other: "test" }); // Erreur à l'exécution si data.value est undefined
    ```

*   **`unknown`**: Le type `unknown` est une alternative plus sûre à `any`. Une variable de type `unknown` peut également contenir n'importe quelle valeur, mais contrairement à `any`, vous ne pouvez pas effectuer d'opérations sur une variable de type `unknown` sans d'abord affiner son type (par exemple, en utilisant des vérifications de type ou des assertions de type).
    ```typescript
    let value: unknown = "Hello";
    value = 123;

    // console.log(value.toUpperCase()); // Erreur de compilation: L'objet est de type 'unknown'.

    if (typeof value === "string") {
      console.log(value.toUpperCase()); // OK, le type est affiné à 'string'
    }
    ```
    *Problème résolu*: Fournit la flexibilité de `any` tout en conservant la sécurité des types. Il force le développeur à effectuer des vérifications de type explicites avant d'utiliser la valeur, prévenant ainsi les erreurs inattendues à l'exécution.
    *Comment l'utiliser*: Utilisez `unknown` lorsque vous ne connaissez pas le type d'une valeur entrante, mais que vous souhaitez la traiter de manière sécurisée. Vous devrez ensuite utiliser des gardes de type (`typeof`, `instanceof`, assertions de type) pour affiner le type avant d'accéder à ses propriétés ou méthodes.
    *Pourquoi l'utiliser*: Pour écrire du code plus robuste et plus sûr, en particulier lors de la gestion d'entrées utilisateur, de réponses d'API ou de données provenant de sources externes où le type n'est pas garanti.
    *Exemple concret*: Analyser des données reçues d'un service web dont la structure peut varier, ou gérer des entrées de formulaire où les types de champs ne sont pas fixes.
    *Erreur fréquente*: Tenter d'utiliser une variable de type `unknown` sans affiner son type. TypeScript vous obligera à le faire.
    ```typescript
    function processInput(input: unknown) {
      // input.toFixed(2); // Erreur: L'objet est de type 'unknown'.

      if (typeof input === "number") {
        input.toFixed(2); // OK
      }
    }
    ```

#### Type `void`

Le type `void` est utilisé pour indiquer qu'une fonction ne retourne aucune valeur. C'est le type de retour implicite des fonctions qui ne contiennent pas d'instruction `return` ou qui retournent `undefined`.

```typescript
function logMessage(message: string): void {
  console.log(message);
}

let result: void = undefined; // Seul undefined peut être assigné à void
```
*Problème résolu*: Clarifie l'intention d'une fonction qui n'est pas censée produire un résultat. Empêche l'utilisation accidentelle de la valeur de retour d'une fonction `void`.
*Comment l'utiliser*: Déclarez explicitement `void` comme type de retour pour les fonctions qui effectuent des effets secondaires (comme l'affichage sur la console) mais ne retournent pas de valeur significative.
*Pourquoi l'utiliser*: Améliore la lisibilité du code et aide à la détection d'erreurs où une fonction `void` est utilisée dans un contexte qui attend une valeur.
*Exemple concret*: Fonctions qui enregistrent des logs, envoient des événements, ou modifient l'état sans retourner de données.
*Erreur fréquente*: Tenter d'assigner une valeur non-`undefined` à une variable de type `void` (bien que cela soit rarement fait).
```typescript
function doSomething(): void {
  return 123; // Erreur: Le type 'number' n'est pas assignable au type 'void'.
}
```

#### Type `never`

Le type `never` représente le type des valeurs qui n'arrivent jamais. Il est utilisé pour les fonctions qui ne retournent jamais (par exemple, une fonction qui lève toujours une exception ou une boucle infinie) ou pour les cas où tous les chemins de code sont gérés et qu'il n'y a pas de 


valeur de retour possible.

```typescript
function error(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {}
}
```
*Problème résolu*: Permet au compilateur de comprendre qu'un certain chemin de code est inaccessible, ce qui est utile pour la vérification d'exhaustivité (exhaustiveness checking) dans les instructions `switch` ou pour les fonctions qui terminent l'exécution du programme.
*Comment l'utiliser*: Déclarez `never` comme type de retour pour les fonctions qui ne se terminent jamais normalement (lancent une exception, bouclent indéfiniment) ou pour les variables qui ne peuvent jamais avoir de valeur (par exemple, après un `throw`).
*Pourquoi l'utiliser*: Améliore la sécurité des types en indiquant clairement les fonctions qui ne retournent jamais, ce qui aide le compilateur à détecter les erreurs logiques où une valeur de retour est attendue.
*Exemple concret*: Fonctions utilitaires qui gèrent les erreurs fatales ou les boucles d'événements.
*Erreur fréquente*: Confondre `never` avec `void`. `void` signifie qu'une fonction retourne `undefined` ou rien, tandis que `never` signifie que la fonction ne retourne jamais du tout.
```typescript
function logAndReturn(): void {
  console.log("Logging...");
  // Pas de return, ou return undefined
}

function terminate(): never {
  throw new Error("Application terminated");
}

let x: void = logAndReturn(); // OK
// let y: never = logAndReturn(); // Erreur: Le type 'void' n'est pas assignable au type 'never'.
```

#### Types littéraux

Les types littéraux permettent de définir des types qui sont des valeurs spécifiques et non seulement des catégories de valeurs. Ils sont très utiles pour créer des types plus précis et pour limiter les valeurs possibles d'une variable.

```typescript
type Direction = "nord" | "sud" | "est" | "ouest";
let move: Direction = "nord";

type StatusCode = 200 | 404 | 500;
let status: StatusCode = 200;
```
*Problème résolu*: Empêche l'assignation de valeurs invalides à une variable. En JavaScript, vous pourriez assigner n'importe quelle chaîne à une variable `direction`, ce qui pourrait entraîner des erreurs logiques à l'exécution. TypeScript détecte cela au moment de la compilation.
*Comment l'utiliser*: Définissez un type alias (`type`) qui est une union de valeurs littérales (chaînes, nombres, booléens). Assignez ensuite ce type à vos variables.
*Pourquoi l'utiliser*: Améliore la sécurité des types et la lisibilité du code en rendant explicites les valeurs permises. C'est particulièrement utile pour les options de configuration, les états d'une machine à états, ou les codes d'erreur.
*Exemple concret*: Définir les états possibles d'une commande (`


en attente", "traitée", "expédiée", "annulée"), les types de requêtes HTTP (`GET`, `POST`, `PUT`, `DELETE`), ou les niveaux de journalisation (`info`, `warn`, `error`).
*Erreur fréquente*: Tenter d'assigner une valeur qui n'est pas incluse dans le type littéral. TypeScript lèvera une erreur de compilation.
```typescript
let move: Direction = "haut"; // Erreur: Le type '"haut"' n'est pas assignable au type 'Direction'.
```

### 3.2 Types complexes

TypeScript offre des moyens puissants de définir des types pour des structures de données plus complexes, allant au-delà des simples valeurs primitives.

#### Arrays et Tuples

*   **Arrays (Tableaux)**: En TypeScript, vous pouvez typer les tableaux pour vous assurer qu'ils ne contiennent que des éléments d'un certain type. Il existe deux syntaxes courantes pour cela.
    ```typescript
    let numbers: number[] = [1, 2, 3];
    let names: Array<string> = ["Alice", "Bob", "Charlie"];
    ```
    *Problème résolu*: Empêche l'insertion de types de données incorrects dans un tableau, ce qui pourrait entraîner des erreurs inattendues lors de l'itération ou de l'accès aux éléments. En JavaScript, un tableau peut contenir des éléments de types mixtes, ce qui peut rendre le code difficile à prévoir.
    *Comment l'utiliser*: Spécifiez le type des éléments suivi de `[]` (par exemple, `string[]`) ou utilisez la syntaxe générique `Array<Type>`.
    *Pourquoi l'utiliser*: Assure l'homogénéité des données dans un tableau, ce qui facilite la manipulation et réduit les erreurs. Améliore la lisibilité du code en indiquant clairement le contenu attendu du tableau.
    *Exemple concret*: Une liste d'utilisateurs (tableau d'objets `User`), une collection de scores (tableau de `number`), ou une liste de tags (tableau de `string`).
    *Erreur fréquente*: Tenter d'ajouter un élément d'un type incorrect à un tableau typé.
    ```typescript
    let numbers: number[] = [1, 2, 3];
    numbers.push("quatre"); // Erreur: L'argument de type 'string' n'est pas assignable au paramètre de type 'number'.
    ```

*   **Tuples**: Les tuples sont des tableaux avec un nombre fixe d'éléments dont les types sont connus à des positions spécifiques. Ils sont utiles lorsque vous avez un ensemble de valeurs ordonnées avec des types différents.
    ```typescript
    let user: [string, number, boolean] = ["Alice", 30, true];
    let rgbColor: [number, number, number] = [255, 0, 128];
    ```
    *Problème résolu*: Fournit une structure de données plus rigide que les tableaux ordinaires pour des collections de valeurs hétérogènes où l'ordre et le type de chaque élément sont importants. En JavaScript, un tableau peut être utilisé pour cela, mais il n'y a aucune garantie de la structure ou des types des éléments à des positions spécifiques.
    *Comment l'utiliser*: Déclarez un tuple en spécifiant les types de chaque élément entre crochets, dans l'ordre attendu (par exemple, `[string, number]`).
    *Pourquoi l'utiliser*: Idéal pour représenter des paires clé-valeur, des coordonnées, ou des enregistrements de données simples où chaque champ a un type et une position prédéfinis. Améliore la sécurité des types en garantissant la structure des données.
    *Exemple concret*: Coordonnées GPS (`[number, number]`), une réponse d'API avec un code de statut et un message (`[number, string]`), ou un enregistrement d'utilisateur simplifié (`[string, number, boolean]`).
    *Erreur fréquente*: Tenter d'assigner un tableau avec un nombre incorrect d'éléments ou des types d'éléments dans le mauvais ordre à un tuple.
    ```typescript
    let user: [string, number, boolean] = ["Bob", true, 25]; // Erreur: Le type 'boolean' n'est pas assignable au type 'number'.
    ```

#### Objects et Interfaces

*   **Objects**: En TypeScript, vous pouvez définir la forme des objets en spécifiant les types de leurs propriétés. Cela peut être fait en ligne ou en utilisant des interfaces ou des types alias pour une meilleure réutilisabilité.
    ```typescript
    let person: { name: string; age: number; } = { name: "David", age: 40 };
    ```
    *Problème résolu*: Empêche l'accès à des propriétés inexistantes ou l'assignation de valeurs de types incorrects aux propriétés d'un objet. En JavaScript, l'accès à une propriété inexistante retourne `undefined`, ce qui peut masquer des erreurs logiques.
    *Comment l'utiliser*: Définissez la structure de l'objet en listant les noms des propriétés et leurs types. Vous pouvez également utiliser des propriétés optionnelles (`propertyName?: Type`) ou en lecture seule (`readonly propertyName: Type`).
    *Pourquoi l'utiliser*: Assure la cohérence de la structure des données des objets, ce qui est crucial pour la communication entre les différentes parties d'une application ou avec des APIs externes. Améliore la clarté du code et la productivité grâce à l'auto-complétion.
    *Exemple concret*: Définir la structure d'un objet `User`, `Product`, ou `Order` dans une application.
    *Erreur fréquente*: Oublier une propriété requise ou mal orthographier un nom de propriété.
    ```typescript
    let person: { name: string; age: number; } = { nom: "Eve", age: 25 }; // Erreur: La propriété 'nom' n'existe pas sur le type '{ name: string; age: number; }'.
    ```

*   **Interfaces**: Les interfaces sont un moyen puissant de définir des 


formes pour les objets. Elles sont similaires aux types alias (`type`) pour les objets, mais avec quelques différences subtiles, notamment en termes d'extension et d'implémentation.
    ```typescript
    interface User {
      id: number;
      name: string;
      email?: string; // Propriété optionnelle
      readonly createdAt: Date; // Propriété en lecture seule
    }

    let newUser: User = {
      id: 1,
      name: "Frank",
      createdAt: new Date()
    };

    // newUser.createdAt = new Date(); // Erreur: Cannot assign to 'createdAt' because it is a read-only property.
    ```
    *Problème résolu*: Fournit un moyen clair et réutilisable de définir la structure des objets. Les interfaces sont particulièrement utiles pour définir des 


contrats pour les objets, ce qui est essentiel pour la communication entre les composants, les modules ou les services. Elles améliorent la lisibilité et la maintenabilité du code.
    *Comment l'utiliser*: Déclarez une interface avec le mot-clé `interface`, puis listez les propriétés avec leurs types. Vous pouvez ensuite utiliser cette interface comme type pour vos variables, paramètres de fonction, ou types de retour.
    *Pourquoi l'utiliser*: Les interfaces sont idéales pour définir la forme des données attendues ou retournées par des fonctions, des classes ou des APIs. Elles facilitent la collaboration en équipe en établissant des contrats clairs. Elles supportent également l'extension (`extends`) et l'implémentation (`implements`) par les classes, ce qui est fondamental pour la programmation orientée objet.
    *Exemple concret*: Définir la structure des données reçues d'une API REST, des objets de configuration, ou des props pour des composants React.
    *Erreur fréquente*: Ne pas implémenter toutes les propriétés requises d'une interface lors de la création d'un objet ou d'une classe qui l'implémente.
    ```typescript
    interface Product {
      id: number;
      name: string;
      price: number;
    }

    let newProduct: Product = {
      id: 101,
      name: "Laptop" // Erreur: La propriété 'price' est manquante dans le type '{ id: number; name: string; }' mais est requise dans le type 'Product'.
    };
    ```

#### Union et Intersection Types

*   **Union Types**: Un type union permet à une variable d'avoir l'un de plusieurs types possibles. C'est comme un 


"OU" logique entre les types.
    ```typescript
    type StringOrNumber = string | number;
    let value: StringOrNumber = "hello";
    value = 123;

    function printId(id: number | string) {
      console.log(`Your ID is: ${id}`);
    }
    printId(101);
    printId("202");
    // printId(true); // Erreur: L'argument de type 'boolean' n'est pas assignable au paramètre de type 'string | number'.
    ```
    *Problème résolu*: Permet de gérer des situations où une variable peut légitimement prendre des valeurs de types différents. En JavaScript, cela se ferait sans vérification de type, ce qui pourrait entraîner des erreurs si des opérations spécifiques au type sont effectuées sans vérification préalable.
    *Comment l'utiliser*: Utilisez le symbole `|` (pipe) entre les types pour créer un type union. Lorsque vous utilisez une variable de type union, TypeScript vous obligera à affiner son type (par exemple, avec `typeof` ou des gardes de type) avant d'accéder à des propriétés ou méthodes spécifiques à l'un des types.
    *Pourquoi l'utiliser*: Très utile pour les paramètres de fonction qui acceptent plusieurs types, les valeurs de retour qui peuvent varier, ou les propriétés d'objets qui peuvent avoir des formes différentes. Améliore la flexibilité tout en maintenant la sécurité des types.
    *Exemple concret*: Un champ d'entrée qui peut accepter un `string` ou un `number`, une fonction qui peut retourner un `User` ou `null` si l'utilisateur n'est pas trouvé, ou un identifiant qui peut être un `string` ou un `number`.
    *Erreur fréquente*: Tenter d'utiliser une propriété ou une méthode qui n'est pas commune à tous les types de l'union sans affiner le type au préalable.
    ```typescript
    function logValue(value: string | number) {
      // console.log(value.toUpperCase()); // Erreur: La propriété 'toUpperCase' n'existe pas sur le type 'number'.

      if (typeof value === 'string') {
        console.log(value.toUpperCase()); // OK, le type est affiné à 'string'
      } else {
        console.log(value.toFixed(2)); // OK, le type est affiné à 'number'
      }
    }
    ```

*   **Intersection Types**: Un type intersection combine plusieurs types en un seul. Cela signifie que le nouveau type aura toutes les propriétés de tous les types combinés. C'est comme un "ET" logique entre les types.
    ```typescript
    interface HasName {
      name: string;
    }

    interface HasAge {
      age: number;
    }

    type Person = HasName & HasAge;

    let person: Person = {
      name: "Grace",
      age: 28
    };

    // let invalidPerson: Person = { name: "Invalid" }; // Erreur: La propriété 'age' est manquante.
    ```
    *Problème résolu*: Permet de créer de nouveaux types en combinant des types existants, ce qui est utile pour la composition de types et pour s'assurer qu'un objet possède un ensemble spécifique de propriétés provenant de différentes sources. En JavaScript, vous pourriez fusionner des objets, mais sans la garantie de la présence de toutes les propriétés requises.
    *Comment l'utiliser*: Utilisez le symbole `&` (esperluette) entre les types pour créer un type intersection. Le type résultant doit satisfaire toutes les contraintes de tous les types combinés.
    *Pourquoi l'utiliser*: Idéal pour créer des types complexes à partir de types plus petits et réutilisables. Par exemple, pour un objet qui doit être à la fois un `User` et un `Admin`, ou pour combiner des interfaces de différentes bibliothèques. Favorise la composition sur l'héritage.
    *Exemple concret*: Un objet `LoggedInUser` qui est à la fois un `User` et qui a des propriétés spécifiques à la session (`token`, `lastLogin`). Un objet `ProductWithDetails` qui combine les propriétés de base d'un `Product` avec des détails supplémentaires (`description`, `weight`).
    *Erreur fréquente*: Tenter de créer une intersection de types qui ont des propriétés avec le même nom mais des types incompatibles. TypeScript signalera une erreur si les types ne peuvent pas être fusionnés de manière cohérente.
    ```typescript
    interface A { value: string; }
    interface B { value: number; }

    type C = A & B; // Erreur: Les types de propriétés 'value' sont incompatibles.
    // En pratique, si les types sont compatibles (par exemple, un type plus spécifique), cela fonctionnerait.
    // Par exemple, interface A { value: string; } interface B { value: "hello" | "world"; } type C = A & B; serait valide.
    ```

#### Types génériques (Generics)

Les génériques sont un outil puissant en TypeScript qui permet de créer des composants réutilisables qui peuvent fonctionner avec une variété de types, plutôt qu'avec un seul type fixe. Ils permettent d'écrire du code flexible et sécurisé en même temps.

```typescript
function identity<T>(arg: T): T {
  return arg;
}

let output1 = identity<string>("myString"); // Type de output1 est string
let output2 = identity<number>(100);     // Type de output2 est number

// TypeScript peut souvent inférer le type générique:
let output3 = identity("anotherString"); // Type de output3 est string
```
*Problème résolu*: Permet de créer des fonctions, des classes ou des interfaces qui peuvent opérer sur différents types de données sans perdre les informations de type. Sans génériques, vous devriez soit utiliser `any` (perdant la sécurité des types), soit créer des fonctions/classes distinctes pour chaque type (entraînant une duplication de code).
*Comment l'utiliser*: Déclarez un paramètre de type (souvent `T` pour Type) entre crochets `<T>` après le nom de la fonction/classe/interface. Utilisez ce paramètre de type comme un type "placeholder" dans la définition. Lors de l'appel ou de l'instanciation, vous pouvez spécifier le type réel entre crochets, ou laisser TypeScript l'inférer.
*Pourquoi l'utiliser*: Les génériques sont essentiels pour construire des bibliothèques et des composants réutilisables qui sont à la fois flexibles et typés. Ils maintiennent la relation entre le type d'entrée et le type de sortie, ou entre les types des éléments d'une collection.
*Exemple concret*: Créer une fonction `createArray<T>(item: T, count: number): T[]` qui crée un tableau d'éléments d'un type donné. Implémenter une structure de données comme une pile (`Stack<T>`) ou une file d'attente (`Queue<T>`) qui peut stocker n'importe quel type d'éléments de manière sécurisée. Définir des composants UI qui acceptent des props de types variés.
*Erreur fréquente*: Tenter d'effectuer des opérations spécifiques à un type sur un paramètre générique sans contrainte de type. TypeScript ne sait pas quelles opérations sont sûres sur un type `T` arbitraire.
```typescript
function getLength<T>(arg: T): number {
  // console.log(arg.length); // Erreur: La propriété 'length' n'existe pas sur le type 'T'.
  return 0;
}

// Correction: Utiliser une contrainte de type pour s'assurer que T a une propriété 'length'
interface HasLength {
  length: number;
}

function getLengthCorrected<T extends HasLength>(arg: T): number {
  return arg.length;
}

getLengthCorrected("hello"); // OK
getLengthCorrected([1, 2, 3]); // OK
// getLengthCorrected(10); // Erreur: L'argument de type 'number' n'est pas assignable au paramètre de type 'HasLength'.
```

### 3.3 Types avancés

TypeScript offre des fonctionnalités de typage très avancées pour des scénarios complexes, permettant une expressivité et une sécurité encore plus grandes.

#### Mapped Types

Les Mapped Types permettent de créer de nouveaux types d'objets en transformant les propriétés d'un type existant. Ils sont souvent utilisés pour rendre toutes les propriétés d'un type optionnelles, en lecture seule, ou pour modifier leurs types.

```typescript
interface UserProfile {
  id: number;
  name: string;
  email: string;
}

// Rend toutes les propriétés de UserProfile optionnelles
type PartialUserProfile = { [P in keyof UserProfile]?: UserProfile[P] };

let user1: PartialUserProfile = { id: 1, name: "Alice" }; // email est optionnel

// Rend toutes les propriétés de UserProfile en lecture seule
type ReadonlyUserProfile = { readonly [P in keyof UserProfile]: UserProfile[P] };

let user2: ReadonlyUserProfile = { id: 2, name: "Bob", email: "bob@example.com" };
// user2.name = "Robert"; // Erreur: Cannot assign to 'name' because it is a read-only property.
```
*Problème résolu*: Permet de dériver de nouveaux types de manière programmatique à partir de types existants, évitant ainsi la duplication de code et assurant la cohérence. Sans les Mapped Types, vous devriez définir manuellement chaque nouvelle forme de type, ce qui serait fastidieux et sujet aux erreurs.
*Comment l'utiliser*: La syntaxe de base est `{ [P in K]: T }`, où `K` est un type union de clés (souvent `keyof SomeType`) et `T` est le type de la propriété (souvent `SomeType[P]`). Vous pouvez ajouter des modificateurs comme `?` pour optionnel ou `readonly`.
*Pourquoi l'utiliser*: Très utile pour créer des types utilitaires comme `Partial<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>` (qui sont d'ailleurs des Mapped Types intégrés à TypeScript). Ils sont fondamentaux pour la manipulation de types au niveau avancé et pour la création de bibliothèques robustes.
*Exemple concret*: Créer un type pour les données de mise à jour partielle d'un objet (`Partial<User>`), un type pour les options de configuration qui sont toutes optionnelles, ou un type pour un objet DTO (Data Transfer Object) qui est une version simplifiée d'un modèle de base de données.
*Erreur fréquente*: Mal comprendre la syntaxe `[P in keyof T]` ou oublier que `P` représente la clé et `T[P]` représente le type de la valeur associée à cette clé.
```typescript
type MyMappedType<T> = { [K in keyof T]: string }; // Toutes les propriétés deviennent des chaînes

interface Product {
  id: number;
  name: string;
}

type StringProduct = MyMappedType<Product>;
// StringProduct est { id: string; name: string; }
```

#### Conditional Types

Les Conditional Types permettent de définir un type qui dépend d'une condition. Ils utilisent une syntaxe similaire à l'opérateur ternaire en JavaScript (`condition ? trueType : falseType`).

```typescript
type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;  // "yes"
type B = IsString<number>;  // "no"

type TypeName<T> = T extends string
  ? "string"
  : T extends number
  ? "number"
  : T extends boolean
  ? "boolean"
  : T extends undefined
  ? "undefined"
  : T extends Function
  ? "function"
  : "object";

type C = TypeName<"hello">; // "string"
type D = TypeName<123>;    // "number"
type E = TypeName<() => void>; // "function"
```
*Problème résolu*: Permet de créer des types dynamiques qui changent en fonction d'un autre type. Cela est crucial pour la logique de type complexe, où le type de sortie d'une opération dépend du type d'entrée. Sans Conditional Types, une telle logique serait impossible à exprimer de manière typée.
*Comment l'utiliser*: La syntaxe est `T extends U ? X : Y`. Si le type `T` est assignable au type `U`, alors le type résultant est `X`, sinon c'est `Y`. Ils peuvent être imbriqués pour des conditions plus complexes.
*Pourquoi l'utiliser*: Fondamentaux pour la création de types utilitaires avancés comme `Exclude<T, U>` (qui exclut les types de `T` qui sont assignables à `U`) ou `NonNullable<T>` (qui supprime `null` et `undefined` de `T`). Ils sont au cœur de la programmation de types avancée en TypeScript.
*Exemple concret*: Créer un type qui extrait les clés d'un objet qui sont de type `string`, ou un type qui retourne le type de retour d'une fonction si le type d'entrée est une fonction, sinon `never`.
*Erreur fréquente*: Mal comprendre la sémantique de `extends` dans les Conditional Types. `T extends U` ne signifie pas que `T` est une sous-classe de `U`, mais plutôt que `T` est assignable à `U`.
```typescript
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : any;

type Func = () => string;
type Return = GetReturnType<Func>; // string

type NotFunc = number;
type NoReturn = GetReturnType<NotFunc>; // any
```

#### Utility Types

TypeScript fournit un ensemble de "Utility Types" intégrés qui sont des Conditional Types et Mapped Types pré-définis, conçus pour faciliter les transformations de types courantes. Ils sont extrêmement utiles et devraient être utilisés chaque fois que possible.

Quelques-uns des plus courants :

*   **`Partial<T>`**: Rend toutes les propriétés de `T` optionnelles.
    ```typescript
    interface Todo {
      title: string;
      description: string;
      completed: boolean;
    }

    type PartialTodo = Partial<Todo>;
    /*
    PartialTodo est équivalent à:
    interface PartialTodo {
      title?: string;
      description?: string;
      completed?: boolean;
    }
    */
    ```
*   **`Readonly<T>`**: Rend toutes les propriétés de `T` en lecture seule.
    ```typescript
    type ReadonlyTodo = Readonly<Todo>;
    /*
    ReadonlyTodo est équivalent à:
    interface ReadonlyTodo {
      readonly title: string;
      readonly description: string;
      readonly completed: boolean;
    }
    */
    ```
*   **`Pick<T, K>`**: Construit un type en sélectionnant un ensemble de propriétés `K` (qui doivent être des clés de `T`) à partir de `T`.
    ```typescript
    type TodoPreview = Pick<Todo, "title" | "completed">;
    /*
    TodoPreview est équivalent à:
    interface TodoPreview {
      title: string;
      completed: boolean;
    }
    */
    ```
*   **`Omit<T, K>`**: Construit un type en prenant toutes les propriétés de `T` puis en supprimant `K`.
    ```typescript
    type TodoWithoutDescription = Omit<Todo, "description">;
    /*
    TodoWithoutDescription est équivalent à:
    interface TodoWithoutDescription {
      title: string;
      completed: boolean;
    }
    */
    ```
*   **`Exclude<T, U>`**: Exclut de `T` tous les types qui sont assignables à `U`.
    ```typescript
    type T0 = Exclude<"a" | "b" | "c", "a">;  // "b" | "c"
    type T1 = Exclude<"a" | "b" | "c", "a" | "b">; // "c"
    type T2 = Exclude<string | number | (() => void), Function>; // string | number
    ```
*   **`Extract<T, U>`**: Extrait de `T` tous les types qui sont assignables à `U`.
    ```typescript
    type T0 = Extract<"a" | "b" | "c", "a" | "f">;  // "a"
    type T1 = Extract<string | number | (() => void), Function>; // () => void
    ```
*   **`NonNullable<T>`**: Exclut `null` et `undefined` de `T`.
    ```typescript
    type T0 = NonNullable<string | number | undefined>; // string | number
    type T1 = NonNullable<string[] | null | undefined>; // string[]
    ```
*   **`ReturnType<T>`**: Extrait le type de retour d'une fonction `T`.
    ```typescript
    type T0 = ReturnType<() => string>; // string
    type T1 = ReturnType<() => Promise<boolean>>; // Promise<boolean>
    type T2 = ReturnType<typeof Math.random>; // number
    ```
*   **`Parameters<T>`**: Extrait les types des paramètres d'une fonction `T` sous forme de tuple.
    ```typescript
    type T0 = Parameters<() => string>; // []
    type T1 = Parameters<(s: string, n: number) => void>; // [s: string, n: number]
    ```

*Problème résolu*: Simplifient considérablement la manipulation et la transformation des types, réduisant la nécessité d'écrire des types complexes à partir de zéro. Ils sont testés et optimisés par l'équipe TypeScript.
*Comment l'utiliser*: Appliquez simplement le Utility Type souhaité à votre type existant, comme `Partial<MyType>`.
*Pourquoi l'utiliser*: Améliorent la productivité, la lisibilité du code et la maintenabilité en fournissant des abstractions de type courantes. Ils sont une partie essentielle de l'écosystème TypeScript.
*Exemple concret*: Créer un type pour les arguments d'une fonction de mise à jour qui ne nécessite que certaines propriétés, ou un type pour une version en lecture seule d'un objet de configuration.
*Erreur fréquente*: Tenter de réimplémenter un Utility Type existant au lieu de l'utiliser directement. Toujours vérifier la documentation de TypeScript pour voir si un Utility Type répond déjà à votre besoin.

#### Template Literal Types

Introduits dans TypeScript 4.1, les Template Literal Types permettent de créer de nouveaux types de chaînes de caractères basés sur des chaînes littérales de template JavaScript. Ils permettent de modéliser des patterns de chaînes complexes au niveau du système de types.

```typescript
type EventName<T extends string> = `${T}Changed` | `${T}Updated`;

type UserEvent = EventName<"user">; // "userChanged" | "userUpdated"
type ProductEvent = EventName<"product">; // "productChanged" | "productUpdated"

type CSSValue = `px` | `em` | `rem`;
type Size = `${number}${CSSValue}`;

let width: Size = "100px";
let height: Size = "2.5em";
// let invalidSize: Size = "100"; // Erreur: Le type '"100"' n'est pas assignable au type 'Size'.
```
*Problème résolu*: Permet de typer des chaînes de caractères avec des patterns spécifiques, ce qui est très utile pour les noms d'événements, les clés d'objets, les chemins d'API, ou les valeurs CSS. Avant cela, de tels patterns devaient être gérés avec des types `string` génériques, perdant ainsi la sécurité des types.
*Comment l'utiliser*: Utilisez la syntaxe des template literals (` `` `) avec des interpolations de types (`${Type}`). Vous pouvez interpoler des types littéraux, des types union de littéraux, ou des types génériques.
*Pourquoi l'utiliser*: Améliorent la sécurité des types pour les chaînes de caractères qui suivent des conventions spécifiques. Ils permettent une auto-complétion plus précise et une détection d'erreurs plus robuste pour les chaînes de caractères.
*Exemple concret*: Définir des types pour les noms d'actions Redux (`'FETCH_USER_REQUEST' | 'FETCH_USER_SUCCESS'`), les clés de traduction (`'app.title' | 'app.description'`), ou les noms de classes CSS générés dynamiquement.
*Erreur fréquente*: Tenter d'utiliser des types non-littéraux ou des types complexes qui ne peuvent pas être résolus en chaînes littérales dans l'interpolation. Les Template Literal Types fonctionnent mieux avec des types qui peuvent être réduits à des chaînes de caractères spécifiques.
```typescript
type Greet<T extends string> = `Hello, ${T}!`;

type Greeting = Greet<"World">; // "Hello, World!"

type DynamicGreeting<T> = `Hello, ${T}!`; // Erreur si T n'est pas contraint à string ou number
```






## 4. Fonctions en TypeScript

Les fonctions sont des blocs de construction fondamentaux dans tout langage de programmation, et TypeScript apporte des améliorations significatives à la façon dont nous définissons et utilisons les fonctions, principalement grâce au typage. Le typage des fonctions en TypeScript permet de spécifier les types des paramètres d'entrée et le type de la valeur de retour, ce qui améliore la clarté, la sécurité et la maintenabilité du code.

### Typage des paramètres et valeurs de retour

La manière la plus simple de typer une fonction est de spécifier le type de chaque paramètre et le type de la valeur de retour. Le type de retour est placé après les parenthèses des paramètres, précédé d'un deux-points (`:`).

```typescript
function add(a: number, b: number): number {
  return a + b;
}

let result = add(5, 3); // result est de type number
// add(5, "3"); // Erreur: L'argument de type 'string' n'est pas assignable au paramètre de type 'number'.

function greet(name: string): void {
  console.log(`Hello, ${name}!`);
}

greet("Alice");
// greet(123); // Erreur: L'argument de type 'number' n'est pas assignable au paramètre de type 'string'.
```

*Problème résolu*: Empêche les erreurs de type lors de l'appel de fonctions, où des arguments de types incorrects sont passés ou où la valeur de retour est utilisée de manière inappropriée. En JavaScript, de telles erreurs ne seraient détectées qu'à l'exécution, souvent de manière inattendue.
*Comment l'utiliser*: Déclarez le type de chaque paramètre après son nom (par exemple, `paramName: Type`) et le type de retour après la liste des paramètres (par exemple, `): ReturnType`).
*Pourquoi l'utiliser*: Assure que les fonctions sont utilisées correctement, améliore la lisibilité du code en documentant clairement les attentes de la fonction, et permet à l'éditeur de code de fournir une auto-complétion et des vérifications d'erreurs précises.
*Exemple concret*: Une fonction de calcul qui prend des nombres et retourne un nombre, une fonction qui formate une chaîne de caractères, ou une fonction qui ne retourne rien (type `void`) mais effectue une action (par exemple, loguer un message).
*Erreur fréquente*: Oublier de typer un paramètre ou le type de retour, ou tenter de retourner une valeur d'un type différent de celui déclaré.
```typescript
function multiply(a: number, b: number): string { // Erreur: Le type 'number' n'est pas assignable au type 'string'.
  return a * b;
}
```

### Fonctions optionnelles et par défaut

TypeScript permet de définir des paramètres de fonction comme optionnels ou de leur assigner des valeurs par défaut.

#### Paramètres optionnels

Un paramètre peut être rendu optionnel en ajoutant un point d'interrogation (`?`) après son nom. Les paramètres optionnels doivent toujours être placés après les paramètres obligatoires.

```typescript
function buildName(firstName: string, lastName?: string): string {
  if (lastName) {
    return firstName + " " + lastName;
  } else {
    return firstName;
  }
}

let result1 = buildName("Bob");             // OK, retourne "Bob"
let result2 = buildName("Bob", "Adams");    // OK, retourne "Bob Adams"
// let result3 = buildName("Bob", "Adams", "Sr."); // Erreur: Attendu 1-2 arguments, mais a obtenu 3.
```
*Problème résolu*: Permet de créer des fonctions plus flexibles qui peuvent être appelées avec un nombre variable d'arguments, sans avoir à surcharger la fonction manuellement comme dans d'autres langages. En JavaScript, cela est géré par la vérification de `undefined` pour les arguments non fournis.
*Comment l'utiliser*: Ajoutez `?` après le nom du paramètre dans la signature de la fonction.
*Pourquoi l'utiliser*: Utile pour les fonctions qui ont des configurations ou des options facultatives. Améliore la convivialité de l'API de la fonction.
*Exemple concret*: Une fonction de configuration qui prend un objet d'options, où certaines options sont facultatives.
*Erreur fréquente*: Placer un paramètre obligatoire après un paramètre optionnel. TypeScript l'interdira.
```typescript
function wrongOrder(a?: number, b: string): void {} // Erreur: Un paramètre obligatoire ne peut pas suivre un paramètre optionnel.
```

#### Paramètres avec valeurs par défaut

Vous pouvez également assigner une valeur par défaut à un paramètre. Si l'argument correspondant n'est pas fourni lors de l'appel de la fonction, la valeur par défaut sera utilisée. Les paramètres avec valeurs par défaut peuvent être placés avant ou après les paramètres obligatoires, mais il est courant de les placer à la fin.

```typescript
function calculateArea(width: number, height: number = 10): number {
  return width * height;
}

let area1 = calculateArea(5);      // height utilise la valeur par défaut 10, retourne 50
let area2 = calculateArea(5, 20);  // height est 20, retourne 100
```
*Problème résolu*: Simplifie le code en fournissant des valeurs de fallback automatiques pour les paramètres non fournis, réduisant ainsi la nécessité de vérifications `if (param === undefined)` à l'intérieur du corps de la fonction. C'est une fonctionnalité JavaScript ES6 que TypeScript supporte pleinement.
*Comment l'utiliser*: Assignez une valeur directement au paramètre dans la signature de la fonction (par exemple, `paramName: Type = defaultValue`).
*Pourquoi l'utiliser*: Rend les fonctions plus concises et plus faciles à utiliser en définissant des comportements par défaut clairs. Utile pour les paramètres qui ont une valeur la plus courante.
*Exemple concret*: Une fonction de pagination où la taille de la page a une valeur par défaut, ou une fonction de journalisation où le niveau de log par défaut est `info`.
*Erreur fréquente*: Tenter d'utiliser une valeur par défaut d'un type incompatible avec le type déclaré du paramètre.
```typescript
function greetWithDefault(name: string = 123): void {} // Erreur: Le type 'number' n'est pas assignable au type 'string'.
```

### Rest parameters

Les rest parameters permettent de représenter un nombre indéfini d'arguments sous forme de tableau. C'est une fonctionnalité JavaScript ES6 que TypeScript type de manière sécurisée.

```typescript
function sum(firstArg: number, ...restOfNumbers: number[]): number {
  let total = firstArg;
  for (let num of restOfNumbers) {
    total += num;
  }
  return total;
}

let totalSum = sum(10, 20, 30, 40); // totalSum est 100
// sum(10, "20"); // Erreur: L'argument de type 'string' n'est pas assignable au paramètre de type 'number'.
```
*Problème résolu*: Permet de créer des fonctions qui acceptent un nombre variable d'arguments d'un type spécifique, sans avoir à gérer l'objet `arguments` de JavaScript, qui est moins typé et plus difficile à utiliser. Assure que tous les arguments supplémentaires sont du type attendu.
*Comment l'utiliser*: Utilisez la syntaxe `...paramName: Type[]` pour le dernier paramètre de la fonction. `Type[]` indique que `paramName` sera un tableau d'éléments de `Type`.
*Pourquoi l'utiliser*: Idéal pour les fonctions qui peuvent prendre un nombre arbitraire d'entrées, comme une fonction `sum` ou `concat`. Améliore la flexibilité et la sécurité des types pour les fonctions variadiques.
*Exemple concret*: Une fonction qui calcule la moyenne d'un ensemble de notes, une fonction qui fusionne plusieurs tableaux, ou une fonction de journalisation qui accepte plusieurs messages.
*Erreur fréquente*: Tenter de placer un paramètre après un rest parameter, ou d'utiliser un type autre qu'un tableau pour le rest parameter.
```typescript
function logArgs(...args: string[], lastArg: number): void {} // Erreur: Un paramètre obligatoire ne peut pas suivre un paramètre rest.
```

### Overloads de fonctions

Les surcharges de fonctions (function overloads) permettent de définir plusieurs signatures de fonction pour une même fonction, chacune avec des types de paramètres différents ou des types de retour différents. Cela est utile lorsque la fonction peut se comporter différemment en fonction des types d'arguments qu'elle reçoit.

```typescript
// Signatures de surcharge (sans implémentation)
function combine(input1: string, input2: string): string;
function combine(input1: number, input2: number): number;
function combine(input1: string, input2: number): string;
function combine(input1: number, input2: string): string;

// Implémentation de la fonction (doit être compatible avec toutes les surcharges)
function combine(input1: any, input2: any): any {
  if (typeof input1 === 'string' || typeof input2 === 'string') {
    return input1.toString() + input2.toString();
  } else {
    return input1 + input2;
  }
}

let res1 = combine("Hello", "World"); // res1 est de type string
let res2 = combine(10, 20);         // res2 est de type number
let res3 = combine("Age: ", 30);    // res3 est de type string
// let res4 = combine(true, false); // Erreur: Aucune surcharge ne correspond à cet appel.
```
*Problème résolu*: Permet de modéliser des fonctions qui ont des comportements polymorphiques basés sur les types de leurs arguments, tout en conservant une forte sécurité des types. En JavaScript, une fonction unique avec des vérifications de type internes serait utilisée, mais sans la clarté et la vérification de type au moment de la compilation que les surcharges offrent.
*Comment l'utiliser*: Définissez d'abord les signatures de surcharge (sans corps de fonction), puis fournissez une seule implémentation de la fonction. L'implémentation doit avoir une signature compatible avec toutes les surcharges (souvent en utilisant `any` ou des types union larges pour les paramètres et le retour), et doit gérer la logique pour tous les cas de surcharge.
*Pourquoi l'utiliser*: Améliore la clarté de l'API de la fonction en indiquant explicitement les différentes manières dont elle peut être appelée. Permet à TypeScript de fournir une auto-complétion précise et des vérifications d'erreurs pour chaque signature de surcharge.
*Exemple concret*: Une fonction `create` qui peut créer différents types d'objets en fonction des arguments fournis, une fonction `find` qui peut rechercher par ID (nombre) ou par nom (chaîne), ou une fonction `format` qui formate des données différemment selon leur type.
*Erreur fréquente*: L'implémentation de la fonction n'est pas compatible avec toutes les signatures de surcharge, ou tenter d'appeler la fonction avec des arguments qui ne correspondent à aucune des signatures de surcharge définies.
```typescript
// Signature de surcharge
function process(value: string): string;

// Implémentation incompatible
function process(value: number): number { // Erreur: L'implémentation de la surcharge est incorrecte.
  return value * 2;
}
```

En maîtrisant le typage des fonctions, vous pouvez écrire du code TypeScript plus robuste, plus lisible et plus facile à maintenir, en tirant pleinement parti des capacités de vérification de type du langage.




## 5. Classes et Orienté Objet

TypeScript, étant un sur-ensemble de JavaScript, supporte pleinement les concepts de la programmation orientée objet (POO) introduits avec ES6 (classes, héritage) et les étend avec des fonctionnalités supplémentaires comme les modificateurs d'accès et les interfaces. La POO permet d'organiser le code en entités réutilisables (objets) qui encapsulent des données (propriétés) et des comportements (méthodes).

### Classes TypeScript

Les classes en TypeScript sont un modèle pour créer des objets. Elles encapsulent des données pour l'objet et des fonctions qui opèrent sur ces données. La syntaxe est très similaire à celle d'autres langages orientés objet comme Java ou C#.

```typescript
class Greeter {
  greeting: string; // Propriété de la classe

  constructor(message: string) { // Constructeur
    this.greeting = message;
  }

  greet(): string { // Méthode de la classe
    return "Hello, " + this.greeting;
  }
}

let greeter = new Greeter("world");
console.log(greeter.greet()); // Affiche "Hello, world"
```

*Problème résolu*: Fournit une syntaxe plus claire et plus structurée pour la création d'objets et la mise en œuvre de la POO par rapport aux prototypes de JavaScript. Avant les classes ES6, la création d'objets avec des méthodes partagées était plus complexe et moins intuitive. TypeScript ajoute la vérification de type aux classes, garantissant que les propriétés et les méthodes sont utilisées correctement.
*Comment l'utiliser*: Utilisez le mot-clé `class` pour définir une classe. Les propriétés sont déclarées directement dans la classe, et le constructeur est une méthode spéciale `constructor` qui est appelée lors de la création d'une nouvelle instance de la classe. Les méthodes sont des fonctions définies dans la classe.
*Pourquoi l'utiliser*: Les classes sont essentielles pour structurer des applications complexes en modules logiques et réutilisables. Elles facilitent la modélisation du monde réel en termes d'objets et de leurs interactions. Le typage des classes en TypeScript assure que les instances de classe respectent la structure définie, améliorant la sécurité et la maintenabilité.
*Exemple concret*: Modéliser des entités comme `User`, `Product`, `Order` dans une application e-commerce, ou `Car`, `Engine`, `Wheel` dans un simulateur de véhicule.
*Erreur fréquente*: Oublier d'initialiser une propriété dans le constructeur ou de lui donner une valeur par défaut, ce qui peut entraîner une erreur de compilation si le mode strict est activé (`strictPropertyInitialization`).
```typescript
class MyClass {
  myProperty: string; // Erreur: La propriété 'myProperty' n'a pas d'initialiseur et n'est pas assignée de manière définitive dans le constructeur.

  constructor() {
    // this.myProperty = "initial value"; // Correction: Initialiser la propriété ici
  }
}
```

### Modificateurs d'accès (public, private, protected)

TypeScript étend les classes JavaScript avec des modificateurs d'accès qui contrôlent la visibilité des membres (propriétés et méthodes) d'une classe. Ces modificateurs sont `public`, `private` et `protected`.

*   **`public`**: (Par défaut) Les membres `public` sont accessibles de n'importe où, y compris depuis l'extérieur de la classe et depuis les classes dérivées.
    ```typescript
    class Animal {
      public name: string;

      constructor(theName: string) {
        this.name = theName;
      }

      public move(distanceInMeters: number) {
        console.log(`${this.name} moved ${distanceInMeters}m.`);
      }
    }

    let cat = new Animal("Cat");
    console.log(cat.name); // Accessible
    cat.move(10); // Accessible
    ```

*   **`private`**: Les membres `private` ne sont accessibles qu'à l'intérieur de la classe où ils sont définis. Ils ne sont pas accessibles depuis les instances de la classe ni depuis les classes dérivées.
    ```typescript
    class Person {
      private secret: string;

      constructor(theSecret: string) {
        this.secret = theSecret;
      }

      public revealSecret() {
        console.log(this.secret); // Accessible à l'intérieur de la classe
      }
    }

    let person = new Person("My hidden secret");
    // console.log(person.secret); // Erreur: La propriété 'secret' est privée et n'est accessible qu'à l'intérieur de la classe 'Person'.
    person.revealSecret();
    ```

*   **`protected`**: Les membres `protected` sont accessibles à l'intérieur de la classe où ils sont définis et dans les classes dérivées (sous-classes). Ils ne sont pas accessibles depuis l'extérieur de la classe ou de ses instances.
    ```typescript
    class Vehicle {
      protected speed: number;

      constructor(speed: number) {
        this.speed = speed;
      }

      protected accelerate(amount: number) {
        this.speed += amount;
      }
    }

    class Car extends Vehicle {
      constructor(speed: number) {
        super(speed);
      }

      drive() {
        this.accelerate(50); // Accessible dans la classe dérivée
        console.log(`Car is driving at ${this.speed} km/h.`);
      }
    }

    let myCar = new Car(0);
    myCar.drive();
    // myCar.accelerate(10); // Erreur: La propriété 'accelerate' est protégée et n'est accessible qu'à l'intérieur de la classe 'Vehicle' et de ses sous-classes.
    ```

*Problème résolu*: Permet d'appliquer le principe d'encapsulation en POO, qui consiste à masquer les détails d'implémentation internes d'une classe et à exposer uniquement une interface publique. Cela rend le code plus modulaire, plus facile à comprendre et moins sujet aux erreurs car les parties internes ne peuvent pas être modifiées accidentellement de l'extérieur.
*Comment l'utiliser*: Placez le mot-clé `public`, `private` ou `protected` avant la déclaration d'une propriété ou d'une méthode dans une classe.
*Pourquoi l'utiliser*: Pour contrôler l'accès aux membres de la classe, ce qui est crucial pour la conception de systèmes robustes et maintenables. `private` est utilisé pour les détails d'implémentation internes, `protected` pour les membres destinés à être utilisés par les sous-classes, et `public` pour l'interface exposée de la classe.
*Exemple concret*: Dans une classe `BankAccount`, le solde (`balance`) pourrait être `private` et accessible uniquement via des méthodes `deposit` et `withdraw` (publiques). Une méthode interne de calcul d'intérêts pourrait être `protected` si elle est destinée à être réutilisée par des sous-classes comme `SavingsAccount`.
*Erreur fréquente*: Tenter d'accéder à un membre `private` ou `protected` depuis un contexte non autorisé. TypeScript signalera une erreur de compilation.

### Héritage et polymorphisme

L'héritage est un mécanisme par lequel une classe (sous-classe ou classe dérivée) peut hériter des propriétés et des méthodes d'une autre classe (super-classe ou classe de base). Le polymorphisme permet à des objets de différentes classes d'être traités comme des objets d'une classe commune.

```typescript
class Shape {
  constructor(public color: string) {}

  getArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  constructor(color: string, public radius: number) {
    super(color); // Appelle le constructeur de la classe de base
  }

  override getArea(): number { // Utilisation de 'override' pour indiquer une surcharge
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(color: string, public width: number, public height: number) {
    super(color);
  }

  override getArea(): number {
    return this.width * this.height;
  }
}

let circle: Shape = new Circle("red", 5);
let rectangle: Shape = new Rectangle("blue", 10, 20);

console.log(circle.getArea());    // Affiche l'aire du cercle
console.log(rectangle.getArea()); // Affiche l'aire du rectangle

function printArea(shape: Shape) {
  console.log(`Area: ${shape.getArea()}`);
}

printArea(circle); // Polymorphisme: Circle est traité comme Shape
printArea(rectangle); // Polymorphisme: Rectangle est traité comme Shape
```

*Problème résolu*: Permet la réutilisation du code et la création de hiérarchies de classes. Au lieu de dupliquer des propriétés et des méthodes communes, les sous-classes peuvent simplement hériter de la classe de base. Le polymorphisme permet d'écrire du code plus générique qui peut opérer sur des objets de types différents mais liés, améliorant la flexibilité et la maintenabilité.
*Comment l'utiliser*: Utilisez le mot-clé `extends` pour qu'une classe hérite d'une autre. Dans le constructeur de la sous-classe, vous devez appeler `super()` pour invoquer le constructeur de la classe de base. Utilisez le mot-clé `override` (introduit en TypeScript 4.3) pour marquer explicitement les méthodes qui surchargent une méthode de la classe de base, ce qui aide à détecter les erreurs de frappe ou les incompatibilités de signature.
*Pourquoi l'utiliser*: L'héritage favorise le principe DRY (Don't Repeat Yourself) et la réutilisabilité du code. Le polymorphisme est fondamental pour la conception de systèmes flexibles et extensibles, où de nouveaux types peuvent être ajoutés sans modifier le code existant qui opère sur l'interface commune.
*Exemple concret*: Une classe `Animal` avec des sous-classes `Dog`, `Cat`, `Bird`. Une classe `PaymentMethod` avec des sous-classes `CreditCard`, `PayPal`, `BankTransfer`. Une classe `Logger` avec des sous-classes `ConsoleLogger`, `FileLogger`, `DatabaseLogger`.
*Erreur fréquente*: Oublier d'appeler `super()` dans le constructeur d'une sous-classe, ou tenter de surcharger une méthode avec une signature incompatible sans utiliser `override` (ce qui peut masquer des erreurs).
```typescript
class Base {
  method(): void {}
}

class Derived extends Base {
  // method(arg: number): void {} // Erreur si 'override' est utilisé et la signature est différente
}
```

### Classes abstraites

Les classes abstraites sont des classes qui ne peuvent pas être instanciées directement. Elles sont conçues pour être héritées par d'autres classes et peuvent contenir des méthodes abstraites (sans implémentation) qui doivent être implémentées par les classes dérivées non abstraites.

```typescript
abstract class Department {
  constructor(public name: string) {}

  printName(): void {
    console.log("Department name: " + this.name);
  }

  abstract printMeeting(): void; // Doit être implémentée dans les classes dérivées
}

class AccountingDepartment extends Department {
  constructor() {
    super("Accounting and Auditing"); // Appelle le constructeur de la classe de base
  }

  printMeeting(): void {
    console.log("The Accounting Department meets each Monday at 10am.");
  }

  generateReports(): void {
    console.log("Generating accounting reports...");
  }
}

// let department = new Department("Finance"); // Erreur: Impossible de créer une instance d'une classe abstraite.

let accounting = new AccountingDepartment();
accounting.printName();
accounting.printMeeting();
accounting.generateReports();
```

*Problème résolu*: Permet de définir des contrats et des comportements communs pour un ensemble de classes liées, tout en laissant l'implémentation spécifique de certaines méthodes aux sous-classes. Cela force les développeurs à implémenter des méthodes essentielles, garantissant ainsi que toutes les classes dérivées respectent un certain ensemble de fonctionnalités.
*Comment l'utiliser*: Utilisez le mot-clé `abstract` devant `class` pour déclarer une classe abstraite. Utilisez `abstract` devant une méthode pour déclarer une méthode abstraite (sans corps). Les classes dérivées non abstraites doivent implémenter toutes les méthodes abstraites de leur classe de base abstraite.
*Pourquoi l'utiliser*: Idéal pour définir des architectures de base où certaines parties de l'implémentation sont génériques et d'autres sont spécifiques à chaque type concret. Favorise la conception de systèmes extensibles et mainteables en imposant une structure.
*Exemple concret*: Une classe abstraite `DataSource` avec des méthodes abstraites `connect()`, `readData()`, `writeData()`. Des classes concrètes comme `DatabaseDataSource`, `ApiDataSource`, `FileDataSource` implémenteraient ces méthodes de manière spécifique.
*Erreur fréquente*: Tenter d'instancier une classe abstraite, ou oublier d'implémenter une méthode abstraite dans une classe dérivée non abstraite.
```typescript
abstract class BaseClass {
  abstract doSomething(): void;
}

class ConcreteClass extends BaseClass {
  // Erreur: La classe 'ConcreteClass' implémente incorrectement la classe abstraite 'BaseClass'.
  // La propriété 'doSomething' est manquante dans le type 'ConcreteClass'.
}

// Correction:
class CorrectConcreteClass extends BaseClass {
  doSomething(): void {
    console.log("Doing something...");
  }
}
```

### Décorateurs

Les décorateurs sont une fonctionnalité expérimentale de TypeScript (proposée pour ECMAScript) qui permet d'ajouter des annotations et une méta-programmation à des classes, des méthodes, des accesseurs, des propriétés ou des paramètres. Ils sont utilisés pour modifier ou étendre le comportement de ces éléments au moment de la conception.

```typescript
// Décorateur de méthode simple
function logMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Calling method ${propertyKey} with arguments: ${JSON.stringify(args)}`);
    const result = originalMethod.apply(this, args);
    console.log(`Method ${propertyKey} returned: ${JSON.stringify(result)}`);
    return result;
  };

  return descriptor;
}

class Calculator {
  @logMethod
  add(a: number, b: number): number {
    return a + b;
  }
}

let calc = new Calculator();
calc.add(2, 3); // Affiche les logs du décorateur
```

Pour utiliser les décorateurs, vous devez activer l'option `experimentalDecorators` dans votre `tsconfig.json`:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true // Souvent utilisé avec des frameworks comme Angular
  }
}
```

*Problème résolu*: Fournit un moyen déclaratif et réutilisable d'ajouter des fonctionnalités transversales (logging, validation, authentification, etc.) à des classes ou à leurs membres sans modifier leur code source directement. Cela réduit la duplication de code et améliore la modularité.
*Comment l'utiliser*: Un décorateur est une fonction qui est préfixée par `@` et placée juste avant la déclaration de la classe, de la méthode, de la propriété, de l'accesseur ou du paramètre qu'il décore. La fonction décoratrice reçoit des arguments spécifiques en fonction de ce qu'elle décore (par exemple, la cible, le nom de la propriété, le descripteur de propriété pour une méthode).
*Pourquoi l'utiliser*: Les décorateurs sont largement utilisés dans des frameworks comme Angular pour la configuration des composants, la gestion des dépendances, et la définition de métadonnées. Ils permettent une approche plus propre et plus déclarative pour ajouter des comportements complexes. Ils sont également utiles pour la création de bibliothèques et de frameworks personnalisés.
*Exemple concret*: Un décorateur `@validate` pour valider les arguments d'une méthode, un décorateur `@authorize` pour vérifier les permissions avant d'exécuter une méthode, ou un décorateur `@observable` pour rendre une propriété réactive.
*Erreur fréquente*: Oublier d'activer `experimentalDecorators` dans `tsconfig.json`, ou mal comprendre les arguments passés à la fonction décoratrice pour chaque type de cible.

En utilisant les classes et les fonctionnalités orientées objet de TypeScript, vous pouvez construire des applications plus structurées, modulaires et faciles à maintenir, en tirant parti des principes de la POO et de la sécurité des types de TypeScript.




## 6. Modules et Namespaces

En JavaScript, et par extension en TypeScript, les modules sont un moyen d'organiser le code en unités logiques et réutilisables. Ils permettent d'encapsuler le code, d'éviter les collisions de noms dans l'espace global et de gérer les dépendances de manière propre. TypeScript supporte les modules JavaScript modernes (ES Modules) et a également son propre concept de "Namespaces" pour organiser le code dans des contextes plus anciens ou spécifiques.

### Import/Export ES6

Les modules ES6 (ECMAScript 2015) sont la manière standard et recommandée d'organiser le code en JavaScript et TypeScript. Ils utilisent les mots-clés `import` et `export`.

#### Exportation

Vous pouvez exporter des variables, des fonctions, des classes, des interfaces ou des types depuis un module pour les rendre disponibles à d'autres modules.

*   **Exportations nommées**: Exportez des membres spécifiques par leur nom.
    ```typescript
    // math.ts
    export const PI = 3.14159;

    export function add(x: number, y: number): number {
      return x + y;
    }

    export class Calculator {
      multiply(x: number, y: number): number {
        return x * y;
      }
    }

    export interface Point {
      x: number;
      y: number;
    }
    ```

*   **Exportation par défaut**: Un module peut avoir une seule exportation par défaut. C'est souvent utilisé pour exporter la fonctionnalité principale d'un module.
    ```typescript
    // logger.ts
    class Logger {
      log(message: string) {
        console.log(`[LOG]: ${message}`);
      }
    }

    export default Logger;
    ```

*Problème résolu*: Évite les collisions de noms dans l'espace global en encapsulant le code dans des modules. Facilite la gestion des dépendances et la réutilisabilité du code. En JavaScript avant ES6, les développeurs devaient utiliser des IIFE (Immediately Invoked Function Expressions) ou des bibliothèques comme CommonJS/AMD pour simuler des modules, ce qui était moins intuitif et moins standardisé.
*Comment l'utiliser*: Utilisez le mot-clé `export` devant la déclaration de ce que vous voulez rendre disponible. Pour l'exportation par défaut, utilisez `export default`.
*Pourquoi l'utiliser*: Les modules ES6 sont la norme moderne pour l'organisation du code. Ils améliorent la modularité, la lisibilité et la maintenabilité des applications. Le typage de TypeScript s'intègre parfaitement avec ce système, permettant de vérifier les types des membres importés/exportés.
*Exemple concret*: Organiser une application web en modules pour les composants UI, les services API, les utilitaires, etc. Une bibliothèque de fonctions mathématiques peut exporter `add`, `subtract`, `multiply`.
*Erreur fréquente*: Tenter d'avoir plusieurs exportations par défaut dans un même fichier, ou oublier d'exporter un membre que vous souhaitez utiliser ailleurs.
```typescript
// Erreur: Un module ne peut avoir qu'une seule exportation par défaut.
export default function funcA() {}
export default function funcB() {}
```

#### Importation

Vous pouvez importer des membres exportés depuis d'autres modules.

*   **Importations nommées**: Importez des membres spécifiques par leur nom, éventuellement avec un alias.
    ```typescript
    // main.ts
    import { PI, add, Calculator } from './math';
    import { add as sum } from './math'; // Avec un alias

    console.log(PI);
    console.log(add(2, 3));
    const calc = new Calculator();
    console.log(calc.multiply(4, 5));
    console.log(sum(1, 1));
    ```

*   **Importation par défaut**: Importez l'exportation par défaut d'un module. Vous pouvez lui donner n'importe quel nom lors de l'importation.
    ```typescript
    // app.ts
    import MyLogger from './logger'; // MyLogger est le nom que nous donnons à l'exportation par défaut

    const logger = new MyLogger();
    logger.log("Application started.");
    ```

*   **Importation de tout le module**: Importez tous les membres exportés d'un module sous un seul objet.
    ```typescript
    // utils.ts
    import * as MathUtils from './math';

    console.log(MathUtils.PI);
    console.log(MathUtils.add(5, 6));
    ```

*   **Importation de type**: Pour importer uniquement des types (interfaces, types alias, etc.) sans importer de code JavaScript à l'exécution, vous pouvez utiliser `import type` (introduit en TypeScript 3.8). Cela est utile pour les bundlers qui peuvent alors optimiser le code en supprimant ces importations.
    ```typescript
    // user-service.ts
    import type { User } from './types'; // Importe seulement le type User

    function createUser(user: User) {
      // ...
    }
    ```

*Problème résolu*: Permet de réutiliser le code défini dans d'autres fichiers de manière sécurisée et organisée. Le système de modules gère les dépendances, s'assurant que le code est chargé dans le bon ordre. `import type` résout le problème des importations qui ne sont nécessaires qu'au moment de la compilation pour la vérification de type, mais qui pourraient autrement ajouter du code inutile au bundle final.
*Comment l'utiliser*: Utilisez le mot-clé `import` suivi des membres que vous souhaitez importer (entre accolades pour les exportations nommées, directement pour l'exportation par défaut) et le chemin du module.
*Pourquoi l'utiliser*: Facilite la composition d'applications à partir de petits modules gérables. Améliore la maintenabilité et la testabilité du code. `import type` est une bonne pratique pour les projets de grande envergure afin d'optimiser la taille du bundle final.
*Exemple concret*: Importer des composants React, des fonctions utilitaires, des modèles de données ou des services dans différentes parties de l'application.
*Erreur fréquente*: Chemin d'importation incorrect (relatif ou absolu), nom d'importation incorrect (par exemple, tenter d'importer une exportation par défaut comme une exportation nommée), ou oublier l'extension `.js` dans les chemins d'importation pour les environnements qui l'exigent (comme Node.js avec les modules ES6 sans bundler).
```typescript
// Erreur: Le module './non-existent-file' est introuvable.
import { someFunction } from './non-existent-file';

// Erreur: Le module './math' n'a pas d'exportation par défaut.
import DefaultAdd from './math';
```

### Namespaces TypeScript

Les Namespaces (anciennement appelés "Internal Modules") sont une fonctionnalité spécifique à TypeScript qui permet d'organiser le code dans un espace de noms global. Ils sont principalement utilisés pour regrouper des fonctionnalités liées dans une portée globale, évitant ainsi les collisions de noms. Cependant, avec l'avènement des modules ES6, les namespaces sont moins couramment utilisés, surtout dans les applications modernes qui ciblent les navigateurs ou Node.js.

```typescript
// validation.ts
namespace Validation {
  export interface StringValidator {
    isAcceptable(s: string): boolean;
  }

  const lettersRegexp = /^[A-Za-z]+$/;
  const numberRegexp = /^[0-9]+$/;

  export class LettersOnlyValidator implements StringValidator {
    isAcceptable(s: string) {
      return lettersRegexp.test(s);
    }
  }

  export class ZipCodeValidator implements StringValidator {
    isAcceptable(s: string) {
      return s.length === 5 && numberRegexp.test(s);
    }
  }
}

// app.ts
/// <reference path="validation.ts" />
let strings = ["Hello", "98052", "101"];

let validators: { [s: string]: Validation.StringValidator; } = {};
validators["ZIP code"] = new Validation.ZipCodeValidator();
validators["Letters only"] = new Validation.LettersOnlyValidator();

for (let s of strings) {
  for (let name in validators) {
    console.log(`"${s}" - ${validators[name].isAcceptable(s) ? "matches" : "does not match"} ${name}`);
  }
}
```

*Problème résolu*: Fournit un moyen d'organiser le code dans un espace de noms global pour éviter les conflits de noms, en particulier dans les applications qui ne peuvent pas utiliser les modules ES6 (par exemple, les anciens navigateurs sans bundler) ou pour les bibliothèques qui doivent exposer une API globale. Ils sont également utiles pour regrouper des définitions de types qui sont étroitement liées.
*Comment l'utiliser*: Utilisez le mot-clé `namespace` pour définir un bloc de code. Les membres que vous souhaitez exposer à l'extérieur du namespace doivent être préfixés par `export`. Pour utiliser un namespace dans un autre fichier, vous devez inclure une directive de référence (`/// <reference path="..." />`) ou compiler tous les fichiers ensemble.
*Pourquoi l'utiliser*: Moins pertinents pour le développement web moderne avec les bundlers et les modules ES6. Cependant, ils peuvent être utiles pour les projets hérités, les bibliothèques qui doivent être exposées globalement, ou pour organiser des définitions de types complexes qui ne sont pas destinées à être des modules séparés.
*Exemple concret*: Une bibliothèque utilitaire qui expose des fonctions sous un namespace unique (par exemple, `MyLib.Utils.formatDate()`).
*Erreur fréquente*: Oublier le mot-clé `export` pour les membres que vous souhaitez rendre accessibles en dehors du namespace, ou ne pas inclure la directive de référence ou compiler tous les fichiers du namespace ensemble.

### Module Resolution

La résolution de module est le processus par lequel le compilateur TypeScript (et les environnements d'exécution JavaScript) détermine l'emplacement d'un module importé. TypeScript offre plusieurs stratégies de résolution de module, les plus courantes étant `Node` et `Classic`.

La stratégie de résolution est configurée dans `tsconfig.json` via l'option `moduleResolution`.

*   **`moduleResolution: 


`Node`**: Simule la stratégie de résolution de module de Node.js, qui recherche les modules dans `node_modules` et gère les chemins relatifs et absolus. C'est la stratégie la plus courante pour les projets Node.js et les applications front-end utilisant des bundlers.
*   **`moduleResolution: `Classic`**: Une stratégie plus simple, principalement pour la compatibilité avec les anciens projets TypeScript qui n'utilisaient pas de bundlers ou Node.js.

*Problème résolu*: Assure que le compilateur TypeScript peut trouver les fichiers source des modules importés, ce qui est essentiel pour la vérification de type et la compilation. Une résolution de module correcte est cruciale pour que votre projet se compile sans erreur.
*Comment l'utiliser*: Configurez l'option `moduleResolution` dans votre `tsconfig.json` en fonction de votre environnement de développement. Pour la plupart des projets modernes, `"node"` est le choix approprié.
*Pourquoi l'utiliser*: Une configuration correcte de la résolution de module est fondamentale pour que TypeScript puisse comprendre la structure de votre projet et les dépendances entre les fichiers. Cela permet une vérification de type précise et une compilation réussie.
*Exemple concret*: Un projet Node.js ou une application React/Angular/Vue.js qui utilise des modules npm et des fichiers locaux.
*Erreur fréquente*: Erreurs de compilation comme `Cannot find module '...'` ou `Could not find a declaration file for module '...'`. Cela indique souvent un problème de résolution de module ou un fichier de déclaration manquant.

### Declaration Files (.d.ts)

Les fichiers de déclaration TypeScript (`.d.ts`) sont des fichiers qui décrivent la forme des bibliothèques JavaScript existantes afin que TypeScript puisse les comprendre et les typer. Ils ne contiennent pas de code exécutable, seulement des déclarations de types.

```typescript
// my-library.d.ts (exemple de fichier de déclaration pour une bibliothèque JS)
declare module "my-library" {
  export function doSomething(arg: string): number;
  export interface Options {
    debug: boolean;
    timeout: number;
  }
}

// app.ts (utilisation de la bibliothèque JS avec les types)
import { doSomething, Options } from "my-library";

let result = doSomething("test"); // TypeScript connaît la signature de doSomething
let config: Options = { debug: true, timeout: 1000 };
```

*Problème résolu*: Permet à TypeScript de fournir une vérification de type et une auto-complétion pour les bibliothèques JavaScript qui n'ont pas été écrites en TypeScript. Sans ces fichiers, TypeScript traiterait les bibliothèques JavaScript comme du code `any`, perdant ainsi tous les avantages du typage statique.
*Comment l'utiliser*: Pour la plupart des bibliothèques populaires, les fichiers `.d.ts` sont disponibles via le package `@types/` sur npm (par exemple, `@types/react`, `@types/lodash`). Vous les installez comme des dépendances de développement (`npm install --save-dev @types/lodash`). Pour les bibliothèques personnalisées ou non typées, vous devrez peut-être écrire vos propres fichiers `.d.ts`.
*Pourquoi l'utiliser*: Indispensable pour intégrer des bibliothèques JavaScript existantes dans un projet TypeScript de manière sécurisée. Ils comblent le fossé entre le monde typé de TypeScript et le monde dynamique de JavaScript.
*Exemple concret*: Utiliser jQuery, Lodash, React, ou toute autre bibliothèque JavaScript populaire dans un projet TypeScript.
*Erreur fréquente*: Oublier d'installer le package `@types/` correspondant pour une bibliothèque JavaScript, ce qui entraîne des erreurs de type ou l'absence d'auto-complétion pour cette bibliothèque.
```typescript
// Si @types/lodash n'est pas installé:
import _ from "lodash";
_.map([], () => {}); // Erreur: La propriété 'map' n'existe pas sur le type 'typeof import("lodash")'.
```

La maîtrise des modules et des namespaces est cruciale pour structurer des applications TypeScript de manière efficace, en garantissant la modularité, la réutilisabilité et la sécurité des types à travers l'ensemble de votre codebase.




## 7. Gestion d'Erreurs et Debugging

La gestion des erreurs et le débogage sont des aspects cruciaux du développement logiciel. TypeScript, grâce à son système de typage statique, aide à prévenir de nombreuses erreurs avant même l'exécution. Cependant, certaines erreurs ne peuvent être détectées qu'à l'exécution, et le débogage reste une compétence essentielle. Cette section aborde les erreurs de compilation courantes en TypeScript, les techniques de débogage, l'importance du mode strict, et l'utilisation de linters comme ESLint.

### Erreurs de compilation courantes

Les erreurs de compilation sont les avertissements ou les messages d'erreur que le compilateur TypeScript (`tsc`) génère lorsqu'il détecte des problèmes dans votre code qui violent les règles de typage ou la syntaxe. Comprendre ces erreurs est la première étape pour les résoudre.

1.  **`TS2304: Cannot find name '...'`**: Cette erreur signifie que TypeScript ne peut pas trouver la déclaration d'une variable, d'une fonction ou d'une classe que vous utilisez. Cela peut être dû à :
    *   Une faute de frappe dans le nom.
    *   L'oubli d'importer un module.
    *   Une variable non déclarée.
    *   Un fichier de déclaration (`.d.ts`) manquant pour une bibliothèque JavaScript.
    *Exemple d'erreur*:
    ```typescript
    // my-file.ts
    console.log(myVariable); // Erreur: Cannot find name 'myVariable'.
    ```
    *Comment l'éviter/résoudre*:
    *   Vérifiez l'orthographe.
    *   Assurez-vous que toutes les variables sont déclarées (`let`, `const`, `var`).
    *   Importez les modules nécessaires (`import { ... } from '...'`).
    *   Pour les bibliothèques JavaScript, installez les types correspondants (`npm install --save-dev @types/library-name`).

2.  **`TS2322: Type 'A' is not assignable to type 'B'.`**: C'est l'une des erreurs les plus fréquentes et les plus fondamentales en TypeScript. Elle indique que vous essayez d'assigner une valeur d'un type à une variable ou un paramètre qui attend un type différent.
    *Exemple d'erreur*:
    ```typescript
    let age: number = "trente"; // Erreur: Type 'string' is not assignable to type 'number'.
    ```
    *Comment l'éviter/résoudre*:
    *   Assurez-vous que le type de la valeur que vous assignez correspond au type déclaré de la variable.
    *   Utilisez des conversions de type explicites si vous êtes sûr de la conversion (`as Type` ou `<Type>value`).
    *   Vérifiez les types des paramètres de fonction et des valeurs de retour.
    *   Utilisez des types union (`string | number`) si une variable peut légitimement contenir plusieurs types.

3.  **`TS2339: Property '...' does not exist on type '...'`**: Cette erreur se produit lorsque vous essayez d'accéder à une propriété qui n'est pas définie sur le type de l'objet.
    *Exemple d'erreur*:
    ```typescript
    interface User {
      name: string;
    }

    let user: User = { name: "Alice" };
    console.log(user.email); // Erreur: Property 'email' does not exist on type 'User'.
    ```
    *Comment l'éviter/résoudre*:
    *   Vérifiez l'orthographe de la propriété.
    *   Assurez-vous que l'interface ou le type de l'objet inclut la propriété à laquelle vous essayez d'accéder.
    *   Utilisez des propriétés optionnelles (`propertyName?: Type`) si la propriété n'est pas toujours présente.
    *   Utilisez des gardes de type (`if ('propertyName' in object)`) ou l'opérateur de chaînage optionnel (`?.`) pour accéder aux propriétés potentiellement nulles ou indéfinies.

4.  **`TS2532: Object is possibly 'null' or 'undefined'.`**: Cette erreur est très courante lorsque `strictNullChecks` est activé dans `tsconfig.json`. Elle vous avertit que vous essayez d'utiliser une variable qui pourrait être `null` ou `undefined` sans vérifier sa présence.
    *Exemple d'erreur*:
    ```typescript
    function greet(name: string | null) {
      console.log(name.toUpperCase()); // Erreur: Object is possibly 'null'.
    }
    ```
    *Comment l'éviter/résoudre*:
    *   Utilisez des gardes de type (`if (name !== null)`) pour affiner le type.
    *   Utilisez l'opérateur de chaînage optionnel (`?.`) pour les accès aux propriétés (`name?.toUpperCase()`).
    *   Utilisez l'opérateur d'assertion non-null (`!`) si vous êtes absolument certain que la valeur ne sera pas `null` ou `undefined` à ce point (`name!.toUpperCase()`). À utiliser avec prudence.

5.  **`TS2769: No overload matches this call.`**: Cette erreur se produit lorsque vous appelez une fonction surchargée avec des arguments qui ne correspondent à aucune des signatures de surcharge définies.
    *Exemple d'erreur*:
    ```typescript
    function process(value: string): string;
    function process(value: number): number;
    function process(value: any): any {
      if (typeof value === 'string') return value.toUpperCase();
      return value * 2;
    }

    process(true); // Erreur: No overload matches this call.
    ```
    *Comment l'éviter/résoudre*:
    *   Vérifiez les signatures de surcharge de la fonction et assurez-vous que les arguments que vous passez correspondent à l'une d'entre elles.
    *   Si la fonction doit accepter plus de types, ajoutez une nouvelle signature de surcharge ou modifiez les signatures existantes.

### Techniques de debugging

Malgré la vérification de type de TypeScript, des erreurs logiques ou des problèmes inattendus peuvent survenir à l'exécution. Le débogage est alors essentiel.

1.  **`console.log()`**: La méthode la plus simple et la plus courante. Insérez des instructions `console.log()` pour afficher les valeurs des variables à différents points de votre code. C'est rapide, mais peut devenir fastidieux pour des problèmes complexes.
    ```typescript
    function calculate(a: number, b: number) {
      let sum = a + b;
      console.log('Sum:', sum); // Debugging avec console.log
      return sum * 2;
    }
    ```

2.  **Points d'arrêt (Breakpoints)**: La méthode la plus efficace pour le débogage. Les éditeurs de code modernes (comme VS Code) et les navigateurs (outils de développement) permettent de définir des points d'arrêt. Lorsque l'exécution du code atteint un point d'arrêt, elle est suspendue, vous permettant d'inspecter l'état des variables, d'exécuter le code pas à pas, et de suivre le flux d'exécution.
    *   **Dans VS Code**: Ouvrez votre fichier TypeScript, cliquez sur la gouttière à gauche du numéro de ligne pour définir un point d'arrêt. Lancez votre application en mode débogage (souvent via `F5` ou l'icône de débogage dans la barre latérale).
    *   **Dans les navigateurs**: Ouvrez les outils de développement (F12), allez dans l'onglet 

`Sources` ou `Debugger`, naviguez vers votre fichier TypeScript (ou le fichier JavaScript transpilé), et cliquez sur le numéro de ligne pour définir un point d'arrêt.

3.  **Source Maps**: Pour déboguer du code TypeScript directement dans le navigateur ou Node.js, vous avez besoin de "source maps". Les source maps sont des fichiers (`.js.map`) qui mappent le code JavaScript transpilé vers le code TypeScript original. Assurez-vous que l'option `sourceMap: true` est activée dans votre `tsconfig.json`.
    ```json
    {
      "compilerOptions": {
        "sourceMap": true,
        // ...
      }
    }
    ```

### Strict mode et ses avantages

Le mode strict de TypeScript est un ensemble de vérifications de type strictes qui, lorsqu'elles sont activées, aident à écrire un code plus robuste et à détecter un plus grand nombre d'erreurs potentielles au moment de la compilation. Il est fortement recommandé d'activer le mode strict pour tous les nouveaux projets TypeScript.

Vous pouvez activer le mode strict en définissant `"strict": true` dans votre `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    // ...
  }
}
```

L'activation de `strict: true` active les options de vérification de type suivantes (entre autres) :

*   **`noImplicitAny`**: Empêche l'inférence implicite du type `any`. Si TypeScript ne peut pas inférer un type, il vous forcera à le déclarer explicitement. Cela évite d'introduire accidentellement des variables non typées.
    ```typescript
    function greet(name) { // Erreur si noImplicitAny est activé: Le paramètre 'name' a implicitement un type 'any'.
      console.log(`Hello, ${name}`);
    }
    // Correction: function greet(name: string) { ... }
    ```

*   **`strictNullChecks`**: Exige que les variables qui peuvent être `null` ou `undefined` soient explicitement vérifiées avant d'être utilisées. C'est la source de l'erreur `Object is possibly 'null' or 'undefined'.` mentionnée précédemment.

*   **`strictFunctionTypes`**: Assure que les fonctions sont typées de manière contravariante pour les paramètres et covariante pour les valeurs de retour. Cela aide à prévenir les bugs subtils liés à l'assignation de fonctions.

*   **`strictPropertyInitialization`**: Exige que les propriétés de classe non optionnelles soient initialisées dans le constructeur.

*   **`noImplicitReturns`**: Signale une erreur si une fonction ne retourne pas de valeur sur tous les chemins de code.

*   **`noFallthroughCasesInSwitch`**: Signale une erreur si un cas `switch` n'a pas de `break` ou `return` et tombe dans le cas suivant.

*Avantages du mode strict*:
*   **Détection précoce des erreurs**: Capture un plus grand nombre d'erreurs potentielles au moment de la compilation, réduisant les bugs à l'exécution.
*   **Code plus robuste**: Force les développeurs à être plus explicites sur les types et à gérer les cas limites (comme `null`/`undefined`).
*   **Meilleure maintenabilité**: Le code est plus clair et plus prévisible, ce qui facilite la compréhension et la modification.
*   **Amélioration de l'expérience développeur**: L'éditeur de code peut fournir des suggestions plus précises et des avertissements plus utiles.

### Linting avec ESLint

ESLint est un outil d'analyse statique de code qui identifie les problèmes de style, les erreurs potentielles et les mauvaises pratiques dans votre code. Il est hautement configurable et peut être étendu avec des plugins pour supporter TypeScript.

*Problème résolu*: En plus de la vérification de type de TypeScript, ESLint aide à maintenir la cohérence du style de code, à appliquer les meilleures pratiques et à détecter les erreurs qui ne sont pas nécessairement des erreurs de type (par exemple, l'utilisation de variables non utilisées, des boucles infinies potentielles, des problèmes de formatage). Il améliore la qualité globale du code et la collaboration en équipe.
*Comment l'utiliser*:
1.  **Installation**: Installez ESLint et les plugins TypeScript nécessaires :
    ```bash
    npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
    ```
2.  **Configuration**: Créez un fichier `.eslintrc.js` (ou `.json`, `.yaml`) à la racine de votre projet. Voici un exemple de configuration de base :
    ```javascript
    // .eslintrc.js
    module.exports = {
      parser: '@typescript-eslint/parser', // Spécifie le parseur ESLint pour TypeScript
      extends: [
        'eslint:recommended', // Règles recommandées par ESLint
        'plugin:@typescript-eslint/recommended', // Règles recommandées par le plugin TypeScript
        // Ajoutez d'autres configurations si vous utilisez React, Prettier, etc.
      ],
      parserOptions: {
        ecmaVersion: 2020, // Permet l'analyse des fonctionnalités ECMAScript modernes
        sourceType: 'module', // Permet l'utilisation des imports
      },
      rules: {
        // Ajoutez ou surchargez des règles spécifiques ici
        // Par exemple, pour désactiver une règle:
        // '@typescript-eslint/explicit-module-boundary-types': 'off',
      },
    };
    ```
3.  **Exécution**: Exécutez ESLint depuis la ligne de commande :
    ```bash
    npx eslint src/**/*.ts
    ```
    Vous pouvez également intégrer ESLint dans votre éditeur de code (par exemple, l'extension ESLint pour VS Code) pour une détection d'erreurs en temps réel.

*Pourquoi l'utiliser*: Le linting est une étape essentielle dans le pipeline de développement pour garantir la qualité du code. Il aide à attraper les erreurs avant qu'elles n'atteignent la production, applique les conventions de codage et facilite les revues de code. C'est un complément puissant à la vérification de type de TypeScript.
*Exemple concret*: Empêcher l'utilisation de `var` au lieu de `let`/`const`, forcer l'utilisation de `===` au lieu de `==`, ou s'assurer que toutes les fonctions ont des types de retour explicites.
*Erreur fréquente*: Ne pas configurer correctement le parseur ou les plugins TypeScript pour ESLint, ce qui peut entraîner des erreurs d'analyse ou des règles non appliquées.

En combinant la vérification de type rigoureuse de TypeScript (surtout en mode strict) avec les capacités d'analyse statique d'ESLint, vous pouvez créer un environnement de développement qui maximise la détection précoce des erreurs et assure une haute qualité de code.




## 8. TypeScript avec les Frameworks

TypeScript s'intègre parfaitement avec les frameworks JavaScript populaires, offrant une expérience de développement améliorée grâce à la sécurité des types et à l'auto-complétion. Cette section explore comment utiliser TypeScript avec React, Node.js (Express) et Angular.

### 8.1 React + TypeScript

React est une bibliothèque JavaScript pour la construction d'interfaces utilisateur. L'ajout de TypeScript à un projet React apporte une robustesse significative, en particulier pour la gestion des props, de l'état et des événements.

#### Configuration

Pour démarrer un nouveau projet React avec TypeScript, la méthode la plus simple est d'utiliser Create React App (CRA) ou Vite:

*   **Create React App (CRA)**:
    ```bash
    npx create-react-app my-app --template typescript
    # ou avec yarn
    yarn create react-app my-app --template typescript
    ```

*   **Vite (recommandé pour les nouveaux projets)**:
    ```bash
    npm create vite@latest my-react-ts-app -- --template react-ts
    # ou avec yarn
    yarn create vite my-react-ts-app --template react-ts
    # ou avec pnpm
    pnpm create vite my-react-ts-app --template react-ts
    ```

Ces commandes configureront automatiquement votre projet avec les dépendances TypeScript nécessaires (`typescript`, `@types/react`, `@types/react-dom`, etc.) et un `tsconfig.json` approprié.

#### Composants typés

En React, les composants peuvent être des fonctions (Functional Components) ou des classes (Class Components). TypeScript permet de typer leurs props et leur état.

*   **Functional Components (recommandé)**:
    Utilisez `React.FC` (ou `React.FunctionComponent`) pour typer les composants fonctionnels. Vous pouvez définir une interface pour les props.
    ```typescript
    import React from 'react';

    interface WelcomeProps {
      name: string;
      age?: number; // age est optionnel
    }

    const Welcome: React.FC<WelcomeProps> = ({ name, age }) => {
      return (
        <div>
          <h1>Hello, {name}!</h1>
          {age && <p>You are {age} years old.</p>}
        </div>
      );
    };

    export default Welcome;
    ```

*   **Class Components (moins courant aujourd'hui)**:
    Utilisez `React.Component<Props, State>` pour typer les composants de classe.
    ```typescript
    import React, { Component } from 'react';

    interface CounterProps {
      initialCount?: number;
    }

    interface CounterState {
      count: number;
    }

    class Counter extends Component<CounterProps, CounterState> {
      constructor(props: CounterProps) {
        super(props);
        this.state = {
          count: props.initialCount || 0,
        };
      }

      render() {
        return (
          <div>
            <p>Count: {this.state.count}</p>
            <button onClick={() => this.setState({ count: this.state.count + 1 })}>
              Increment
            </button>
          </div>
        );
      }
    }

    export default Counter;
    ```

*Problème résolu*: Assure que les composants reçoivent les props attendues avec les bons types, et que l'état interne du composant est également typé correctement. Cela prévient les erreurs courantes comme l'accès à des props inexistantes ou mal typées, ou la modification de l'état avec des valeurs incompatibles. En JavaScript pur, ces erreurs ne seraient détectées qu'à l'exécution.
*Comment l'utiliser*: Définissez des interfaces pour les props et l'état de vos composants. Utilisez `React.FC<Props>` pour les composants fonctionnels et `React.Component<Props, State>` pour les composants de classe.
*Pourquoi l'utiliser*: Améliore la fiabilité des composants, facilite le refactoring et fournit une meilleure auto-complétion dans l'éditeur de code, ce qui accélère le développement et réduit les bugs.
*Exemple concret*: Un composant `ProductCard` qui attend des props `product: Product` et `onAddToCart: (productId: number) => void`.
*Erreur fréquente*: Oublier de définir une interface pour les props, ou tenter de passer une prop avec un type incorrect.
```typescript
// App.tsx
import Welcome from './Welcome';

function App() {
  return (
    <div className="App">
      <Welcome name={123} /> {/* Erreur: Le type 'number' n'est pas assignable au type 'string'. */}
    </div>
  );
}
```

#### Hooks typés

Les Hooks de React (`useState`, `useEffect`, `useContext`, `useReducer`, `useRef`, `useCallback`, `useMemo`) peuvent également être typés pour une sécurité accrue.

*   **`useState`**:
    TypeScript infère souvent le type, mais vous pouvez le spécifier explicitement.
    ```typescript
    import React, { useState } from 'react';

    function MyComponent() {
      const [count, setCount] = useState<number>(0); // Type explicite
      const [user, setUser] = useState<{ name: string; age: number } | null>(null); // Union type

      return (
        <div>
          <p>Count: {count}</p>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          {user && <p>User: {user.name}</p>}
        </div>
      );
    }
    ```

*   **`useEffect`**:
    N'a généralement pas besoin de typage explicite, car il ne retourne rien.
    ```typescript
    import React, { useEffect, useState } from 'react';

    function DataFetcher() {
      const [data, setData] = useState<string | null>(null);

      useEffect(() => {
        const fetchData = async () => {
          const response = await fetch('/api/data');
          const result = await response.json();
          setData(result.message);
        };
        fetchData();
      }, []);

      return (
        <div>
          {data ? <p>{data}</p> : <p>Loading...</p>}
        </div>
      );
    }
    ```

*   **`useContext`**:
    Nécessite souvent un typage pour le contexte.
    ```typescript
    import React, { createContext, useContext } from 'react';

    interface ThemeContextType {
      theme: 'light' | 'dark';
      toggleTheme: () => void;
    }

    const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

    const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
      const [theme, setTheme] = useState<'light' | 'dark'>('light');
      const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
      };

      return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          {children}
        </ThemeContext.Provider>
      );
    };

    const useTheme = () => {
      const context = useContext(ThemeContext);
      if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
      }
      return context;
    };

    function ThemeButton() {
      const { theme, toggleTheme } = useTheme();
      return (
        <button onClick={toggleTheme}>
          Current theme: {theme}
        </button>
      );
    }
    ```

*   **`useReducer`**:
    Très utile pour typer les actions et l'état.
    ```typescript
    import React, { useReducer } from 'react';

    interface State {
      count: number;
    }

    type Action = { type: 'increment' } | { type: 'decrement' };

    function reducer(state: State, action: Action): State {
      switch (action.type) {
        case 'increment':
          return { count: state.count + 1 };
        case 'decrement':
          return { count: state.count - 1 };
        default:
          return state;
      }
    }

    function CounterWithReducer() {
      const [state, dispatch] = useReducer(reducer, { count: 0 });

      return (
        <div>
          <p>Count: {state.count}</p>
          <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
          <button onClick={() => dispatch({ type: 'decrement' })}>Decrement</button>
        </div>
      );
    }
    ```

*Problème résolu*: Assure la cohérence des types pour l'état géré par les hooks, les valeurs de contexte et les actions de `useReducer`. Cela réduit les erreurs liées à des types de données inattendus ou à des actions mal formées.
*Comment l'utiliser*: Spécifiez les types génériques pour les hooks (`useState<Type>`, `useContext<Type>`, `useReducer<Reducer, InitialState>`). Pour `useReducer`, définissez des types union pour les actions.
*Pourquoi l'utiliser*: Améliore la sécurité des types dans les logiques complexes des composants, facilite le débogage et rend le code plus prévisible.
*Exemple concret*: Gérer l'état d'un formulaire avec `useState` où chaque champ a un type spécifique, ou un panier d'achat avec `useReducer` où les actions sont clairement typées.
*Erreur fréquente*: Oublier de typer le contexte ou le reducer, ce qui peut entraîner des erreurs de type lors de l'utilisation des valeurs ou de l'envoi des actions.

### 8.2 Node.js + TypeScript

TypeScript est un excellent choix pour le développement back-end avec Node.js, apportant la sécurité des types aux APIs, aux bases de données et à la logique métier.

#### Configuration serveur

Pour un projet Node.js avec TypeScript, vous aurez besoin de `typescript` et des types Node.js (`@types/node`).

1.  **Initialisation du projet**:
    ```bash
    mkdir my-node-ts-app
    cd my-node-ts-app
    npm init -y
    npm install --save-dev typescript @types/node
    npx tsc --init
    ```
2.  **`tsconfig.json`**: Configurez votre `tsconfig.json` pour cibler Node.js. Les options clés sont `target`, `module`, `outDir`, `rootDir`, et `strict`.
    ```json
    {
      "compilerOptions": {
        "target": "ES2020",
        "module": "CommonJS",
        "outDir": "./dist",
        "rootDir": "./src",
        "strict": true,
        "esModuleInterop": true,
        "forceConsistentCasingInFileNames": true,
        "skipLibCheck": true
      },
      "include": [
        "src/**/*.ts"
      ],
      "exclude": [
        "node_modules"
      ]
    }
    ```
3.  **Scripts NPM**: Ajoutez des scripts pour compiler et exécuter votre application dans `package.json`.
    ```json
    {
      "name": "my-node-ts-app",
      "version": "1.0.0",
      "description": "",
      "main": "dist/index.js",
      "scripts": {
        "build": "tsc",
        "start": "node dist/index.js",
        "dev": "nodemon --exec ts-node src/index.ts"
      },
      "keywords": [],
      "author": "",
      "license": "ISC",
      "devDependencies": {
        "@types/node": "^20.x.x",
        "typescript": "^5.x.x",
        "nodemon": "^3.x.x",
        "ts-node": "^10.x.x"
      }
    }
    ```
    *Note*: `nodemon` et `ts-node` sont utiles pour le développement, permettant un rechargement automatique du serveur lors des modifications de fichiers.

#### Express avec TypeScript

Express est un framework web minimaliste pour Node.js. L'utilisation de TypeScript avec Express implique de typer les objets `Request`, `Response` et `NextFunction`.

1.  **Installation d'Express et de ses types**:
    ```bash
    npm install express
    npm install --save-dev @types/express
    ```
2.  **Exemple de serveur Express typé** (`src/index.ts`):
    ```typescript
    import express, { Request, Response, NextFunction } from 'express';

    const app = express();
    const port = 3000;

    // Middleware pour parser le JSON dans le corps des requêtes
    app.use(express.json());

    // Définition d'une interface pour les données utilisateur
    interface User {
      id: number;
      name: string;
      email: string;
    }

    // Données simulées
    let users: User[] = [
      { id: 1, name: 'Alice', email: 'alice@example.com' },
      { id: 2, name: 'Bob', email: 'bob@example.com' },
    ];

    // Route GET pour récupérer tous les utilisateurs
    app.get('/users', (req: Request, res: Response) => {
      res.json(users);
    });

    // Route GET pour récupérer un utilisateur par ID
    app.get('/users/:id', (req: Request, res: Response) => {
      const userId = parseInt(req.params.id);
      const user = users.find(u => u.id === userId);
      if (user) {
        res.json(user);
      } else {
        res.status(404).send('User not found');
      }
    });

    // Route POST pour créer un nouvel utilisateur
    app.post('/users', (req: Request, res: Response) => {
      const newUser: User = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: req.body.name,
        email: req.body.email,
      };

      // Validation simple des données d'entrée
      if (!newUser.name || !newUser.email) {
        return res.status(400).send('Name and email are required');
      }

      users.push(newUser);
      res.status(201).json(newUser);
    });

    // Gestionnaire d'erreurs (middleware)
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      console.error(err.stack);
      res.status(500).send('Something broke!');
    });

    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
    ```

*Problème résolu*: Apporte la sécurité des types aux requêtes HTTP, aux réponses et aux données échangées avec le client. Cela réduit les erreurs liées à des données manquantes ou mal formées dans les requêtes (`req.body`, `req.params`, `req.query`) et assure que les réponses envoyées au client sont conformes aux attentes. Facilite la maintenance des APIs.
*Comment l'utiliser*: Importez les types `Request`, `Response`, `NextFunction` depuis `express`. Définissez des interfaces pour les corps de requête, les paramètres, les requêtes et les réponses si nécessaire. Utilisez ces interfaces comme paramètres génériques pour `Request` et `Response`.
*Pourquoi l'utiliser*: Crucial pour construire des APIs robustes et maintenables. Le typage des requêtes et des réponses agit comme une documentation vivante de votre API et permet de détecter les erreurs d'intégration entre le front-end et le back-end plus tôt.
*Exemple concret*: Une API REST pour gérer des produits, des utilisateurs, des commandes, où chaque endpoint a des types d'entrée et de sortie bien définis.
*Erreur fréquente*: Oublier d'installer les types `@types/express`, ou ne pas typer les corps de requête, ce qui rend difficile la validation des données entrantes.

#### Types pour les APIs

Pour des APIs plus complexes, il est courant de définir des interfaces ou des types pour les structures de données qui sont envoyées et reçues. Cela peut être fait dans des fichiers séparés et partagés entre le front-end et le back-end si les deux sont en TypeScript.

```typescript
// src/types/api.ts
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
}

export interface CreateProductRequest {
  name: string;
  price: number;
  description?: string;
}

// src/routes/products.ts
import { Router, Request, Response } from 'express';
import { Product, CreateProductRequest, ApiResponse } from '../types/api';

const router = Router();

let products: Product[] = []; // Données simulées

router.post('/', (req: Request<{}, ApiResponse<Product>, CreateProductRequest>, res: Response<ApiResponse<Product>>) => {
  const { name, price, description } = req.body;

  if (!name || !price) {
    return res.status(400).json({ success: false, error: 'Name and price are required' });
  }

  const newProduct: Product = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price,
    description,
  };

  products.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
});

export default router;
```

*Problème résolu*: Crée un contrat clair et explicite pour les données échangées via l'API, ce qui est essentiel pour la communication entre le client et le serveur. Cela réduit les erreurs d'intégration et facilite la collaboration entre les équipes front-end et back-end.
*Comment l'utiliser*: Définissez des interfaces pour les requêtes (corps, paramètres, query) et les réponses de votre API. Utilisez ces interfaces comme paramètres génériques pour les types `Request` et `Response` d'Express.
*Pourquoi l'utiliser*: Améliore la robustesse de l'API, fournit une documentation vivante et permet à TypeScript de valider les données d'entrée et de sortie au moment de la compilation.
*Exemple concret*: Définir les types pour les requêtes d'authentification, les réponses de recherche, ou les structures de données complexes retournées par des microservices.
*Erreur fréquente*: Ne pas synchroniser les types entre le front-end et le back-end, ce qui peut entraîner des incompatibilités et des erreurs à l'exécution.

### 8.3 Angular (natif TypeScript)

Angular est un framework de développement d'applications web front-end qui est construit nativement avec TypeScript. Cela signifie que TypeScript est la langue par défaut et recommandée pour le développement Angular, et le framework tire pleinement parti de ses fonctionnalités de typage.

#### Services typés

En Angular, les services sont des classes qui fournissent des fonctionnalités spécifiques (comme la récupération de données, la logique métier) et sont souvent injectées dans les composants. Le typage des services assure que les méthodes et les propriétés sont utilisées correctement.

```typescript
// src/app/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'https://api.example.com/users';

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}
```

*Problème résolu*: Assure que les services interagissent correctement avec les APIs et les autres parties de l'application en typant les données échangées. Cela réduit les erreurs de communication et facilite la compréhension des contrats de données.
*Comment l'utiliser*: Définissez des interfaces pour les données que vos services manipulent. Utilisez ces interfaces comme types de retour pour les méthodes qui effectuent des requêtes HTTP (par exemple, `Observable<User[]>`).
*Pourquoi l'utiliser*: Le typage des services est fondamental pour la robustesse des applications Angular, car il garantit que les données sont traitées de manière cohérente à travers toute l'application.
*Exemple concret*: Un `ProductService` qui récupère, crée, met à jour et supprime des produits, avec des méthodes typées pour chaque opération.
*Erreur fréquente*: Ne pas typer les observables ou les retours de requêtes HTTP, ce qui peut entraîner des erreurs de type lors de la souscription aux observables.

#### Components

Les composants Angular sont des blocs de construction de l'interface utilisateur. Le typage des propriétés d'entrée (`@Input()`) et de sortie (`@Output()`) des composants est essentiel.

```typescript
// src/app/user-detail/user-detail.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent {
  @Input() user: User | undefined; // Propriété d'entrée typée
  @Output() userDeleted = new EventEmitter<number>(); // Événement de sortie typé

  onDeleteClick() {
    if (this.user) {
      this.userDeleted.emit(this.user.id);
    }
  }
}
```

*Problème résolu*: Garantit que les données passées aux composants via les `@Input()` sont du bon type et que les événements émis via les `@Output()` transportent les données attendues. Cela renforce la communication entre les composants et réduit les erreurs d'interface.
*Comment l'utiliser*: Définissez des interfaces pour les types de données de vos `@Input()` et utilisez des génériques pour `EventEmitter<Type>` pour vos `@Output()`.
*Pourquoi l'utiliser*: Améliore la fiabilité des composants, facilite la réutilisation et rend le code plus facile à comprendre pour les autres développeurs.
*Exemple concret*: Un composant `ProductItem` qui reçoit un objet `Product` en entrée et émet un événement `addToCart` avec l'ID du produit.
*Erreur fréquente*: Ne pas typer les `@Input()` ou `@Output()`, ce qui peut entraîner des erreurs de type lors de l'utilisation du composant.

#### Dependency Injection

Angular utilise un système d'injection de dépendances (DI) robuste. TypeScript aide à typer les dépendances injectées, assurant que les services et autres objets sont correctement résolus et utilisés.

```typescript
// src/app/app.component.ts
import { Component } from '@angular/core';
import { UserService } from './user.service'; // Importe le service typé

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-angular-app';
  users: any[] = []; // Pour l'exemple, mais devrait être typé comme User[]

  constructor(private userService: UserService) { // Injection de dépendance typée
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }
}
```

*Problème résolu*: Assure que les dépendances injectées sont du type attendu, ce qui permet à TypeScript de vérifier l'utilisation correcte des méthodes et propriétés de ces dépendances. Cela est crucial pour la modularité et la testabilité des applications Angular.
*Comment l'utiliser*: Déclarez le type de la dépendance dans le constructeur de la classe où elle est injectée (par exemple, `private myService: MyService`).
*Pourquoi l'utiliser*: Le système de DI d'Angular, combiné au typage de TypeScript, permet de construire des applications modulaires, testables et faciles à maintenir.
*Exemple concret*: Injecter un `AuthService` dans un composant pour gérer l'authentification de l'utilisateur, ou un `LoggerService` pour enregistrer des messages.
*Erreur fréquente*: Oublier d'importer le service ou de le fournir dans le module Angular, ce qui peut entraîner des erreurs d'injection de dépendances à l'exécution.

L'intégration de TypeScript avec ces frameworks majeurs démontre sa polyvalence et sa capacité à améliorer la qualité du code et l'expérience développeur dans divers contextes d'application.




## 9. Outils et Écosystème

L'écosystème TypeScript est riche et en constante évolution, offrant une multitude d'outils qui facilitent le développement, la compilation, le test et le déploiement d'applications. Comprendre et utiliser ces outils est essentiel pour maximiser la productivité et la qualité du code dans un projet TypeScript.

### Compilateur TypeScript (tsc)

Le compilateur TypeScript (`tsc`) est l'outil central de l'écosystème. Il est responsable de la transformation de votre code TypeScript (`.ts`, `.tsx`) en code JavaScript (`.js`, `.jsx`) exécutable. Il effectue également la vérification de type et signale les erreurs de compilation.

*   **Fonctionnement**: `tsc` lit votre fichier `tsconfig.json` pour comprendre comment compiler votre projet. Il peut compiler des fichiers individuels ou l'ensemble d'un projet.
    ```bash
    # Compiler un fichier unique
    tsc my-file.ts

    # Compiler tout le projet (en utilisant tsconfig.json)
    tsc

    # Compiler en mode 'watch' pour recompiler automatiquement lors des changements
    tsc --watch
    ```

*Problème résolu*: Le compilateur `tsc` est le pont entre le code TypeScript typé et le JavaScript exécutable. Il permet de bénéficier de la sécurité des types pendant le développement tout en produisant du code JavaScript standard qui peut s'exécuter dans n'importe quel environnement. Sans lui, le code TypeScript ne pourrait pas être exécuté.
*Comment l'utiliser*: Exécutez `tsc` depuis votre terminal. Utilisez les options de ligne de commande pour des compilations spécifiques ou configurez `tsconfig.json` pour des compilations de projet.
*Pourquoi l'utiliser*: Indispensable pour tout projet TypeScript. Il garantit que votre code est syntaxiquement correct et respecte les règles de typage avant d'être exécuté, réduisant ainsi les erreurs à l'exécution.
*Exemple concret*: Compilation d'un projet web front-end pour le déploiement, ou compilation d'un serveur Node.js pour le démarrage.
*Erreur fréquente*: Oublier de configurer `tsconfig.json` correctement, ce qui peut entraîner des erreurs de compilation inattendues ou une sortie JavaScript non optimale. Par exemple, un `target` trop ancien peut empêcher l'utilisation de fonctionnalités JavaScript modernes.

### Bundlers (Webpack, Vite, Rollup, Parcel)

Les bundlers sont des outils qui regroupent et optimisent tous les fichiers de votre application (JavaScript, TypeScript, CSS, images, etc.) en un ou plusieurs fichiers optimisés pour le déploiement. Ils sont particulièrement importants pour les applications web front-end.

*   **Webpack**: Un bundler très puissant et configurable, souvent utilisé pour les applications complexes. Il nécessite une configuration détaillée.
*   **Vite**: Un outil de build nouvelle génération qui offre une expérience de développement extrêmement rapide grâce à l'utilisation de modules ES natifs et d'outils de compilation rapides comme esbuild. Recommandé pour les nouveaux projets.
*   **Rollup**: Idéal pour les bibliothèques JavaScript, car il produit des bundles plus petits et plus optimisés pour les modules ES.
*   **Parcel**: Un bundler "zero-configuration" qui est très facile à utiliser pour les projets plus petits ou pour les débutants.

*Problème résolu*: Les bundlers résolvent les problèmes de performance liés au chargement de nombreux petits fichiers JavaScript dans le navigateur, et ils permettent d'utiliser des fonctionnalités modernes de JavaScript/TypeScript qui ne sont pas encore prises en charge par tous les navigateurs (via la transpilation). Ils optimisent également la taille des fichiers et gèrent les dépendances.
*Comment l'utiliser*: Chaque bundler a sa propre configuration. Généralement, vous installez le bundler et ses plugins/loaders pour TypeScript, puis vous configurez un fichier de configuration (par exemple, `webpack.config.js`, `vite.config.ts`).
*Pourquoi l'utiliser*: Essentiel pour les applications web modernes. Ils améliorent les performances de chargement, permettent l'utilisation de fonctionnalités avancées (comme le hot module replacement pour le développement), et optimisent le code pour la production.
*Exemple concret*: Créer un bundle optimisé pour une application React/Angular/Vue.js, ou empaqueter une bibliothèque JavaScript pour la distribution sur npm.
*Erreur fréquente*: Problèmes de configuration complexes, notamment avec Webpack, qui peuvent entraîner des erreurs de compilation ou des bundles incorrects. Des problèmes de compatibilité entre les versions de TypeScript et les loaders/plugins du bundler.

### Testing avec TypeScript

Le test est une partie intégrante du cycle de vie du développement logiciel. TypeScript s'intègre bien avec les frameworks de test populaires, permettant d'écrire des tests typés pour votre code.

*   **Jest**: Un framework de test populaire développé par Facebook, souvent utilisé avec React. Il offre un excellent support pour TypeScript via `ts-jest`.
    ```bash
    npm install --save-dev jest @types/jest ts-jest
    ```
    Configurez `jest.config.js` pour utiliser `ts-jest`.
    ```javascript
    // jest.config.js
    module.exports = {
      preset: 'ts-jest',
      testEnvironment: 'node',
    };
    ```
    Exemple de test (`sum.test.ts`):
    ```typescript
    function sum(a: number, b: number): number {
      return a + b;
    }

    test('adds 1 + 2 to equal 3', () => {
      expect(sum(1, 2)).toBe(3);
    });
    ```

*   **Mocha / Chai**: Mocha est un framework de test flexible, et Chai est une bibliothèque d'assertions. Ils peuvent être utilisés avec `ts-node` pour exécuter des tests TypeScript.
*   **Vitest**: Un framework de test rapide basé sur Vite, offrant une excellente expérience de développement pour les projets Vite.

*Problème résolu*: Permet d'écrire des tests qui bénéficient de la vérification de type de TypeScript, ce qui signifie que les erreurs dans vos tests (par exemple, passer des arguments de type incorrect à la fonction testée) seront détectées au moment de la compilation. Cela rend les tests plus fiables et plus faciles à maintenir.
*Comment l'utiliser*: Installez le framework de test de votre choix et ses dépendances TypeScript. Configurez-le pour qu'il puisse exécuter des fichiers TypeScript. Écrivez vos tests en TypeScript.
*Pourquoi l'utiliser*: Les tests sont essentiels pour garantir la qualité et la fiabilité de votre code. L'utilisation de TypeScript dans les tests renforce cette fiabilité en détectant les erreurs de type dans le code de test lui-même.
*Exemple concret*: Écrire des tests unitaires pour des fonctions utilitaires, des tests d'intégration pour des APIs, ou des tests de composants pour des applications front-end.
*Erreur fréquente*: Problèmes de configuration entre le framework de test et TypeScript, ou des erreurs de type dans les tests qui ne sont pas détectées si le setup n'est pas correct.

### CI/CD avec TypeScript

L'intégration continue (CI) et le déploiement continu (CD) sont des pratiques qui automatisent la construction, le test et le déploiement de votre code. TypeScript s'intègre naturellement dans les pipelines CI/CD.

*   **CI (Continuous Integration)**: Dans un pipeline CI, chaque fois que du code est poussé vers le dépôt, le serveur CI (par exemple, GitHub Actions, GitLab CI, Jenkins) exécute les étapes suivantes :
    1.  **Installation des dépendances**: `npm install` ou `yarn install`.
    2.  **Compilation TypeScript**: `tsc` pour vérifier les erreurs de type et compiler le code.
    3.  **Exécution des tests**: `npm test` pour exécuter tous les tests.
    4.  **Linting**: `npm run lint` pour vérifier le style et les bonnes pratiques.
    Si l'une de ces étapes échoue, le build est marqué comme échoué, alertant l'équipe.

*   **CD (Continuous Deployment)**: Si le build CI réussit, le pipeline CD peut automatiquement déployer le code compilé vers un environnement de staging ou de production.

*Problème résolu*: Automatise la vérification de la qualité du code et le déploiement, réduisant les erreurs humaines et accélérant le cycle de livraison. TypeScript, en détectant les erreurs de type tôt, contribue à des builds CI plus stables et à des déploiements plus fiables.
*Comment l'utiliser*: Configurez votre outil CI/CD (par exemple, un fichier `.github/workflows/main.yml` pour GitHub Actions) pour inclure les étapes de compilation TypeScript, de test et de linting.
*Pourquoi l'utiliser*: Essentiel pour les équipes de développement modernes. Il garantit que seul le code de haute qualité est intégré et déployé, ce qui réduit les bugs en production et améliore la confiance dans le processus de livraison.
*Exemple concret*: Un pipeline CI/CD pour une application web React/TypeScript qui compile le code, exécute les tests unitaires et d'intégration, puis déploie l'application sur un service d'hébergement comme Netlify ou Vercel.
*Erreur fréquente*: Problèmes d'environnement sur le serveur CI (versions de Node.js, dépendances manquantes), ou des erreurs de compilation/test qui ne sont pas correctement signalées par le pipeline CI/CD.

L'ensemble de ces outils forme un écosystème robuste qui, combiné à la puissance de TypeScript, permet de construire des applications de haute qualité de manière efficace et sécurisée.




## 10. Bonnes Pratiques et Patterns

Écrire du code TypeScript efficace et maintenable va au-delà de la simple connaissance de la syntaxe et des types. Cela implique d'adopter des bonnes pratiques et des patterns de conception qui améliorent la lisibilité, la performance, la testabilité et l'évolutivité de votre application. Cette section couvre quelques-unes des pratiques essentielles.

### Conventions de nommage

Des conventions de nommage cohérentes et claires sont cruciales pour la lisibilité et la maintenabilité du code, surtout dans les projets d'équipe. TypeScript suit généralement les conventions de nommage JavaScript, avec quelques spécificités pour les types.

*   **CamelCase pour les variables, fonctions et propriétés**: La première lettre est en minuscule, et la première lettre de chaque mot suivant est en majuscule (ex: `myVariable`, `calculateTotal`, `userName`).
    ```typescript
    let firstName: string = "John";
    function getUserData(): User { /* ... */ }
    interface Product { productId: number; productName: string; }
    ```

*   **PascalCase pour les classes, interfaces, types alias et enums**: La première lettre de chaque mot est en majuscule (ex: `MyClass`, `IUser`, `ProductType`, `ColorEnum`).
    ```typescript
    class Customer {
      // ...
    }
    interface Order {
      // ...
    }
    type UserId = string;
    enum Status { Active, Inactive }
    ```

*   **kebab-case pour les noms de fichiers**: Les mots sont séparés par des tirets (ex: `user-service.ts`, `product-card.tsx`).

*   **snake_case pour les constantes globales (moins courant en JS/TS)**: Parfois utilisé pour les constantes qui ne changent jamais (ex: `MAX_RETRIES`). Cependant, `camelCase` est plus courant même pour les constantes en JavaScript/TypeScript.

*Problème résolu*: Des conventions de nommage claires réduisent l'ambiguïté et facilitent la compréhension du code par tous les membres de l'équipe. Elles évitent les erreurs de frappe et améliorent l'auto-complétion dans les éditeurs de code.
*Comment l'utiliser*: Adoptez une convention de nommage dès le début du projet et utilisez des linters (comme ESLint) pour l'appliquer automatiquement.
*Pourquoi l'utiliser*: Améliore la lisibilité, la maintenabilité et la collaboration. Un code bien nommé est auto-documenté.
*Exemple concret*: Nommer une interface `IProduct` ou `Product`, une classe `UserService`, une fonction `fetchUsers`.
*Erreur fréquente*: Utiliser des noms incohérents ou peu clairs, ce qui rend le code difficile à lire et à comprendre.

### Architecture de projet

Une architecture de projet bien pensée est essentielle pour la scalabilité et la maintenabilité des applications TypeScript. Bien qu'il n'y ait pas de solution unique, voici des principes généraux :

*   **Structure par fonctionnalité ou par type**: Organisez vos fichiers de manière logique. Vous pouvez regrouper les fichiers par fonctionnalité (ex: `features/users/`, `features/products/`) ou par type (ex: `components/`, `services/`, `utils/`). Une combinaison des deux est souvent la plus efficace.
    ```
    src/
    ├── components/
    │   ├── Button.tsx
    │   └── Modal.tsx
    ├── services/
    │   ├── auth.service.ts
    │   └── user.service.ts
    ├── utils/
    │   ├── date.ts
    │   └── helpers.ts
    ├── features/
    │   ├── auth/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   └── auth.slice.ts
    │   └── products/
    │       ├── components/
    │       ├── pages/
    │       └── product.slice.ts
    ├── types/
    │   ├── index.d.ts
    │   └── user.d.ts
    ├── App.tsx
    └── index.ts
    ```

*   **Séparation des préoccupations (Separation of Concerns)**: Chaque module ou composant doit avoir une seule responsabilité bien définie. Par exemple, un service doit gérer la logique métier et l'accès aux données, tandis qu'un composant UI doit se concentrer sur la présentation.

*   **Faible couplage, forte cohésion**: Les modules doivent être aussi indépendants que possible (faible couplage) et les éléments au sein d'un module doivent être étroitement liés (forte cohésion).

*   **Utilisation d'alias de chemin**: Pour éviter les importations relatives longues et complexes (`../../../`), configurez des alias de chemin dans `tsconfig.json`.
    ```json
    {
      "compilerOptions": {
        "baseUrl": ".",
        "paths": {
          "@components/*": ["src/components/*"],
          "@services/*": ["src/services/*"],
          "@utils/*": ["src/utils/*"],
          "@features/*": ["src/features/*"]
        }
      }
    }
    ```
    Ensuite, vous pouvez importer comme ceci :
    ```typescript
    import { Button } from '@components/Button';
    import { UserService } from '@services/user.service';
    ```

*Problème résolu*: Une bonne architecture de projet rend le code plus facile à naviguer, à comprendre, à tester et à faire évoluer. Elle réduit la complexité et les dépendances circulaires, ce qui est crucial pour les grands projets.
*Comment l'utiliser*: Planifiez la structure de votre projet avant de commencer à coder. Revoyez et adaptez l'architecture au fur et à mesure que le projet évolue.
*Pourquoi l'utiliser*: Améliore la scalabilité, la maintenabilité et la collaboration en équipe. Facilite l'intégration de nouveaux développeurs.
*Exemple concret*: Dans une application e-commerce, séparer la logique de gestion des utilisateurs, des produits et des commandes en modules distincts.
*Erreur fréquente*: Une structure de fichiers plate ou désorganisée, des dépendances circulaires, ou des modules avec trop de responsabilités.

### Performance et optimisation

Bien que TypeScript soit un langage transpilé, certaines pratiques peuvent influencer la performance de votre application JavaScript finale et la performance du processus de compilation TypeScript lui-même.

*   **Optimisation du `tsconfig.json`**: Ajustez les options de compilation pour optimiser la taille du bundle et la vitesse de compilation.
    *   `target`: Ciblez la version ECMAScript la plus récente supportée par vos environnements cibles pour réduire la transpilation.
    *   `module`: Choisissez le système de modules approprié pour votre bundler (`ESNext` pour Vite/Webpack, `CommonJS` pour Node.js).
    *   `skipLibCheck`: Activez-le pour sauter la vérification de type des fichiers de déclaration des bibliothèques, ce qui peut accélérer considérablement la compilation pour les grands projets.
    *   `isolatedModules`: Assurez-vous que chaque fichier peut être compilé indépendamment. Cela est utile pour les outils comme `ts-loader` ou `esbuild`.

*   **Utilisation judicieuse des types**: Bien que le typage soit bénéfique, une sur-ingénierie des types (types trop complexes ou trop génériques) peut ralentir le compilateur. Trouvez un équilibre.

*   **Minimisation des dépendances de type**: N'installez que les `@types/` nécessaires. Trop de dépendances de type peuvent augmenter le temps de compilation.

*   **Tree Shaking**: Utilisez un bundler qui supporte le tree shaking (comme Webpack ou Rollup) pour éliminer le code mort de votre bundle final. Assurez-vous que votre code est écrit de manière à être "tree-shakable" (par exemple, en utilisant des modules ES6).

*   **Optimisation du code JavaScript généré**: Le code JavaScript généré par TypeScript peut être optimisé davantage par des outils comme Terser (souvent intégré aux bundlers) pour la minification et l'obfuscation.

*Problème résolu*: Améliore la vitesse de compilation de TypeScript et la performance d'exécution de l'application JavaScript finale. Un code optimisé est plus rapide à charger et à exécuter, offrant une meilleure expérience utilisateur.
*Comment l'utiliser*: Surveillez les temps de compilation et la taille du bundle. Utilisez des outils de profilage pour identifier les goulots d'étranglement de performance dans votre application.
*Pourquoi l'utiliser*: Essentiel pour les applications de production où la performance est critique. Une compilation rapide améliore l'expérience développeur.
*Exemple concret*: Réduire la taille du bundle d'une application web en utilisant le tree shaking, ou optimiser le temps de démarrage d'un serveur Node.js en ciblant une version ES plus récente.
*Erreur fréquente*: Ignorer les avertissements de performance du compilateur ou du bundler, ou ne pas optimiser le code pour la production.

### Migration JavaScript vers TypeScript

Migrer un projet JavaScript existant vers TypeScript peut sembler intimidant, mais c'est un processus graduel qui peut être très bénéfique. TypeScript est conçu pour être compatible avec JavaScript, ce qui facilite cette transition.

1.  **Ajouter TypeScript au projet**: Installez `typescript` et créez un `tsconfig.json` de base. Commencez avec des options de mode strict moins agressives (`"strict": false`) et activez-les progressivement.
    ```bash
    npm install --save-dev typescript
    npx tsc --init
    ```

2.  **Renommer les fichiers `.js` en `.ts` (ou `.jsx` en `.tsx`)**: Commencez par un petit nombre de fichiers, idéalement ceux qui sont les plus critiques ou qui ont le plus de dépendances.

3.  **Corriger les erreurs de compilation**: Au fur et à mesure que vous renommez les fichiers, TypeScript commencera à signaler des erreurs. Corrigez-les en ajoutant des types, des interfaces, ou en utilisant des assertions de type (`as any` ou `as Type`) comme solution temporaire.

4.  **Installer les types pour les bibliothèques tierces**: Pour les bibliothèques JavaScript que vous utilisez, installez leurs fichiers de déclaration (`@types/library-name`).

5.  **Activer progressivement les options strictes**: Une fois que la plupart des erreurs initiales sont corrigées, activez les options strictes une par une (`noImplicitAny`, `strictNullChecks`, etc.) et corrigez les nouvelles erreurs qu'elles révèlent.

6.  **Intégrer le processus de build**: Mettez à jour votre pipeline de build (Webpack, Vite, etc.) pour qu'il prenne en charge les fichiers TypeScript.

*Problème résolu*: Permet aux projets JavaScript existants de bénéficier des avantages de TypeScript sans avoir à réécrire tout le code. La migration progressive réduit les risques et permet aux équipes de s'adapter au fur et à mesure.
*Comment l'utiliser*: Adoptez une approche itérative. Commencez petit, gagnez en confiance, puis étendez la migration à d'autres parties du code. Priorisez les parties du code qui sont sujettes aux bugs ou qui sont fréquemment modifiées.
*Pourquoi l'utiliser*: Améliore la qualité du code, la maintenabilité et la productivité pour les projets existants. Prolonge la durée de vie des bases de code héritées.
*Exemple concret*: Migrer une application React existante vers TypeScript, ou ajouter TypeScript à un serveur Node.js existant.
*Erreur fréquente*: Tenter de migrer tout le projet d'un coup, ce qui peut être accablant et introduire de nombreux bugs. Ne pas activer les options strictes progressivement.

En appliquant ces bonnes pratiques et patterns, vous pouvez tirer le meilleur parti de TypeScript et construire des applications robustes, performantes et faciles à maintenir.




## 11. Erreurs Fréquentes et Solutions

Bien que TypeScript soit conçu pour prévenir les erreurs, certains pièges sont courants, surtout pour les développeurs venant de JavaScript. Comprendre ces erreurs et savoir comment les éviter est essentiel pour une expérience de développement fluide. Cette section récapitule les erreurs les plus fréquentes et propose des solutions.

### Top 10 des erreurs courantes

1.  **`TS2304: Cannot find name '...'` (Nom introuvable)**
    *   **Description**: TypeScript ne peut pas trouver la déclaration d'une variable, fonction, classe ou type. Cela se produit souvent lorsque vous utilisez une entité non déclarée ou non importée.
    *   **Exemple**: 
        ```typescript
        // Fichier A
        // function doSomething() { /* ... */ }

        // Fichier B
        doSomething(); // Erreur: Cannot find name 'doSomething'.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Vérifiez l'orthographe du nom.
        *   Assurez-vous que l'entité est déclarée dans la portée actuelle.
        *   Si elle est dans un autre module, utilisez `import` pour l'importer.
        *   Pour les bibliothèques JavaScript, installez les types (`@types/library-name`) et importez-les si nécessaire.

2.  **`TS2322: Type 'A' is not assignable to type 'B'.` (Incompatibilité de type)**
    *   **Description**: Vous essayez d'assigner une valeur d'un type à une variable ou un paramètre qui attend un type différent. C'est l'erreur la plus fondamentale et la plus fréquente en TypeScript.
    *   **Exemple**: 
        ```typescript
        let count: number = "cinq"; // Erreur: Type 'string' is not assignable to type 'number'.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Assurez-vous que le type de la valeur correspond au type déclaré.
        *   Utilisez des conversions de type explicites (`as Type`) si vous êtes certain de la compatibilité.
        *   Utilisez des types union (`string | number`) si une variable peut légitimement contenir plusieurs types.
        *   Revoyez la signature de la fonction ou de l'interface si l'erreur provient d'un appel de fonction ou d'une implémentation d'interface.

3.  **`TS2532: Object is possibly 'null' or 'undefined'.` (Objet potentiellement nul/indéfini)**
    *   **Description**: Vous tentez d'accéder à une propriété ou d'appeler une méthode sur une variable qui pourrait être `null` ou `undefined`. Cette erreur est très courante avec `strictNullChecks` activé.
    *   **Exemple**: 
        ```typescript
        function getUserName(user: { name: string } | null) {
          console.log(user.name); // Erreur: Object is possibly 'null'.
        }
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Utilisez des gardes de type (`if (user) { ... }` ou `if (user !== null) { ... }`).
        *   Utilisez l'opérateur de chaînage optionnel (`user?.name`).
        *   Utilisez l'opérateur d'assertion non-null (`user!.name`) si vous êtes absolument certain que la valeur ne sera pas nulle (à utiliser avec prudence, car cela désactive la vérification de type pour ce cas).

4.  **`TS2339: Property '...' does not exist on type '...'` (Propriété inexistante)**
    *   **Description**: Vous essayez d'accéder à une propriété qui n'est pas définie sur le type de l'objet. Cela peut être une faute de frappe ou une propriété réellement manquante.
    *   **Exemple**: 
        ```typescript
        interface Product { name: string; price: number; }
        let product: Product = { name: "Laptop", price: 1200 };
        console.log(product.description); // Erreur: Property 'description' does not exist on type 'Product'.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Vérifiez l'orthographe de la propriété.
        *   Ajoutez la propriété manquante à l'interface ou au type de l'objet.
        *   Si la propriété est optionnelle, marquez-la avec `?` dans la définition du type (`description?: string`).

5.  **`TS7006: Parameter '...' implicitly has an 'any' type.` (Paramètre de type 'any' implicite)**
    *   **Description**: TypeScript ne peut pas inférer le type d'un paramètre de fonction, et vous n'avez pas spécifié de type explicite. Cette erreur apparaît lorsque `noImplicitAny` est activé (ce qui est le cas en mode strict).
    *   **Exemple**: 
        ```typescript
        function processData(data) { // Erreur: Parameter 'data' implicitly has an 'any' type.
          console.log(data.length);
        }
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Spécifiez explicitement le type du paramètre (`function processData(data: string) { ... }`).
        *   Si le type est vraiment inconnu ou variable, utilisez `unknown` et affinez le type à l'intérieur de la fonction (`function processData(data: unknown) { if (typeof data === 'string') { ... } }`).

6.  **`TS2769: No overload matches this call.` (Aucune surcharge ne correspond)**
    *   **Description**: Vous appelez une fonction surchargée avec des arguments qui ne correspondent à aucune des signatures de surcharge définies.
    *   **Exemple**: 
        ```typescript
        function format(value: string): string;
        function format(value: number): number;
        function format(value: any): any { /* ... */ }

        format(true); // Erreur: No overload matches this call.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Vérifiez les signatures de surcharge et assurez-vous que vos arguments correspondent à l'une d'elles.
        *   Si nécessaire, ajoutez une nouvelle signature de surcharge pour le cas d'utilisation manquant.

7.  **`TS2345: Argument of type 'A' is not assignable to parameter of type 'B'.` (Argument incompatible)**
    *   **Description**: Similaire à `TS2322`, mais spécifiquement pour les arguments passés à une fonction. Le type de l'argument fourni ne correspond pas au type attendu par le paramètre de la fonction.
    *   **Exemple**: 
        ```typescript
        function printId(id: number) {
          console.log(id);
        }
        printId("123"); // Erreur: Argument of type 'string' is not assignable to parameter of type 'number'.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Passez un argument du type correct.
        *   Modifiez la signature de la fonction pour accepter le type d'argument que vous souhaitez passer (par exemple, `id: number | string`).

8.  **`TS2554: Expected X arguments, but got Y.` (Nombre d'arguments incorrect)**
    *   **Description**: Vous appelez une fonction avec un nombre d'arguments différent de celui attendu par sa signature.
    *   **Exemple**: 
        ```typescript
        function greet(name: string, age: number) { /* ... */ }
        greet("Alice"); // Erreur: Expected 2 arguments, but got 1.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Fournissez le nombre correct d'arguments.
        *   Si un argument est optionnel, marquez-le avec `?` dans la signature de la fonction (`age?: number`).
        *   Si vous utilisez des rest parameters, assurez-vous qu'ils sont correctement typés.

9.  **`TS1005: 'const' declarations must be initialized.` (Déclaration 'const' non initialisée)**
    *   **Description**: Vous avez déclaré une constante (`const`) sans lui assigner une valeur initiale. Les constantes doivent être initialisées au moment de leur déclaration.
    *   **Exemple**: 
        ```typescript
        const PI; // Erreur: 'const' declarations must be initialized.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Initialisez la constante avec une valeur (`const PI = 3.14;`).
        *   Si la valeur n'est pas connue immédiatement, utilisez `let` à la place de `const`.

10. **`TS2307: Cannot find module '...' or its corresponding type declarations.` (Module introuvable ou types manquants)**
    *   **Description**: TypeScript ne peut pas trouver le module que vous essayez d'importer, ou il ne trouve pas les fichiers de déclaration de type (`.d.ts`) pour ce module.
    *   **Exemple**: 
        ```typescript
        import { someFunction } from 'non-existent-module'; // Erreur: Cannot find module 'non-existent-module'.
        ```
    *   **Comment l'éviter/résoudre**: 
        *   Vérifiez le chemin d'importation (relatif ou absolu).
        *   Assurez-vous que le module est installé (`npm install module-name`).
        *   Si c'est une bibliothèque JavaScript, installez ses types (`npm install --save-dev @types/module-name`).
        *   Vérifiez la configuration de `moduleResolution` dans `tsconfig.json`.

### Stratégies de résolution

Face à une erreur TypeScript, voici une approche systématique pour la résoudre :

1.  **Lisez attentivement le message d'erreur**: Les messages d'erreur de TypeScript sont souvent très descriptifs et incluent le numéro de l'erreur (ex: `TS2322`), une description claire, et parfois même la ligne et la colonne où l'erreur s'est produite. C'est votre première et meilleure source d'information.

2.  **Comprenez le contexte**: Regardez le code autour de la ligne où l'erreur est signalée. Quels types sont impliqués ? Quelles opérations sont effectuées ?

3.  **Vérifiez les types impliqués**: L'erreur indique souvent une incompatibilité entre deux types. Passez en revue les définitions de ces types. Sont-ils corrects ? Correspondent-ils à ce que vous attendez ?

4.  **Utilisez l'éditeur de code**: Les IDE comme VS Code sont d'une aide précieuse. Ils soulignent les erreurs en temps réel, affichent des infobulles avec les types inférés, et proposent des corrections rapides. Passez votre souris sur les variables ou les fonctions pour voir leurs types.

5.  **Affinez les types**: Si l'erreur est due à un type trop large (comme `any` ou `unknown`), affinez-le avec des gardes de type (`typeof`, `instanceof`, `in`) ou des assertions de type (`as Type`) si vous êtes sûr de ce que vous faites.

6.  **Consultez la documentation TypeScript**: La documentation officielle de TypeScript est une ressource inestimable. Vous pouvez rechercher le numéro de l'erreur (`TSxxxx`) pour obtenir des explications détaillées et des exemples.

7.  **Recherchez en ligne**: Si vous êtes bloqué, une recherche rapide du message d'erreur (ou du numéro d'erreur) sur Google ou Stack Overflow vous mènera souvent à des discussions et des solutions similaires.

8.  **Refactorisez le code**: Parfois, l'erreur indique un problème de conception. Un refactoring pour simplifier la logique ou mieux structurer les données peut résoudre l'erreur et améliorer la qualité du code.

9.  **Utilisez le mode strict**: Développez toujours avec `"strict": true` dans votre `tsconfig.json`. Cela vous forcera à gérer les cas limites et à écrire un code plus robuste dès le début, prévenant de nombreuses erreurs à l'exécution.

### Outils de diagnostic

*   **Compilateur TypeScript (`tsc`)**: Le compilateur lui-même est votre principal outil de diagnostic. Exécutez `tsc` régulièrement pour détecter les erreurs de compilation.
*   **Éditeurs de code (VS Code)**: L'intégration de TypeScript dans VS Code est exceptionnelle. Il fournit une détection d'erreurs en temps réel, des suggestions de correction, l'auto-complétion (IntelliSense), et la navigation de code.
*   **ESLint**: En plus de la vérification de type, ESLint (avec les plugins TypeScript) peut détecter des problèmes de style, des erreurs potentielles et des mauvaises pratiques qui ne sont pas nécessairement des erreurs de type mais qui peuvent conduire à des bugs.
*   **Débogueurs**: Pour les erreurs d'exécution, utilisez les outils de débogage intégrés à votre navigateur (Chrome DevTools, Firefox Developer Tools) ou à votre environnement (Node.js debugger, VS Code debugger). Les source maps (`sourceMap: true` dans `tsconfig.json`) sont essentielles pour déboguer le code TypeScript directement.

En adoptant une approche proactive pour comprendre et résoudre les erreurs, vous deviendrez plus efficace et confiant dans le développement avec TypeScript.




## 12. Exemples de Projets Concrets

Pour illustrer l'application pratique de TypeScript, voici quelques exemples de projets concrets qui démontrent comment TypeScript peut être utilisé dans différents scénarios de développement. Ces exemples mettent en évidence les avantages du typage statique dans des contextes réels.

### 12.1 API REST avec Express + TypeScript

Construire une API RESTful est un cas d'utilisation courant pour Node.js, et TypeScript apporte une robustesse significative à ce processus en typant les requêtes, les réponses et les modèles de données.

**Problème résolu**: En JavaScript, il est facile d'envoyer des données mal formées à une API ou de recevoir des réponses avec des structures inattendues, ce qui conduit à des erreurs à l'exécution. TypeScript permet de définir des contrats clairs pour les données échangées, détectant ces problèmes au moment de la compilation.

**Comment l'utiliser**: Définissez des interfaces pour vos modèles de données (utilisateurs, produits, etc.), les corps de requête (payloads) et les structures de réponse. Utilisez ces interfaces avec Express pour typer les objets `Request` et `Response`.

**Pourquoi l'utiliser**: Améliore la fiabilité de l'API, facilite la collaboration entre les équipes front-end et back-end (qui partagent les mêmes définitions de types), et fournit une documentation vivante de l'API.

**Exemple de projet**: Une API de gestion de tâches (Todo List API).

**Structure du projet**:
```
my-todo-api/
├── src/
│   ├── models/
│   │   └── todo.model.ts
│   ├── routes/
│   │   └── todo.routes.ts
│   ├── controllers/
│   │   └── todo.controller.ts
│   ├── types/
│   │   └── express.d.ts  // Pour étendre les types Express si nécessaire
│   └── app.ts
├── tsconfig.json
├── package.json
└── .env
```

**`src/models/todo.model.ts`**:
```typescript
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTodoDto {
  title: string;
  description?: string;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  completed?: boolean;
}
```

**`src/controllers/todo.controller.ts`**:
```typescript
import { Request, Response } from 'express';
import { Todo, CreateTodoDto, UpdateTodoDto } from '../models/todo.model';
import { v4 as uuidv4 } from 'uuid'; // Pour générer des IDs uniques

// Données simulées en mémoire
let todos: Todo[] = [];

export const getTodos = (req: Request, res: Response) => {
  res.json(todos);
};

export const getTodoById = (req: Request<{ id: string }>, res: Response) => {
  const todo = todos.find(t => t.id === req.params.id);
  if (todo) {
    res.json(todo);
  }
  else {
    res.status(404).json({ message: 'Todo not found' });
  }
};

export const createTodo = (req: Request<{}, {}, CreateTodoDto>, res: Response) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const newTodo: Todo = {
    id: uuidv4(),
    title,
    description,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
};

export const updateTodo = (req: Request<{ id: string }, {}, UpdateTodoDto>, res: Response) => {
  const { title, description, completed } = req.body;
  const todoIndex = todos.findIndex(t => t.id === req.params.id);

  if (todoIndex !== -1) {
    todos[todoIndex] = {
      ...todos[todoIndex],
      ...(title && { title }),
      ...(description && { description }),
      ...(typeof completed === 'boolean' && { completed }),
      updatedAt: new Date(),
    };
    res.json(todos[todoIndex]);
  }
  else {
    res.status(404).json({ message: 'Todo not found' });
  }
};

export const deleteTodo = (req: Request<{ id: string }>, res: Response) => {
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== req.params.id);

  if (todos.length < initialLength) {
    res.status(204).send(); // No Content
  }
  else {
    res.status(404).json({ message: 'Todo not found' });
  }
};
```

**`src/routes/todo.routes.ts`**:
```typescript
import { Router } from 'express';
import { getTodos, getTodoById, createTodo, updateTodo, deleteTodo } from '../controllers/todo.controller';

const router = Router();

router.get('/', getTodos);
router.get('/:id', getTodoById);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

export default router;
```

**`src/app.ts`**:
```typescript
import express from 'express';
import todoRoutes from './routes/todo.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware pour parser le JSON

app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Todo API!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**`tsconfig.json`**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

**`package.json`** (dépendances clés):
```json
{
  "name": "my-todo-api",
  "version": "1.0.0",
  "main": "dist/app.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/app.js",
    "dev": "nodemon --exec ts-node src/app.ts"
  },
  "dependencies": {
    "express": "^4.18.2",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/node": "^20.11.10",
    "@types/uuid": "^9.0.8",
    "nodemon": "^3.0.3",
    "ts-node": "^10.9.2",
    "typescript": "^5.3.3"
  }
}
```

**Erreurs fréquentes et solutions**: 
*   **Oubli d'installer `@types/express` ou d'autres types**: Sans les types, TypeScript ne peut pas vérifier la signature des fonctions Express, ce qui annule l'avantage du typage. **Solution**: Toujours installer les packages `@types/` correspondants pour les bibliothèques JavaScript que vous utilisez.
*   **Incompatibilité de type dans `req.body` ou `res.json`**: Tenter d'accéder à des propriétés qui ne sont pas définies dans l'interface du DTO. **Solution**: Définir des interfaces précises pour les DTOs (`CreateTodoDto`, `UpdateTodoDto`) et les utiliser comme paramètres génériques pour `Request` et `Response` (`Request<{}, {}, CreateTodoDto>`).
*   **Erreurs de routage ou de middleware**: Bien que TypeScript aide au typage, les erreurs logiques de routage ou de configuration de middleware ne sont pas détectées par le compilateur. **Solution**: Tests unitaires et d'intégration robustes, et utilisation d'outils de débogage pour suivre le flux des requêtes.

### 12.2 Application React + TypeScript

React est largement utilisé pour les interfaces utilisateur, et TypeScript améliore considérablement la robustesse des composants, la gestion de l'état et la communication entre les composants.

**Problème résolu**: En JavaScript, les props passées aux composants peuvent être mal typées ou manquantes, entraînant des erreurs à l'exécution. TypeScript garantit que les composants reçoivent les données attendues et que l'état est géré de manière cohérente.

**Comment l'utiliser**: Définissez des interfaces pour les props de vos composants fonctionnels (`React.FC<Props>`) et pour l'état (`useState<Type>`). Typez les événements et les retours de hooks.

**Pourquoi l'utiliser**: Améliore la fiabilité des composants, facilite le refactoring, fournit une meilleure auto-complétion et réduit les bugs liés aux données.

**Exemple de projet**: Une application de recherche de films simple.

**Structure du projet**:
```
my-movie-app/
├── public/
├── src/
│   ├── components/
│   │   ├── MovieCard.tsx
│   │   └── SearchBar.tsx
│   ├── types/
│   │   └── movie.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── react-app-env.d.ts
├── tsconfig.json
├── package.json
```

**`src/types/movie.ts`**:
```typescript
export interface Movie {
  id: string;
  title: string;
  releaseYear: number;
  genre: string;
  posterUrl: string;
}
```

**`src/components/MovieCard.tsx`**:
```typescript
import React from 'react';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movieId: string) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectMovie }) => {
  return (
    <div className="movie-card" onClick={() => onSelectMovie(movie.id)}>
      <img src={movie.posterUrl} alt={movie.title} />
      <h3>{movie.title} ({movie.releaseYear})</h3>
      <p>{movie.genre}</p>
    </div>
  );
};

export default MovieCard;
```

**`src/components/SearchBar.tsx`**:
```typescript
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
```

**`src/App.tsx`**:
```typescript
import React, { useState, useEffect } from 'react';
import MovieCard from './components/MovieCard';
import SearchBar from './components/SearchBar';
import { Movie } from './types/movie';
import './App.css';

const App: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async (searchQuery: string = '') => {
    setLoading(true);
    setError(null);
    try {
      // Simuler une API call
      const response = await new Promise<Movie[]>((resolve) => {
        setTimeout(() => {
          const allMovies: Movie[] = [
            { id: '1', title: 'Inception', releaseYear: 2010, genre: 'Sci-Fi', posterUrl: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Inception' },
            { id: '2', title: 'The Matrix', releaseYear: 1999, genre: 'Sci-Fi', posterUrl: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Matrix' },
            { id: '3', title: 'Interstellar', releaseYear: 2014, genre: 'Sci-Fi', posterUrl: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Interstellar' },
            { id: '4', title: 'Pulp Fiction', releaseYear: 1994, genre: 'Crime', posterUrl: 'https://via.placeholder.com/150/FFFF00/000000?text=Pulp+Fiction' },
          ];
          if (searchQuery) {
            resolve(allMovies.filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase())));
          } else {
            resolve(allMovies);
          }
        }, 500);
      });
      setMovies(response);
    } catch (err) {
      setError('Failed to fetch movies.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (query: string) => {
    fetchMovies(query);
  };

  const handleSelectMovie = (movieId: string) => {
    alert(`Selected movie with ID: ${movieId}`);
  };

  if (loading) return <div>Loading movies...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="App">
      <h1>Movie Search</h1>
      <SearchBar onSearch={handleSearch} />
      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelectMovie={handleSelectMovie} />
        ))}
      </div>
    </div>
  );
};

export default App;
```

**Erreurs fréquentes et solutions**: 
*   **Props manquantes ou mal typées**: Tenter de passer un composant sans toutes les props requises ou avec des types incorrects. **Solution**: TypeScript détectera cela au moment de la compilation. Assurez-vous que les interfaces de props sont complètes et que les valeurs passées correspondent.
*   **Erreurs de `useState` ou `useEffect`**: Oublier de typer l'état ou les dépendances de `useEffect`. **Solution**: Spécifiez explicitement les types génériques pour `useState` (`useState<Movie[]>([]);`) et assurez-vous que les dépendances de `useEffect` sont correctes pour éviter les boucles infinies ou les effets non déclenchés.
*   **Événements synthétiques React**: Ne pas typer correctement les événements (par exemple, `e: React.ChangeEvent<HTMLInputElement>`). **Solution**: Utilisez les types d'événements fournis par React pour les gestionnaires d'événements.

### 12.3 CLI Tool en TypeScript

Créer des outils en ligne de commande (CLI) est une autre application pratique de TypeScript, offrant une meilleure structure et maintenabilité pour les scripts et utilitaires.

**Problème résolu**: Les scripts JavaScript peuvent devenir complexes et difficiles à maintenir sans typage, surtout lorsqu'ils gèrent des arguments de ligne de commande, des configurations de fichiers ou des interactions avec le système de fichiers. TypeScript apporte la sécurité des types à ces opérations.

**Comment l'utiliser**: Utilisez `commander.js` ou `yargs` pour parser les arguments de ligne de commande et typer les options. Définissez des interfaces pour les configurations et les structures de données internes.

**Pourquoi l'utiliser**: Rend les outils CLI plus robustes, plus faciles à développer et à déboguer, et plus fiables pour les utilisateurs.

**Exemple de projet**: Un outil CLI simple pour créer des composants React avec des fichiers TypeScript pré-configurés.

**Structure du projet**:
```
create-react-component/
├── src/
│   ├── commands/
│   │   └── create.ts
│   ├── utils/
│   │   └── file-utils.ts
│   └── index.ts
├── tsconfig.json
├── package.json
├── bin/
│   └── create-component
```

**`src/utils/file-utils.ts`**:
```typescript
import * as fs from 'fs';
import * as path from 'path';

export function createDirectory(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
}

export function createFile(filePath: string, content: string): void {
  fs.writeFileSync(filePath, content);
  console.log(`Created file: ${filePath}`);
}

export function getComponentTemplate(componentName: string): string {
  return `
import React from 'react';

interface ${componentName}Props {
  // Define your props here
}

const ${componentName}: React.FC<${componentName}Props> = (props) => {
  return (
    <div>
      <h2>${componentName} Component</h2>
      {/* Add your component logic here */}
    </div>
  );
};

export default ${componentName};
`;
}

export function getIndexTemplate(componentName: string): string {
  return `export { default } from './${componentName}';
`;
}

export function getStyleTemplate(componentName: string): string {
  return `.${componentName.toLowerCase()}-container {
  /* Add your styles here */
}
`;
}
```

**`src/commands/create.ts`**:
```typescript
import { Command } from 'commander';
import * as path from 'path';
import { createDirectory, createFile, getComponentTemplate, getIndexTemplate, getStyleTemplate } from '../utils/file-utils';

interface CreateCommandOptions {
  path?: string;
  noStyle?: boolean;
}

export function registerCreateCommand(program: Command): void {
  program
    .command('create <name>')
    .description('Create a new React component with TypeScript')
    .option('-p, --path <path>', 'Specify the output path for the component', 'src/components')
    .option('--no-style', 'Do not generate a CSS/SCSS file for the component', false)
    .action((name: string, options: CreateCommandOptions) => {
      const componentName = name.charAt(0).toUpperCase() + name.slice(1); // PascalCase
      const outputPath = path.join(process.cwd(), options.path || 'src/components', componentName);

      createDirectory(outputPath);

      // Create component file
      createFile(path.join(outputPath, `${componentName}.tsx`), getComponentTemplate(componentName));

      // Create index file
      createFile(path.join(outputPath, `index.ts`), getIndexTemplate(componentName));

      // Create style file (optional)
      if (!options.noStyle) {
        createFile(path.join(outputPath, `${componentName}.css`), getStyleTemplate(componentName));
      }

      console.log(`
Component '${componentName}' created successfully at ${outputPath}
`);
    });
}
```

**`src/index.ts`**:
```typescript
#!/usr/bin/env ts-node

import { Command } from 'commander';
import { registerCreateCommand } from './commands/create';

const program = new Command();

program
  .name('create-component')
  .description('CLI to create React components with TypeScript')
  .version('1.0.0');

registerCreateCommand(program);

program.parse(process.argv);
```

**`tsconfig.json`**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

**`package.json`** (dépendances clés):
```json
{
  "name": "create-react-component",
  "version": "1.0.0",
  "description": "CLI tool to create React components with TypeScript",
  "main": "dist/index.js",
  "bin": {
    "create-component": "./bin/create-component"
  },
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "ts-node src/index.ts"
  },
  "dependencies": {
    "commander": "^12.0.0",
    "uuid": "^9.0.1" // Utilisé dans l'exemple API, pas directement ici mais utile pour d'autres CLI
  },
  "devDependencies": {
    "@types/node": "^20.11.10",
    "@types/uuid": "^9.0.8",
    "ts-node": "^10.9.2",
    "typescript": "^5.3.3"
  }
}
```

**`bin/create-component`** (fichier exécutable pour le CLI):
```bash
#!/usr/bin/env node
require('../dist/index.js');
```
(N'oubliez pas de rendre ce fichier exécutable: `chmod +x bin/create-component`)

**Erreurs fréquentes et solutions**: 
*   **Arguments de ligne de commande non typés**: Sans typage, les options passées via la ligne de commande peuvent être mal interprétées. **Solution**: Utilisez des bibliothèques comme `commander.js` ou `yargs` qui s'intègrent bien avec TypeScript et permettent de typer les options et les arguments.
*   **Erreurs de chemin de fichier**: Les opérations sur le système de fichiers peuvent être sujettes à des erreurs de chemin. **Solution**: Utilisez le module `path` de Node.js (`path.join`, `path.resolve`) pour construire des chemins robustes et indépendants du système d'exploitation. Gérez les erreurs avec des blocs `try-catch` pour les opérations `fs`.
*   **Permissions d'exécution**: Oublier de rendre le fichier `bin` exécutable. **Solution**: `chmod +x bin/create-component`.

Ces exemples démontrent la polyvalence de TypeScript et comment il peut être appliqué à différents types de projets pour améliorer la qualité du code, la maintenabilité et l'expérience développeur. En utilisant le typage statique, vous pouvez détecter les erreurs plus tôt, écrire du code plus prévisible et collaborer plus efficacement sur des projets de toute taille.




## Conclusion

TypeScript est bien plus qu'un simple sur-ensemble de JavaScript ; c'est un outil puissant qui transforme radicalement l'expérience de développement, en particulier pour les applications complexes et les équipes de grande taille. En introduisant le typage statique, TypeScript permet de détecter une vaste catégorie d'erreurs au moment de la compilation plutôt qu'à l'exécution, ce qui se traduit par un code plus robuste, plus fiable et moins sujet aux bugs.

Tout au long de ce guide, nous avons exploré les facettes essentielles de TypeScript :

*   **Les fondamentaux**: Comprendre ce qu'est TypeScript, les problèmes qu'il résout par rapport à JavaScript, et pourquoi il est devenu un choix privilégié pour de nombreux projets modernes.
*   **Le système de types**: Maîtriser les types de base, complexes et avancés, qui sont le cœur de la puissance de TypeScript. Des types primitifs aux génériques, en passant par les types union, intersection, mappés et conditionnels, TypeScript offre une expressivité inégalée pour modéliser vos données.
*   **Les fonctionnalités clés**: Approfondir le typage des fonctions, l'utilisation des classes et des concepts orientés objet (modificateurs d'accès, héritage, polymorphisme, classes abstraites, décorateurs), ainsi que l'organisation du code avec les modules et les namespaces.
*   **L'intégration avec les frameworks**: Voir comment TypeScript s'intègre harmonieusement avec des écosystèmes majeurs comme React, Node.js (Express) et Angular, améliorant la sécurité et la maintenabilité des applications front-end et back-end.
*   **Les outils et l'écosystème**: Découvrir les outils essentiels comme le compilateur `tsc`, les bundlers, les frameworks de test et les pratiques CI/CD qui complètent l'expérience de développement TypeScript.
*   **La gestion des erreurs**: Apprendre à identifier et à résoudre les erreurs de compilation les plus courantes, et à utiliser le mode strict et les linters pour écrire un code de meilleure qualité.
*   **Les exemples concrets**: Illustrer l'application de TypeScript dans des scénarios réels, tels que la construction d'APIs REST, d'applications React et d'outils CLI, démontrant sa polyvalence et ses avantages pratiques.

L'adoption de TypeScript représente un investissement initial en termes d'apprentissage et de configuration, mais les bénéfices à long terme en termes de productivité, de maintenabilité et de qualité du code sont considérables. Il encourage de meilleures pratiques de conception, facilite la collaboration en équipe et permet de construire des applications plus évolutives et résilientes.

Que vous soyez un développeur JavaScript expérimenté cherchant à améliorer la robustesse de votre code, ou un débutant souhaitant démarrer avec un langage moderne et sécurisé, TypeScript est un choix judicieux. Plongez dans ses fonctionnalités, expérimentez avec les exemples, et vous découvrirez rapidement pourquoi il est devenu un pilier du développement web contemporain.

Continuez à explorer, à apprendre et à construire avec TypeScript. Le monde du développement logiciel est en constante évolution, et la maîtrise d'outils comme TypeScript vous positionnera à l'avant-garde de l'innovation.
