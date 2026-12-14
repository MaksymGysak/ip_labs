console.log("--- Завдання 1 ---");

console.log(a);
var a = 10;

try {
    console.log(b);
} catch (error) {
    console.log(error.name + ": " + error.message);
}
let b = 20;

try {
    console.log(c);
} catch (error) {
    console.log(error.name + ": " + error.message);
}
const c = 30;

console.log(a, b, c);

console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x);

    try {
        console.log(y);
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    try {
        console.log(z);
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
}
testScope();

console.log("--- Завдання 3 ---");

console.log(5 + "5");
console.log("5" - 2);
console.log(true + false);
console.log(null + 1);
console.log(undefined + 1);
console.log(0 == false);
console.log(0 === false);

console.log("--- Завдання 4 ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person);

try {
    person = { name: "Alice", age: 25 };
} catch (error) {
    console.log(error.name + ": " + error.message);
}

Object.freeze(person);

person.age = 50;
person.country = "USA";
delete person.name;

console.log(person);
console.log(Object.isFrozen(person));

console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));
console.log(checkType(true));
console.log(checkType(undefined));
console.log(checkType([1, 2, 3]));
console.log(checkType(checkType));
