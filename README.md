# 26EE030 – Canteen Digital Menu Board

ADP (26CS112) mini project covering EX1–EX12.

## Run it
The page loads JSON with `fetch()` and uses ES modules, so it must be served over HTTP
(opening the file by double-click will not work).

- VS Code: right-click `index.html` → **Open with Live Server**, or
- Terminal: `python3 -m http.server 8000` → open http://localhost:8000

## Where each experiment is used
| EX | What | File |
|----|------|------|
| 1 | Bootstrap responsive registration form | `index.html` |
| 2 | Rounded borders, shadows, layered backgrounds | `css/style.css` (`.food-item`, `.cat-*`) |
| 3 | CSS grid menu layout + media queries | `css/style.css` (`.menu-grid`) |
| 4 | Form validation | `src/validation.ts` |
| 5 | DOM manipulation / availability toggle | `src/app.ts` |
| 6 | Async fetch of specials | `src/api.ts`, `data/specials.json` |
| 7 | TypeScript classes MenuItem, Category, Order | `src/models.ts` |
| 8 | Shell script to update daily menu | `scripts/update_menu.sh` |
| 9 | Cron price-revision batch | `scripts/price_revision.sh`, `cron/crontab.txt` |
| 10–12 | Git, PR workflow, GitHub Pages | steps below |

## Edit TypeScript
```bash
npm install -g typescript     # once
tsc -p .                      # compiles src/*.ts -> js/*.js  (commit js/ too, Pages needs it)
```

## Add your own food photos (optional)
Put `breakfast.jpg`, `lunch.jpg`, `dinner.jpg` in `img/`. They automatically
layer over the gradient; the SVG files are the fallback.

## Shell scripts and cron (Linux / WSL / Git Bash)
```bash
./scripts/update_menu.sh          # copies data/daily/<today>.json -> data/specials.json
./scripts/price_revision.sh       # applies data/price_revision.csv to data/menu.json
nano cron/crontab.txt             # replace USER with your username
crontab cron/crontab.txt
crontab -l                        # verify
```

## Git workflow (EX10)
```bash
git init
git add .
git commit -m "Initial commit: menu board"
git branch -M main

git checkout -b feature/styling
# edit css/style.css
git commit -am "Improve card styling"
git checkout main
git merge feature/styling

git checkout -b feature/scripts
git commit -am "Tune daily menu script"
git checkout main
git merge feature/scripts

git log --oneline --graph --all     # screenshot this for the record
```

## GitHub + Pull Request (EX11)
```bash
git remote add origin https://github.com/<username>/canteen-menu-board.git
git push -u origin main

git checkout -b feature/add-veg-biryani
# add the item to data/menu.json (use the "Copy menu JSON" button on the page)
git add data/menu.json
git commit -m "Add Veg Biryani to lunch menu"
git push origin feature/add-veg-biryani
```
On GitHub: **Compare & pull request → Create pull request → Merge**.
Then `git checkout main && git pull`.

Merge-conflict practice: edit the same price line of `data/menu.json` on two branches,
merge both, then fix the `<<<<<<<` markers and commit.

## Deploy (EX12)
GitHub repo → **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
URL: `https://<username>.github.io/canteen-menu-board/`
EX11 - GitHub Pull Request Practice