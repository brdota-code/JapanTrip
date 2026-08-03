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
| `data.js` | **All trip content** — edit this to change days, hotels, restaurants |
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

## Editing the trip
Everything is in `data.js`. Each city has `hotels` (with `status: "confirmed"`
or `"pending"`) and `days`, and each day has a `timeline` and a `dining` list.
Any item with a `maps` field gets a Google Maps link automatically.
