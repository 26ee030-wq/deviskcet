// EX7 - TypeScript OOP: MenuItem, Category, Order

export type MealType = "Breakfast" | "Lunch" | "Dinner";

export class MenuItem {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public category: MealType,
    public available: boolean = true
  ) {}

  toggleAvailability(): void {
    this.available = !this.available;
  }

  priceLabel(): string {
    return "₹" + this.price.toFixed(2);
  }
}

export class Category {
  private items: MenuItem[] = [];

  constructor(public name: MealType, public timing: string) {}

  addItem(item: MenuItem): void {
    this.items.push(item);
  }

  getItems(): MenuItem[] {
    return this.items;
  }

  availableCount(): number {
    return this.items.filter((i) => i.available).length;
  }
}

export class Order {
  private lines: MenuItem[] = [];

  add(item: MenuItem): boolean {
    if (!item.available) return false; // cannot order unavailable item
    this.lines.push(item);
    return true;
  }

  getLines(): MenuItem[] {
    return this.lines;
  }

  total(): number {
    return this.lines.reduce((sum, i) => sum + i.price, 0);
  }

  clear(): void {
    this.lines = [];
  }
}
