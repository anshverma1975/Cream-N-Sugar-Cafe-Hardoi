# Cream N Sugar — website, QR menu & admin

Website for **Cream N Sugar**, cafe & restaurant on Shahjahanpur Road, Hardoi.
Plain HTML/CSS/JS (no framework, no build step), hosted on **Vercel**, code on **GitHub**.

| What | Link |
|---|---|
| Main website | https://creamnsugar.vercel.app/ |
| Table menu (QR) | https://creamnsugar.vercel.app/menu.html |
| Admin (edit menu & prices) | https://creamnsugar.vercel.app/admin.html |
| GitHub repo | https://github.com/anshverma1975/Cream-N-Sugar-Cafe-Hardoi |

---

## ⚠️ Read this first

1. **Always `git pull` before editing anything locally.** The admin page saves menu changes straight to GitHub. If you skip the pull, your local copy is out of date and you'll get conflicts or overwrite the cafe's price changes.
2. **The GitHub token expires** — 1 year after it was created (set up in December 2026, so around **December 2027**). When it expires, saving in the admin page fails with *"GitHub refused the token"*. Fix: see [Renew the GitHub token](#renew-the-github-token).
3. **Never put passwords or tokens in the code.** The repo can be read by others. They live only in Vercel → Settings → Environment Variables.
4. **Don't remove the `/* MENU-START */` and `/* MENU-END */` lines in `menu-data.js`.** The admin page needs them to find and rewrite the menu.

---

## Files

```
index.html      Main website (story, favourites, menu teaser, parties, kitchen, visit, Instagram)
menu.html       QR table menu — a flip-book with fireflies on a dark background
admin.html      Password-protected editor for menu items and prices
menu-data.js    THE MENU (all dishes + prices) and the photo links. Used by all three pages.
api/menu.js     Vercel serverless function behind admin.html (loads/saves menu-data.js via GitHub)
LICENSE         All rights reserved — nobody may reuse the code/design
.gitignore      Ignores the local .claude/ folder
```

Everything the public sees is static. The only server code is `api/menu.js`, which Vercel runs automatically because it's in the `api/` folder.

---

## How it all connects

```
Cafe staff ──► admin.html ──► /api/menu (Vercel function)
                                 │  checks username + password
                                 ▼
                    GitHub: commits a new menu-data.js
                                 ▼
                 Vercel sees the commit and redeploys (~1 min)
                                 ▼
           index.html + menu.html read the new menu-data.js
```

---

## Changing prices or dishes

**Normal way (anyone at the cafe):** open `/admin.html`, sign in, edit, press **Save**. Live in about a minute.

In the admin page you can: search dishes, change names and prices, add/remove/reorder dishes, sub-headings and sections, change a section's tagline and photo. Changed prices are highlighted with the old price until saved. If two people save at once, the second one is blocked (reload and redo).

**By hand (developer):** `git pull`, edit `menu-data.js`, commit, push. Keep the format exactly:

```js
{"tag": "Section name", "icon": "i-plate", "tint": "#efe4d4", "photo": "coldCoffee", "line": "Tagline.", "cats": {
  "Sub-heading": [["Dish name", 120], ["Another dish", 99]]
}},
```

- `photo` is optional (a key from `PHOTO_IDS`, see below). `icon` and `tint` are leftovers — keep them, they're harmless.
- A dish can have a third value, a photo path, e.g. `["Masala Dosa", 99, "images/masala-dosa.jpg"]` (stored for future use).
- Prices are whole rupees.

---

## Admin login & settings (Vercel)

Vercel → project → **Settings → Environment Variables**:

| Name | What it is |
|---|---|
| `ADMIN_USERNAME` | Admin username (not case-sensitive) |
| `ADMIN_PASSWORD` | Admin password (case-sensitive) |
| `GITHUB_TOKEN` | Fine-grained GitHub token, this repo only, **Contents: Read and write** |
| `GITHUB_REPO` | *(optional)* defaults to `anshverma1975/Cream-N-Sugar-Cafe-Hardoi` |
| `GITHUB_BRANCH` | *(optional)* defaults to `main` |

**After changing any of these, redeploy:** Deployments → top deployment → **⋯ → Redeploy**. Settings only apply to new deployments.

### Change the admin password
Edit `ADMIN_PASSWORD` in Vercel → Save → Redeploy. No code change.

### Renew the GitHub token
1. https://github.com/settings/personal-access-tokens/new
2. Name `Cream N Sugar admin`, expiry 1 year, **Only select repositories → Cream-N-Sugar-Cafe-Hardoi**, Repository permissions → **Contents: Read and write** → Generate → copy.
3. Vercel → Settings → Environment Variables → edit `GITHUB_TOKEN` → paste → Save → **Redeploy**.
4. Set a calendar reminder for next year.

Commits made through the admin page show up under the token owner's GitHub name.

---

## The QR table menu (`menu.html`)

- Each table's QR code should point to its own link: `https://creamnsugar.vercel.app/menu.html?table=5` → shows "Table 5" at the top.
- **If you ever move to a custom domain, the printed QR codes must be reprinted** (or keep the old address working). Best to buy the domain *before* printing.
- Pages are laid out to fit each phone's screen, so the page count differs between phones (e.g. "Page 3 of 18" on one, "of 22" on another). Nothing is ever cut off.
- Link straight to a section with `#`: the book opens and flips there.

  | Section | Link ending |
  |---|---|
  | Coffee & Tea | `menu.html#coffee-tea` |
  | Shakes & Mocktails | `#shakes-mocktails` |
  | Pizza & Pasta | `#pizza-pasta` |
  | Sandwiches & Burgers | `#sandwiches-burgers` |
  | Momos & Rolls | `#momos-rolls` |
  | South Indian | `#south-indian` |
  | Chinese | `#chinese` |
  | Snacks | `#snacks` |
  | Barbecue & Sizzlers | `#barbecue-sizzlers` |
  | Indian Mains | `#indian-mains` |

  The link ending is the section name in lowercase with `&`/spaces turned into `-`. **If a section is renamed in the admin page, its link changes too** — update the links in `index.html` (menu teaser buttons, favourites cards, chef rows, scrolling dish names) that point to it.
- Built to load fast on mobile data: ~11 KB compressed, fonts load in the background, section photos load only when you're two pages away, fireflies pause when the screen is off.
- Respects "reduce motion" phone settings (no animations).
- Has a **‹ Website** button (top-left) and a **Website** button on the last page.

---

## Photos

All photos currently come from the cafe's **Google Maps listing** and are loaded directly from Google's servers. Their IDs are in `PHOTO_IDS` at the top of `menu-data.js`.

- **These links can stop working at any time** (Google may change them). If photos go blank, that's why.
- Some were uploaded by customers, so the cafe doesn't own them.
- **Permanent fix:** put your own photos in an `images/` folder and replace the long ID with the path, e.g. `coldCoffee: "images/cold-coffee.jpg"`. The `photo()` function uses a path as-is.

Current photo keys: `interior1` (original cafe), `interior2` (fairy-light tree room, used as the homepage hero), `mojito`, `pizzaPasta`, `pizzaCoffee`, `coldCoffee`, `momosShake`, `noodles`, `spread` (full table).

---

## Running it on your computer

```powershell
git pull
python -m http.server 5173
```

Open http://localhost:5173. The website and menu work fully.
**The admin page does not work locally** (it needs the Vercel function and settings) — test it on the live site.

## Deploying

Push to `main` → Vercel redeploys automatically in about a minute. Nothing else to do.
Vercel project settings: Framework Preset **Other**, no build command, no output directory.

---

## Analytics

Both public pages include **Vercel Web Analytics** (the `/_vercel/insights/script.js` lines in the `<head>`). To see numbers: Vercel → project → **Analytics** → Enable (if not already). No cookies, so no cookie banner needed. Ad-blockers hide some visitors. The free plan has a monthly event limit.

---

## Design notes (so changes stay consistent)

- Style inspired by Café de Flora: parchment/cream backgrounds, deep teal `#1f3936`, tan/gold `#b98b57` / `#c9a171`, mint `#a8cdc2`.
- Fonts: **Cormorant Garamond** (headings, italic accents), **Lato** (text) on the website; the menu uses system fonts + Cormorant for speed.
- Mobile-first: everything is designed for phones first, then widened for desktop.
- The logo is drawn as an SVG inside each page (`<symbol id="logo">`), recreated from the cafe's round badge.

---

## Cafe details used on the site

- Address: After Charauli Puliya, Shahjahanpur Road, Azad Nagar, Hardoi, UP 241001
- Map pin: 27.4179883, 80.1228611
- Phone: +91 84238 18163 · Email: creamnsugar122020@gmail.com
- Hours: Monday–Sunday, 11 AM – 11 PM (the "Open now / Closed" badges use India time)
- Instagram: [@creamnsugarofficial](https://www.instagram.com/creamnsugarofficial/)
- Google rating shown on the homepage: **4.4 ★ (377 reviews)** — hard-coded in `index.html`, update it occasionally.
- Story: started in 2020 by Mrs. Astha Srivastava; moved to a bigger place with parking in 2025.

If any of these change, search for them in `index.html` and `menu.html`.

---

## Troubleshooting

| Problem | Cause / fix |
|---|---|
| Admin says *"not set up yet"* | A Vercel setting is missing. Add `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `GITHUB_TOKEN`, then redeploy. |
| Admin says *"Wrong username or password"* | Check the values in Vercel. Password is case-sensitive. Redeploy after changing. |
| Admin says *"GitHub refused the token"* / can't save | Token expired or lacks permission → [renew it](#renew-the-github-token). |
| Admin says *"changed somewhere else"* | Someone else saved first. Reload, redo your edits, save. |
| Saved, but the menu didn't change | Wait 1–2 minutes for Vercel to redeploy; check Vercel → Deployments for errors; hard-refresh the phone. |
| Photos are blank | Google Maps photo links expired → switch to your own images (see Photos). |
| `git push` rejected | The admin page made commits. Run `git pull`, then push again. |
| A section link from the homepage opens the cover instead of the section | The section was renamed; update its `menu.html#...` links in `index.html`. |

---

## License

All rights reserved — see [LICENSE](LICENSE). The repo has no open-source licence on purpose.
Google Fonts are under the SIL Open Font License; Google Maps photos belong to their photographers.
