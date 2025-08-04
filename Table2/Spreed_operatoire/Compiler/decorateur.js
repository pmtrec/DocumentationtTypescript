"use strict";
// ==============================
// 🎯 FICHIER : decorateurs-exemple.ts
// Objectif : comprendre les décorateurs avec des exemples simples
// Auteur : Le grand codeur Kasongo 👑
// ==============================
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata"); // Nécessaire si tu veux utiliser des métadonnées (optionnel ici)
// ==============================
// 🧩 1. Décorateur de classe
// ==============================
function Logger(constructor) {
    console.log(`✅ Classe chargée : ${constructor.name}`);
}
// ==============================
// 🧩 2. Décorateur de méthode
// ==============================
function LogAppel(target, methodName, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`📞 Appel de ${methodName} avec arguments :`, args);
        return originalMethod.apply(this, args);
    };
}
// ==============================
// 🧩 3. Décorateur de propriété
// ==============================
function ReadOnly(target, propertyKey) {
    Object.defineProperty(target, propertyKey, {
        writable: false,
        configurable: false
    });
}
// ==============================
// 🧩 4. Décorateur de paramètre
// ==============================
function LogParametre(target, methodName, paramIndex) {
    console.log(`🧪 Paramètre #${paramIndex} décoré dans la méthode ${methodName}`);
}
// ==============================
// 🏫 Classe utilisant les décorateurs
// ==============================
let Utilisateur = (() => {
    let _classDecorators = [Logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _instanceExtraInitializers = [];
    let _id_decorators;
    let _id_initializers = [];
    let _id_extraInitializers = [];
    let _direBonjour_decorators;
    var Utilisateur = _classThis = class {
        constructor(nom) {
            this.id = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _id_initializers, 1));
            this.nom = __runInitializers(this, _id_extraInitializers);
            this.nom = nom;
        }
        direBonjour(message) {
            console.log(`${message}, je suis ${this.nom}`);
        }
    };
    __setFunctionName(_classThis, "Utilisateur");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _id_decorators = [ReadOnly];
        _direBonjour_decorators = [LogAppel];
        __esDecorate(_classThis, null, _direBonjour_decorators, { kind: "method", name: "direBonjour", static: false, private: false, access: { has: obj => "direBonjour" in obj, get: obj => obj.direBonjour }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: obj => "id" in obj, get: obj => obj.id, set: (obj, value) => { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Utilisateur = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Utilisateur = _classThis;
})();
// ==============================
// 🧪 Exemple d'utilisation
// ==============================
const user = new Utilisateur("Kasongo");
user.direBonjour("Bonjour"); // Appel surveillé
user.id = 99; // ❌ Ne marchera pas : propriété en lecture seule
console.log("ID réel :", user.id);
