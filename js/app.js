// EX5 - Dynamic page using DOM manipulation (main application)
import { MenuItem, Category, Order } from "./models.js";
import { validateMenuForm } from "./validation.js";
import { fetchMenu, fetchSpecials } from "./api.js";
const categories = [
    new Category("Breakfast", "7:00 AM - 10:30 AM"),
    new Category("Lunch", "12:00 PM - 2:30 PM"),
    new Category("Dinner", "6:30 PM - 9:00 PM"),
];
const order = new Order();
let allItems = [];
const $ = (id) => document.getElementById(id);
/* ---------- Menu board (CSS grid) ---------- */
function renderBoard() {
    const board = $("menuBoard");
    board.innerHTML = "";
    categories.forEach((cat) => {
        const col = document.createElement("section");
        col.className = "category-card cat-" + cat.name.toLowerCase();
        const heading = document.createElement("div");
        heading.className = "category-head";
        heading.innerHTML =
            "<h3>" + cat.name + "</h3><small>" + cat.timing + "</small>";
        col.appendChild(heading);
        cat.getItems().forEach((item) => col.appendChild(buildItemCard(item)));
        board.appendChild(col);
    });
    $("statTotal").textContent = String(allItems.length);
    $("statAvail").textContent = String(allItems.filter((i) => i.available).length);
}
function buildItemCard(item) {
    const card = document.createElement("div");
    card.className = "food-item" + (item.available ? "" : " sold-out");
    const info = document.createElement("div");
    info.innerHTML =
        "<strong>" + escapeHtml(item.name) + "</strong><br>" +
            "<span class='price'>" + item.priceLabel() + "</span> " +
            "<span class='badge " + (item.available ? "bg-success" : "bg-danger") + "'>" +
            (item.available ? "Available" : "Sold out") + "</span>";
    const actions = document.createElement("div");
    actions.className = "item-actions";
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn btn-sm btn-outline-light";
    toggleBtn.textContent = item.available ? "Mark sold out" : "Mark available";
    toggleBtn.addEventListener("click", () => {
        item.toggleAvailability(); // DOM toggle of availability
        renderBoard();
    });
    const orderBtn = document.createElement("button");
    orderBtn.className = "btn btn-sm btn-warning";
    orderBtn.textContent = "Add";
    orderBtn.disabled = !item.available;
    orderBtn.addEventListener("click", () => {
        if (order.add(item))
            renderOrder();
    });
    actions.append(toggleBtn, orderBtn);
    card.append(info, actions);
    return card;
}
function escapeHtml(text) {
    const d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
}
function rebuildCategories() {
    categories.forEach((c) => (c.getItems().length = 0));
    allItems.forEach((item) => {
        const cat = categories.find((c) => c.name === item.category);
        if (cat)
            cat.addItem(item);
    });
}
/* ---------- Order summary ---------- */
function renderOrder() {
    const list = $("orderList");
    list.innerHTML = "";
    order.getLines().forEach((line) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";
        li.textContent = line.name;
        const span = document.createElement("span");
        span.textContent = line.priceLabel();
        li.appendChild(span);
        list.appendChild(li);
    });
    $("orderTotal").textContent = "₹" + order.total().toFixed(2);
}
/* ---------- Menu-update form (validation) ---------- */
function setupForm() {
    const form = $("menuForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("itemName").value;
        const price = $("itemPrice").value;
        const category = $("itemCategory").value;
        const avail = $("itemAvail").value;
        const result = validateMenuForm(name, price, category, avail);
        const fields = {
            name: "itemName",
            price: "itemPrice",
            category: "itemCategory",
            availability: "itemAvail",
        };
        Object.keys(fields).forEach((key) => {
            const input = $(fields[key]);
            const msg = $(fields[key] + "Err");
            if (result.errors[key]) {
                input.classList.add("is-invalid");
                msg.textContent = result.errors[key];
            }
            else {
                input.classList.remove("is-invalid");
                input.classList.add("is-valid");
                msg.textContent = "";
            }
        });
        if (!result.valid)
            return;
        const nextId = allItems.reduce((m, i) => Math.max(m, i.id), 0) + 1;
        const item = new MenuItem(nextId, name.trim(), Number(price), category, avail === "yes");
        allItems.push(item);
        rebuildCategories();
        renderBoard();
        form.reset();
        form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
        showToast("✔ " + item.name + " added to " + item.category);
    });
}
function showToast(text) {
    const t = $("formMsg");
    t.textContent = text;
    t.classList.remove("d-none");
    setTimeout(() => t.classList.add("d-none"), 3000);
}
/* ---------- Daily specials (async fetch) ---------- */
async function loadSpecials() {
    const box = $("specials");
    try {
        const data = await fetchSpecials();
        $("specialsDate").textContent = data.date;
        box.innerHTML = "";
        data.specials.forEach((s) => {
            const div = document.createElement("div");
            div.className = "special-card";
            div.innerHTML =
                "<h5>⭐ " + escapeHtml(s.title) + "</h5><p>" +
                    escapeHtml(s.description) + "</p><b>₹" + s.price + "</b>";
            box.appendChild(div);
        });
    }
    catch (err) {
        box.innerHTML =
            "<div class='alert alert-warning'>Could not load today's specials. " +
                "Open the site through a web server (Live Server / GitHub Pages).</div>";
        console.error(err);
    }
}
/* ---------- Copy JSON (for the GitHub PR workflow) ---------- */
function setupExport() {
    $("copyJson").addEventListener("click", async () => {
        const lines = allItems.map((i) => "  " + JSON.stringify({
            id: i.id, name: i.name, price: i.price,
            category: i.category, available: i.available,
        }));
        const text = '{\n "items": [\n' + lines.join(",\n") + "\n ]\n}\n";
        try {
            await navigator.clipboard.writeText(text);
            showToast("Menu JSON copied - paste into data/menu.json");
        }
        catch {
            showToast("Copy failed - allow clipboard access");
        }
    });
}
/* ---------- Start ---------- */
async function init() {
    $("clearOrder").addEventListener("click", () => {
        order.clear();
        renderOrder();
    });
    setupForm();
    setupExport();
    loadSpecials();
    try {
        allItems = await fetchMenu();
    }
    catch (err) {
        $("menuBoard").innerHTML =
            "<div class='alert alert-warning'>Could not load menu.json. " +
                "Run with Live Server or `python3 -m http.server`.</div>";
        console.error(err);
        return;
    }
    rebuildCategories();
    renderBoard();
    renderOrder();
}
init();
