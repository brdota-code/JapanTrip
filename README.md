# Asia Trip 🗾

A small, mobile-first website for the Aug 22 – Sep 13 trip through **Japan · Korea · Hong Kong**.

- **Schedule tab** — the route as a list of cities. Tap a city to open its day-by-day
  page: hotels (with booked/pending status), an hourly timeline of activities, and
  where to eat. Every place links out to **Google Maps**.
- **Recommendations tab** — a form where anyone can suggest a spot (name,
  recommendation, and a price of `$` / `$$` / `$$$` / `FREE`). Submissions are
  **emailed to you automatically** once the site is live on Netlify.

It's plain HTML/CSS/JS — no build step, no dependencies.

## Files
| File | What it is |
|------|-----------|
| `index.html` | Schedule tab (renders the city list + detail pages) |
| `recommendations.html` | Recommendations form tab |
| `thanks.html` | Fallback thank-you page (no-JS form submits) |
| `data.js` | **Public trip content** — days, activities, restaurants (no private info) |
| `private.js` | **Curtain-protected data** (hotel names, codes, flight refs, QR) — generated, do not hand-edit |
| `scripts/private.source.json` | Editable source for `private.js` (git-ignored, not deployed) |
| `scripts/build-private.mjs` | Rebuilds `private.js` from the source |
| `unlock.js` | The password unlock button + modal |
| `app.js` | Renders the schedule and city pages |
| `styles.css` | Styling |
| `netlify.toml` | Netlify config (static, no build) |

## Test it locally
From this folder:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** on your computer.

**To test on your phone** (same Wi-Fi): find your computer's local IP
(`ipconfig` on Windows / `ifconfig | grep inet` on Mac), then visit
`http://<that-ip>:8000` on your phone.

> Note: locally the recommendation form shows a success message but does **not**
> actually send email — that only works once deployed to Netlify (below).

## Deploy to Netlify
1. Go to [netlify.com](https://app.netlify.com) → **Add new site** → **Deploy manually**,
   and drag this whole folder in. (Or connect the GitHub repo for auto-deploys.)
2. That's it — the site is live.

### Turn on the recommendation emails
Netlify detects the form automatically on deploy. To get emailed each submission:

1. In your site dashboard: **Forms** → **Form notifications** → **Add notification**
   → **Email notification**.
2. Enter **brunodtambasco@gmail.com** and save.

You'll now get an email every time someone submits a recommendation, and every
submission is also stored under **Forms → recommendations** in the dashboard.

## Private details & the unlock ("curtain")
Public visitors see the itinerary but **not** hotel names, the DMZ QR ticket,
confirmation codes, or flight references. Those are hidden behind the 🔒 button
in the top-right of the app bar.

- **Password:** `Bruno+Si2026!`
- Tap 🔒 → enter the password → hotels, flights and the DMZ pass appear. Tap
  again (now 🔓) to hide them. The unlock lasts until you close the browser tab.

**⚠️ Security note — this is a curtain, not a vault.** It keeps casual visitors
out, but the hidden data is shipped inside `private.js` (base64-obfuscated), so
someone technical could still extract it from the page source. Don't put
anything you'd be truly harmed by leaking (e.g. airline PNRs) here unless you
accept that risk.

### Adding / editing the private data (codes, QR, flight refs)
1. Edit **`scripts/private.source.json`** — fill in the empty `confirmation`
   fields, flight `ref` values, and the DMZ `passes.dmz.image` (a QR image as a
   `data:image/...;base64,...` URL) / `passes.dmz.code`.
2. Rebuild: `node scripts/build-private.mjs`
3. Commit the regenerated `private.js` and redeploy.

(The password lives in `scripts/build-private.mjs`. The source JSON is
git-ignored so raw codes never land in the repo.)

## Editing the public trip
Everything visitor-facing is in `data.js`. Each city has `hotels` (just booking
`status`), and `days`, and each day has an ordered `plan` (Morning → Lunch →
Afternoon → Dinner → Night). Any item with a `maps` field gets a Google Maps
link automatically.
