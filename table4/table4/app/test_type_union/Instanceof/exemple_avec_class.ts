class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const person1 = new Person("Samba", 20);
console.log(person1 instanceof Person);

const randomObject: { name: string, job: string } =
    { name: "Fatou", job: "Developer" };
console.log(randomObject instanceof Person);