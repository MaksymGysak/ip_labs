// Лабораторна робота №10
// Робота з циклами в JavaScript. Варіант 2


// ---------- Допоміжні функції ----------

// Виводить рядок у консоль і в блок на сторінці
function print(outputId, text) {
    console.log(text);
    document.getElementById(outputId).textContent += text + "\n";
}

// Питає число, доки користувач не введе його правильно.
// Повертає null, якщо натиснуто "Скасувати".
function readNumber(message) {
    let input;
    let number;

    do {
        input = prompt(message);
        if (input === null) {
            return null;
        }
        // порожній рядок Number() перетворює на 0, тому замінюємо його на NaN
        number = input.trim() === "" ? NaN : Number(input.replace(",", "."));
        if (!Number.isFinite(number)) {
            alert("Потрібно ввести число.");
        }
    } while (!Number.isFinite(number));

    return number;
}

// Питає ціле число від 1 до max
function readSize(message, max) {
    let number = readNumber(message);

    while (number !== null && (!Number.isInteger(number) || number < 1 || number > max)) {
        alert("Потрібно ввести ціле число від 1 до " + max + ".");
        number = readNumber(message);
    }

    return number;
}


// ---------- Завдання 1. Матриця з 1 та 0 ----------
/*
    Для n = 5:
    1 0 1 0 1
    0 1 0 1 0
    1 0 1 0 1
    0 1 0 1 0
    1 0 1 0 1
*/
function buildMatrix() {
    const n = readSize("Введіть розмір матриці n (від 1 до 30):", 30);
    if (n === null) {
        return;
    }

    document.getElementById("task1-output").textContent = "";

    // зовнішній цикл перебирає рядки, внутрішній - стовпці
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n; j++) {
            // якщо сума індексів парна - 1, інакше - 0
            row += (i + j) % 2 === 0 ? "1 " : "0 ";
        }
        print("task1-output", row.trim());
    }
}


// ---------- Завдання 2. Сума ряду S = a + a*r + a*r^2 + ... + a*r^(n-1) ----------
function calculateSeries() {
    const a = readNumber("Введіть перший елемент a:");
    if (a === null) {
        return;
    }
    const r = readNumber("Введіть співвідношення r:");
    if (r === null) {
        return;
    }
    const n = readSize("Введіть кількість членів n (від 1 до 100):", 100);
    if (n === null) {
        return;
    }

    let series = "";
    let sum = 0;
    let member = a;
    let i = 0;

    while (i < n) {
        // перед кожним членом, крім першого, ставимо "+", а від'ємні числа беремо в дужки
        series += (i > 0 ? " + " : "") + (member < 0 ? "(" + member + ")" : member);
        sum += member;
        member *= r; // кожен наступний член у r разів більший
        i++;
    }

    document.getElementById("task2-output").textContent = "";
    print("task2-output", "a = " + a + ", r = " + r + ", n = " + n);
    print("task2-output", "Ряд: " + series);
    print("task2-output", "Сума: S = " + sum);
}


// ---------- Завдання 3. Калькулятор ----------
function runCalculator() {
    document.getElementById("task3-output").textContent = "";

    while (true) {
        let operation = prompt("Введіть операцію (+, -, *, /, %) або end для виходу:");

        // "Скасувати" теж завершує роботу, щоб із циклу завжди можна було вийти
        if (operation === null || operation.trim().toLowerCase() === "end") {
            print("task3-output", "Роботу калькулятора завершено.");
            break;
        }

        operation = operation.trim();
        if (!["+", "-", "*", "/", "%"].includes(operation)) {
            alert("Невідома операція: " + operation);
            continue;
        }

        const x = readNumber("Введіть перше число:");
        if (x === null) {
            continue; // повертаємося до вибору операції
        }
        const y = readNumber("Введіть друге число:");
        if (y === null) {
            continue;
        }

        if ((operation === "/" || operation === "%") && y === 0) {
            alert("На нуль ділити не можна.");
            continue;
        }

        let result;
        switch (operation) {
            case "+":
                result = x + y;
                break;
            case "-":
                result = x - y;
                break;
            case "*":
                result = x * y;
                break;
            case "/":
                result = x / y;
                break;
            case "%":
                result = x % y;
                break;
        }

        const text = x + " " + operation + " " + y + " = " + result;
        print("task3-output", text);
        alert(text);
    }
}


// ---------- Запуск завдань кнопками ----------
document.getElementById("task1-button").addEventListener("click", buildMatrix);
document.getElementById("task2-button").addEventListener("click", calculateSeries);
document.getElementById("task3-button").addEventListener("click", runCalculator);
