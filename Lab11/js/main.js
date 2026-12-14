// Лабораторна робота №11
// Робота з функціями та функціональними виразами у JavaScript. Варіант 2


// Виводить значення в консоль і на сторінку.
// ...values (rest) збирає всі передані аргументи в масив,
// а в console.log(...values) той самий запис (spread) знову розкладає масив на аргументи.
function print(...values) {
    console.log(...values);
    document.getElementById("output").textContent += values.join(" ") + "\n";
}


// ---------- Завдання 1. Іменована функція ----------
// Знаходить максимальне з двох чисел
function findMax(a, b) {
    return a > b ? a : b;
}

print("Завдання 1. findMax");
print("findMax(7, 12) =", findMax(7, 12));     // 12
print("findMax(-3, -8) =", findMax(-3, -8));   // -3
print("findMax(5, 5) =", findMax(5, 5));       // 5


// ---------- Завдання 2. Функціональний вираз ----------
// Функція без імені зберігається у змінній. Викликати її можна лише після цього рядка.
const subtract = function (a, b) {
    return a - b;
};

print("\nЗавдання 2. subtract");
print("subtract(10, 4) =", subtract(10, 4));   // 6
print("subtract(4, 10) =", subtract(4, 10));   // -6


// ---------- Завдання 3. Стрілкова функція ----------
// Якщо тіло складається з одного виразу, return і фігурні дужки не потрібні
const sqrt = (n) => Math.sqrt(n);

print("\nЗавдання 3. sqrt");
print("sqrt(81) =", sqrt(81));                 // 9
print("sqrt(2) =", sqrt(2));                   // 1.4142135623730951
print("sqrt(-4) =", sqrt(-4));                 // NaN - дійсного кореня з від'ємного числа немає


// ---------- Завдання 4. Рекурсивна функція ----------
/*
    Сума перших n членів геометричної прогресії:
    S(n) = a + a*r + a*r^2 + ... + a*r^(n-1)

    Якщо винести r за дужки в усіх членах, крім першого, отримаємо:
    S(n) = a + r * S(n-1),  S(1) = a
*/
function geometricProgression(n, a, r) {
    // базовий випадок: зупиняє рекурсію
    if (n === 1) {
        return a;
    }
    // рекурсивний виклик для меншої кількості членів
    return a + r * geometricProgression(n - 1, a, r);
}

// Та сама сума за формулою з умови: S = a * (1 - r^n) / (1 - r), r не дорівнює 1
const progressionFormula = (n, a, r) => a * (1 - r ** n) / (1 - r);

print("\nЗавдання 4. geometricProgression");
print("geometricProgression(5, 2, 3) =", geometricProgression(5, 2, 3));      // 242 (2 + 6 + 18 + 54 + 162)
print("за формулою:", progressionFormula(5, 2, 3));                           // 242
print("geometricProgression(4, 1, 0.5) =", geometricProgression(4, 1, 0.5));  // 1.875 (1 + 0.5 + 0.25 + 0.125)
print("за формулою:", progressionFormula(4, 1, 0.5));                         // 1.875


// ---------- Завдання 5. Замикання ----------
// Внутрішня функція пам'ятає divisor навіть після завершення createDivider
function createDivider(divisor) {
    return function (number) {
        return number / divisor;
    };
}

const half = createDivider(2);
const divideByTen = createDivider(10);

print("\nЗавдання 5. createDivider");
print("half(18) =", half(18));                 // 9
print("divideByTen(250) =", divideByTen(250)); // 25


// ---------- Завдання 6*. Колбек для елементів Set ----------
// Викликає callback для кожного елемента і повертає нову множину з результатами.
// Початкова множина не змінюється.
function processSet(set, callback) {
    const result = new Set();
    for (const item of set) {
        result.add(callback(item));
    }
    return result;
}

const numbers = new Set([1, 4, 9, 16]);

print("\nЗавдання 6. processSet");
print("Множина:", [...numbers]);                                       // 1, 4, 9, 16
print("Подвоєні елементи:", [...processSet(numbers, (n) => n * 2)]);   // 2, 8, 18, 32
print("Корені елементів:", [...processSet(numbers, sqrt)]);            // 1, 2, 3, 4
print("Поділені на 2:", [...processSet(numbers, half)]);               // 0.5, 2, 4.5, 8
