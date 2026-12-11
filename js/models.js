// EX7 - TypeScript OOP: MenuItem, Category, Order
export class MenuItem {
    constructor(id, name, price, category, available = true) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.available = available;
    }
    toggleAvailability() {
        this.available = !this.available;
    }
    priceLabel() {
        return "₹" + this.price.toFixed(2);
    }
}
export class Category {
    constructor(name, timing) {
        this.name = name;
        this.timing = timing;
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItems() {
        return this.items;
    }
    availableCount() {
        return this.items.filter((i) => i.available).length;
    }
}
export class Order {
    constructor() {
        this.lines = [];
    }
    add(item) {
        if (!item.available)
            return false; // cannot order unavailable item
        this.lines.push(item);
        return true;
    }
    getLines() {
        return this.lines;
    }
    total() {
        return this.lines.reduce((sum, i) => sum + i.price, 0);
    }
    clear() {
        this.lines = [];
    }
}
