/* =====================================================================
   Asia Trip — client-side rendering + hash routing.
   Routes:  #/            -> schedule overview (city list)
            #/city/<id>   -> detail page for one city
   ===================================================================== */

const app = document.getElementById("app");

/* --- helpers ------------------------------------------------------- */
const esc = (s = "") =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const mapsUrl = (q) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

const mapsLink = (q, label = "Map", cls = "tl-maps") =>
  `<a class="${cls}" href="${mapsUrl(q)}" target="_blank" rel="noopener">📍 ${label}</a>`;

function nightsLabel(city) {
  const n = city.days.length;
  return n === 1 ? "1 day" : `${n} days`;
}

/* --- schedule overview -------------------------------------------- */
function renderOverview() {
  const cards = TRIP.cities.map((c) => `
    <a class="city-card view" href="#/city/${c.id}" style="--accent:${c.accent}">
      <div class="stripe"></div>
      <div class="cc-body">
        <div class="cc-emoji">${c.emoji}</div>
        <div class="cc-main">
          <div class="cc-top">
            <h3 class="cc-name">${esc(c.name)}</h3>
            <span class="cc-flag">${c.flag}</span>
          </div>
          <p class="cc-tag">${esc(c.tagline)}</p>
          <div class="cc-meta">
            <span class="cc-dates">${esc(c.dateRange)}</span>
            <span class="cc-nights">${nightsLabel(c)}</span>
          </div>
        </div>
        <div class="chev">›</div>
      </div>
    </a>`).join("");

  const booking = TRIP.bookingPriorities.map((g) => `
    <div class="book-group">
      <h4>${esc(g.when)}</h4>
      <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>`).join("");

  app.innerHTML = `
    <div class="view">
      <div class="hero">
        <div class="sun">🗾</div>
        <h2>${esc(TRIP.title)}</h2>
        <p class="sub">${esc(TRIP.subtitle)}</p>
        <span class="dates">${esc(TRIP.dateRange)}</span>
      </div>

      <div class="section-label">The route</div>
      <div class="city-list">${cards}</div>

      <details class="book">
        <summary>🗒️ Booking priorities <span class="arrow">›</span></summary>
        <div class="book-body">${booking}</div>
      </details>

      <p class="trip-foot">${TRIP.cities.length} stops · tap any city for the full day-by-day</p>
    </div>`;
  setTab("schedule");
  window.scrollTo(0, 0);
}

/* --- city detail --------------------------------------------------- */
function renderCity(id) {
  const c = TRIP.cities.find((x) => x.id === id);
  if (!c) { location.hash = "#/"; return; }

  const hotels = c.hotels.map((h) => `
    <div class="hotel">
      <span class="h-ico">🏨</span>
      <div class="h-main">
        <div class="h-name">${esc(h.name)}</div>
        <div class="h-sub">${c.flag} ${esc(c.name)} · ${esc(c.dateRange)}</div>
      </div>
      <span class="badge ${h.status === "confirmed" ? "ok" : "pending"}">
        ${h.status === "confirmed" ? "✓ Booked" : "Pending"}
      </span>
      ${mapsLink(h.maps, "Map", "maps-btn")}
    </div>`).join("");

  const days = c.days.map((d) => {
    const tl = d.timeline.map((t) => `
      <div class="tl-item">
        <div class="tl-time">${esc(t.time)}</div>
        <div class="tl-dot-wrap"><div class="tl-dot"></div><div class="tl-line"></div></div>
        <div class="tl-text">${esc(t.text)}${t.maps ? " " + mapsLink(t.maps, "Map") : ""}</div>
      </div>`).join("");

    const dining = d.dining && d.dining.length ? `
      <div class="dining">
        <h4>🍽️ Where to eat</h4>
        ${d.dining.map((m) => `
          <div class="dish">
            <div class="d-meal">${esc(m.meal)}</div>
            <div class="d-info">
              <div class="d-name">${esc(m.name)}</div>
              ${m.note ? `<div class="d-note">${esc(m.note)}</div>` : ""}
              ${m.maps ? `<a class="d-map" href="${mapsUrl(m.maps)}" target="_blank" rel="noopener">📍 Open in Google Maps</a>` : ""}
            </div>
          </div>`).join("")}
      </div>` : "";

    return `
      <div class="day">
        <div class="day-head">
          <div class="d-date">${esc(d.date)}</div>
          <div class="d-sub">${esc(d.subtitle)}</div>
        </div>
        <div class="day-body">
          <div class="timeline">${tl}</div>
          ${dining}
        </div>
      </div>`;
  }).join("");

  app.innerHTML = `
    <div class="view" style="--accent:${c.accent}">
      <a class="back" href="#/">‹ All cities</a>
      <div class="detail-hero">
        <div class="dh-emoji">${c.emoji}</div>
        <h2>${esc(c.name)} ${c.flag}</h2>
        <p class="dh-tag">${esc(c.tagline)}</p>
        <span class="dh-dates">${esc(c.dateRange)}</span>
      </div>

      <div class="hotels">${hotels}</div>

      ${days}

      <a class="back" href="#/">‹ Back to all cities</a>
    </div>`;
  setTab("schedule");
  window.scrollTo(0, 0);
}

/* --- tab highlighting ---------------------------------------------- */
function setTab(which) {
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.tab === which));
}

/* --- router -------------------------------------------------------- */
function route() {
  const h = location.hash || "#/";
  const m = h.match(/^#\/city\/(.+)$/);
  if (m) renderCity(decodeURIComponent(m[1]));
  else renderOverview();
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);
route();
