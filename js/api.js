// EX6 - Fetch data asynchronously from a local JSON "API"
import { MenuItem } from "./models.js";
export async function fetchSpecials() {
    const response = await fetch("data/specials.json", { cache: "no-store" });
    if (!response.ok) {
        throw new Error("Could not load specials (HTTP " + response.status + ")");
    }
    return (await response.json());
}
export async function fetchMenu() {
    const response = await fetch("data/menu.json", { cache: "no-store" });
    if (!response.ok) {
        throw new Error("Could not load menu (HTTP " + response.status + ")");
    }
    const data = (await response.json());
    return data.items.map((r) => new MenuItem(r.id, r.name, r.price, r.category, r.available));
}
