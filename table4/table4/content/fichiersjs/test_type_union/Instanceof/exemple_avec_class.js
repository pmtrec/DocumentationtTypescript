"use strict";
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const person1 = new Person("Samba", 20);
console.log(person1 instanceof Person);
const randomObject = { name: "Fatou", job: "Developer" };
console.log(randomObject instanceof Person);
