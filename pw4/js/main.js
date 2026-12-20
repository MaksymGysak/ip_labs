function print(...values) {
    console.log(...values);
    document.getElementById("output").textContent += values.join(" ") + "\n";
}

function Entity(name) {
    this.name = name;
}

Entity.prototype.getName = function () {
    return this.name;
};

Entity.prototype.getInfo = function () {
    return this.name;
};

Entity.prototype.formatPrice = function (value) {
    return value.toFixed(2) + " грн";
};

function Product(name, price, category) {
    Entity.call(this, name);
    this.price = price;
    this.category = category;
}

Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function () {
    return this.getName() + " (" + this.category + ") — " + this.formatPrice(this.price);
};

function Order(number) {
    Entity.call(this, "Замовлення №" + number);
    this.items = [];
    this.total = 0;
}

Order.prototype = Object.create(Entity.prototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product, quantity = 1) {
    this.items.push({ product, quantity });
    this.total += product.price * quantity;
    return this;
};

Order.prototype.getInfo = function () {
    const lines = this.items.map((item) =>
        "  " + item.product.getName() + " × " + item.quantity + " = " + this.formatPrice(item.product.price * item.quantity)
    );
    return this.getName() + "\n" + lines.join("\n") + "\n  Разом: " + this.formatPrice(this.total);
};

function Customer(name) {
    Entity.call(this, name);
    this.orders = [];
}

Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
    this.orders.push(order);
    return this;
};

Customer.prototype.getSpent = function () {
    return this.orders.reduce((sum, order) => sum + order.total, 0);
};

Customer.prototype.showOrders = function () {
    print("Замовлення покупця " + this.getName() + ":");
    if (this.orders.length === 0) {
        print("  замовлень немає");
        return;
    }
    this.orders.forEach((order) => print(order.getInfo()));
    print("Усього витрачено: " + this.formatPrice(this.getSpent()));
};

const laptop = new Product("Ноутбук Lenovo IdeaPad", 24999, "Електроніка");
const mouse = new Product("Миша Logitech", 899.5, "Аксесуари");
const book = new Product("Книга «JavaScript. Ґрунтовний курс»", 650, "Книги");
const headphones = new Product("Навушники Sony", 2399, "Електроніка");

print("--- Товари ---");
[laptop, mouse, book, headphones].forEach((product) => print(product.getInfo()));

const order1 = new Order(1);
order1.addProduct(laptop).addProduct(mouse, 2);

const order2 = new Order(2);
order2.addProduct(book, 3).addProduct(headphones);

const maksym = new Customer("Максим");
maksym.addOrder(order1).addOrder(order2);

const olena = new Customer("Олена");

print("\n--- Покупці ---");
maksym.showOrders();
print("");
olena.showOrders();

print("\n--- Перевірка прототипного наслідування ---");
print("laptop instanceof Product:", laptop instanceof Product);
print("laptop instanceof Entity:", laptop instanceof Entity);
print("order1 instanceof Entity:", order1 instanceof Entity);
print("maksym instanceof Entity:", maksym instanceof Entity);
print("Object.getPrototypeOf(Product.prototype) === Entity.prototype:", Object.getPrototypeOf(Product.prototype) === Entity.prototype);
print("laptop має власний метод formatPrice:", Object.hasOwn(laptop, "formatPrice"));
print("formatPrice спільний для всіх:", laptop.formatPrice === maksym.formatPrice);
