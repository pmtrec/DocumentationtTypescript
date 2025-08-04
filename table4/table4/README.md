# ⚙️ Installation de TypeScript sur Ubuntu

Ce guide vous aide à installer et configurer TypeScript sur Ubuntu, étape par étape, avec les bonnes pratiques.

---

## 🔹 Prérequis

Avant d’installer TypeScript, il faut s’assurer que *Node.js* et *npm* sont bien installés.

### ✅ Installation de Node.js et npm

Ouvrez un terminal et tapez :

bash
sudo apt update
sudo apt install nodejs npm


Vérifiez les versions :

bash
node -v
npm -v


---

## 🔹 Installation globale de TypeScript

Après avoir installé Node.js et npm, installez TypeScript globalement :

bash
sudo npm install -g typescript


Vérifiez l’installation :

bash
tsc -v


---

## 🔹 Initialisation d’un projet TypeScript

Créez le fichier de configuration tsconfig.json :

bash
npx tsc --init


> ℹ️ npx signifie : Node Package Execute, il permet d’exécuter tsc sans installation globale.

---

## 🔹 Ajouter des scripts de compilation dans package.json

Dans votre package.json, ajoutez cette section :

json
"scripts": {
  "build": "tsc",
  "watch": "tsc --watch"
}


- npm run build 👉 compile une fois tous les fichiers .ts.
- npm run watch 👉 surveille les changements et recompile automatiquement.

---

## 📁 Configuration de la compilation (tsconfig.json)

### 🔸 Inclure les fichiers à compiler

json
"include": ["App/**/*"]


Cela signifie que tous les fichiers .ts du dossier App/ et ses sous-dossiers seront compilés.

### ❌ Exclure certains fichiers

json
"exclude": ["src/test.ts", "**/*.dev.ts"]


Les fichiers listés ici ne seront *pas compilés*. Aucune version .js ne sera générée pour eux.

---

## 🔁 Compilation

Avant tout, vous devez *lancer au moins une fois* la compilation :

bash
npx tsc


Ensuite, utilisez les scripts :

bash
npm run build     # Compile les fichiers TS en JS
npm run watch     # Compilation automatique à chaque sauvegarde


---

## ✅ Récapitulatif

| Action                         | Commande / Fichier                          |
|--------------------------------|---------------------------------------------|
| Installer Node.js & npm        | sudo apt install nodejs npm              |
| Installer TypeScript           | sudo npm install -g typescript           |
| Initialiser config TS          | npx tsc --init                           |
| Compiler manuellement          | npm run build                            |
| Compiler automatiquement       | npm run watch                            |
| Inclure des fichiers à compiler| "include": ["App/**/*"]                 |
| Exclure certains fichiers      | "exclude": ["*.spec.ts", "*.dev.ts"]    |

---

## 📌 Remarques

- Un fichier exclu ne sera *pas compilé, et **aucun .js* ne sera généré.
- Le fichier tsconfig.json est *indispensable* pour personnaliser la compilation TypeScript.
- Pensez à toujours exécuter npx tsc au moins une fois avant d’utiliser npm run.

---

## 📚 Ressources utiles

- [Documentation officielle TypeScript](https://www.typescriptlang.org/docs/)
- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)


npm init -y pour creer le fichier package.json
npm install pour creer le fichier package-lock.json
npx tsc pour creer le fichier config
