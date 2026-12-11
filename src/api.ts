// EX6 - Fetch data asynchronously from a local JSON "API"

import { MenuItem, MealType } from "./models.js";

export interface Special {
  title: string;
  description: string;
  price: number;
}

export interface SpecialsData {
  date: string;
  specials: Special[];
}

interface RawItem {
  id: number;
  name: string;
  price: number;
  category: MealType;
  available: boolean;
}

export async function fetchSpecials(): Promise<SpecialsData> {
  const response = await fetch("data/specials.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Could not load specials (HTTP " + response.status + ")");
  }
  return (await response.json()) as SpecialsData;
}

export async function fetchMenu(): Promise<MenuItem[]> {
  const response = await fetch("data/menu.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Could not load menu (HTTP " + response.status + ")");
  }
  const data = (await response.json()) as { items: RawItem[] };
  return data.items.map(
    (r) => new MenuItem(r.id, r.name, r.price, r.category, r.available)
  );
}
