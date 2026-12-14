// Лабораторна робота №9
// Ініціалізація змінних. Робота з JavaScript в консолі браузера

/*
    Помилка ReferenceError або TypeError зупиняє виконання всього скрипта.
    Тому рядки, які мають завершитися помилкою, взято в try...catch:
    помилка виводиться в консоль, а код нижче виконується далі.
*/


// ---------- Завдання 1. Hoisting ----------
console.log("--- Завдання 1 ---");

// var піднімається на початок і одразу отримує значення undefined
console.log(a); // undefined
var a = 10;

// let піднімається, але до рядка з оголошенням звертатися до неї не можна
try {
    console.log(b);
} catch (error) {
    console.log(error.name + ": " + error.message); // ReferenceError: Cannot access 'b' before initialization
}
let b = 20;

// const поводиться так само, як let
try {
    console.log(c);
} catch (error) {
    console.log(error.name + ": " + error.message); // ReferenceError: Cannot access 'c' before initialization
}
const c = 30;

// після оголошення всі три змінні доступні
console.log(a, b, c); // 10 20 30


// ---------- Завдання 2. Область видимості ----------
console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    // var має функціональну область видимості, тому x доступна після if
    console.log(x); // 5

    // let і const мають блочну область видимості, тому існують лише всередині if
    try {
        console.log(y);
    } catch (error) {
        console.log(error.name + ": " + error.message); // ReferenceError: y is not defined
    }

    try {
        console.log(z);
    } catch (error) {
        console.log(error.name + ": " + error.message); // ReferenceError: z is not defined
    }
}
testScope();


// ---------- Завдання 3. Приведення типів ----------
console.log("--- Завдання 3 ---");

console.log(5 + "5");         // "55"  - є рядок, тому + склеює значення: "5" + "5"
console.log("5" - 2);         // 3     - віднімання працює лише з числами, "5" стає 5
console.log(true + false);    // 1     - true стає 1, false стає 0
console.log(null + 1);        // 1     - null стає 0
console.log(undefined + 1);   // NaN   - undefined не можна перетворити на число
console.log(0 == false);      // true  - нестроге порівняння приводить false до 0
console.log(0 === false);     // false - строге порівняння: типи number і boolean різні


// ---------- Завдання 4. Об'єкт у const та Object.freeze() ----------
console.log("--- Завдання 4 ---");

const person = {
    name: "John",
    age: 30
};

// const забороняє присвоїти змінній інше значення, але вміст об'єкта змінювати можна
person.age = 31;
person.city = "New York";
console.log(person); // {name: 'John', age: 31, city: 'New York'}

// Чи спрацює? Ні: це повторне присвоєння для const
try {
    person = { name: "Alice", age: 25 };
} catch (error) {
    console.log(error.name + ": " + error.message); // TypeError: Assignment to constant variable.
}

// Object.freeze() робить об'єкт незмінним
Object.freeze(person);

person.age = 50;            // не зміниться
person.country = "USA";     // не додасться
delete person.name;         // не видалиться

// У звичайному режимі ці дії просто ігноруються, а в "use strict" викликали б TypeError
console.log(person); // {name: 'John', age: 31, city: 'New York'}
console.log(Object.isFrozen(person)); // true


// ---------- Завдання 5. Функція checkType ----------
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));            // "number"
console.log(checkType("Hello"));       // "string"
console.log(checkType(null));          // "object" - відома особливість JavaScript, насправді null - окремий тип
console.log(checkType(true));          // "boolean"
console.log(checkType(undefined));     // "undefined"
console.log(checkType([1, 2, 3]));     // "object"
console.log(checkType(checkType));     // "function"
