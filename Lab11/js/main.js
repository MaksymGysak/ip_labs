function print(...values) {
    console.log(...values);
    document.getElementById("output").textContent += values.join(" ") + "\n";
}

function findMax(a, b) {
    return a > b ? a : b;
}

print("Завдання 1. findMax");
print("findMax(7, 12) =", findMax(7, 12));
print("findMax(-3, -8) =", findMax(-3, -8));
print("findMax(5, 5) =", findMax(5, 5));

const subtract = function (a, b) {
    return a - b;
};

print("\nЗавдання 2. subtract");
print("subtract(10, 4) =", subtract(10, 4));
print("subtract(4, 10) =", subtract(4, 10));

const sqrt = (n) => Math.sqrt(n);

print("\nЗавдання 3. sqrt");
print("sqrt(81) =", sqrt(81));
print("sqrt(2) =", sqrt(2));
print("sqrt(-4) =", sqrt(-4));

function geometricProgression(n, a, r) {
    if (n === 1) {
        return a;
    }

    return a + r * geometricProgression(n - 1, a, r);
}

const progressionFormula = (n, a, r) => a * (1 - r ** n) / (1 - r);

print("\nЗавдання 4. geometricProgression");
print("geometricProgression(5, 2, 3) =", geometricProgression(5, 2, 3));
print("за формулою:", progressionFormula(5, 2, 3));
print("geometricProgression(4, 1, 0.5) =", geometricProgression(4, 1, 0.5));
print("за формулою:", progressionFormula(4, 1, 0.5));

function createDivider(divisor) {
    return function (number) {
        return number / divisor;
    };
}

const half = createDivider(2);
const divideByTen = createDivider(10);

print("\nЗавдання 5. createDivider");
print("half(18) =", half(18));
print("divideByTen(250) =", divideByTen(250));

function processSet(set, callback) {
    const result = new Set();
    for (const item of set) {
        result.add(callback(item));
    }
    return result;
}

const numbers = new Set([1, 4, 9, 16]);

print("\nЗавдання 6. processSet");
print("Множина:", [...numbers]);
print("Подвоєні елементи:", [...processSet(numbers, (n) => n * 2)]);
print("Корені елементів:", [...processSet(numbers, sqrt)]);
print("Поділені на 2:", [...processSet(numbers, half)]);
