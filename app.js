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

  // fixed chronological order of the day's phases
  const PHASES = [
    { key: "Morning",   label: "Morning",    icon: "🌅" },
    { key: "Lunch",     label: "Lunch",      icon: "🍜" },
    { key: "Afternoon", label: "Afternoon",  icon: "🌤️" },
    { key: "Dinner",    label: "Dinner",     icon: "🍽️" },
    { key: "Night",     label: "Night plan", icon: "🌙" }
  ];

  function renderActivity(t) {
    return `
      <div class="tl-item">
        <div class="tl-time">${esc(t.time || "")}</div>
        <div class="tl-dot-wrap"><div class="tl-dot"></div><div class="tl-line"></div></div>
        <div class="tl-text">${esc(t.text || "")}${t.booked ? ` <span class="badge ok resv">✓ Booked</span>` : ""}${t.tentative ? ` <span class="badge pending resv">Placeholder</span>` : ""}${t.maps ? " " + mapsLink(t.maps, "Map") : ""}</div>
      </div>`;
  }

  function renderMeal(m, phaseKey) {
    // hide the small meal label when it just repeats the phase header
    const showLabel = m.meal && m.meal.toLowerCase() !== phaseKey.toLowerCase();
    return `
      <div class="dish">
        ${showLabel ? `<div class="d-meal">${esc(m.meal)}</div>` : `<div class="d-meal d-meal-mark">🍴</div>`}
        <div class="d-info">
          <div class="d-name">${esc(m.name)}${m.reserved ? ` <span class="badge ok resv">✓ Reserved${m.time ? " · " + esc(m.time) : ""}</span>` : ""}</div>
          ${m.note ? `<div class="d-note">${esc(m.note)}</div>` : ""}
          ${m.maps ? `<a class="d-map" href="${mapsUrl(m.maps)}" target="_blank" rel="noopener">📍 Open in Google Maps</a>` : ""}
        </div>
      </div>`;
  }

  const days = c.days.map((d) => {
    const phasesHtml = PHASES.map((ph) => {
      const items = d.plan.filter((it) => it.phase === ph.key);
      if (!items.length) return "";
      const body = items.map((it) => (it.eat ? renderMeal(it, ph.key) : renderActivity(it))).join("");
      return `
        <div class="phase phase-${ph.key.toLowerCase()}">
          <div class="phase-head"><span class="phase-ico">${ph.icon}</span>${ph.label}</div>
          <div class="phase-body">${body}</div>
        </div>`;
    }).join("");

    const pass = d.pass ? `
      <a class="pass-card" href="${d.pass.image}" target="_blank" rel="noopener" title="Tap to enlarge for scanning">
        <div class="pass-qr">
          <div class="qr-ph">
            <span class="qr-ph-ico">🎟️</span>
            <span>Add QR code</span>
            <small>${esc(d.pass.image)}</small>
          </div>
          <img src="${d.pass.image}" alt="${esc(d.pass.label)} QR pass"
               onerror="this.style.display='none'"
               onload="this.previousElementSibling.style.display='none'">
        </div>
        <div class="pass-info">
          <div class="pass-label">🎟️ ${esc(d.pass.label)}</div>
          ${d.pass.provider ? `<div class="pass-prov">${esc(d.pass.provider)}</div>` : ""}
          ${d.pass.note ? `<div class="pass-note">${esc(d.pass.note)}</div>` : ""}
          <div class="pass-cta">Tap to enlarge for scanning →</div>
        </div>
      </a>` : "";

    return `
      <div class="day">
        <div class="day-head">
          <div class="d-date">${esc(d.date)}</div>
          <div class="d-sub">${esc(d.subtitle)}</div>
        </div>
        <div class="day-body">
          ${pass}
          ${phasesHtml}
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
