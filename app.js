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

  const priv = window.PRIVATE || null;
  const flightsPanel = (priv && priv.flights)
    ? `<div class="book flights-panel">
         <div class="fp-head">✈️ Flights</div>
         <div class="fp-body">
           ${priv.flights.map((f) => `
             <div class="flight-row">
               <div class="fr-date">${esc(f.date)}</div>
               <div class="fr-main">
                 <div class="fr-route">${esc(f.route)}</div>
                 ${f.times ? `<div class="fr-times">🕑 ${esc(f.times)}</div>` : ""}
                 <div class="fr-sub">${esc(f.airline || "—")}${f.ref ? ` · <span class="conf">Ref ${esc(f.ref)}</span>` : ""}</div>
               </div>
             </div>`).join("")}
         </div>
       </div>`
    : `<button class="book flights-locked" type="button" onclick="document.querySelector('.lockbtn')?.click()">
         <span>✈️ Flights</span><span class="fp-lock">🔒 Unlock to view</span>
       </button>`;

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

      ${flightsPanel}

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

  const priv = window.PRIVATE || null;
  const hotels = c.hotels.map((h, i) => {
    const badge = `<span class="badge ${h.status === "confirmed" ? "ok" : "pending"}">
        ${h.status === "confirmed" ? "✓ Booked" : "Pending"}</span>`;
    const p = priv && priv.hotels && priv.hotels[c.id] && priv.hotels[c.id][i];
    if (p) {
      return `
        <div class="hotel">
          <span class="h-ico">🏨</span>
          <div class="h-main">
            <div class="h-name">${esc(p.name)}</div>
            <div class="h-sub">${c.flag} ${esc(c.name)} · ${esc(c.dateRange)}${p.confirmation ? ` · <span class="conf">Conf ${esc(p.confirmation)}</span>` : ""}</div>
          </div>
          ${badge}
          ${p.maps ? mapsLink(p.maps, "Map", "maps-btn") : ""}
        </div>`;
    }
    return `
      <div class="hotel locked">
        <span class="h-ico">🔒</span>
        <div class="h-main">
          <div class="h-name">Accommodation hidden</div>
          <div class="h-sub">${c.flag} ${esc(c.name)} · ${esc(c.dateRange)} · unlock to view</div>
        </div>
        ${badge}
      </div>`;
  }).join("");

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

  function renderPass(pass) {
    const pp = priv && priv.passes && priv.passes[pass.id];
    const meta = `
      <div class="pass-info">
        <div class="pass-label">🎟️ ${esc(pass.label)}</div>
        ${pass.provider ? `<div class="pass-prov">${esc(pass.provider)}</div>` : ""}
        ${pass.note ? `<div class="pass-note">${esc(pass.note)}</div>` : ""}`;

    if (pp && pp.image) {
      // unlocked and QR supplied → scannable card
      return `
        <a class="pass-card" href="${pp.image}" target="_blank" rel="noopener" title="Tap to enlarge for scanning">
          <div class="pass-qr"><img src="${pp.image}" alt="${esc(pass.label)} QR pass"></div>
          ${meta}
            ${pp.code ? `<div class="pass-note"><strong>Ref:</strong> ${esc(pp.code)}</div>` : ""}
            <div class="pass-cta">Tap to enlarge for scanning →</div>
          </div>
        </a>`;
    }
    if (pp) {
      // unlocked, reference-code only (no QR needed)
      return `
        <div class="pass-card">
          <div class="pass-qr"><div class="qr-ph"><span class="qr-ph-ico">🎟️</span></div></div>
          ${meta}
            ${pp.code ? `<div class="pass-ref"><span>Booking ref</span><strong>${esc(pp.code)}</strong></div>` : ""}
          </div>
        </div>`;
    }
    // locked
    return `
      <button class="pass-card locked" type="button" onclick="document.querySelector('.lockbtn')?.click()">
        <div class="pass-qr"><div class="qr-ph"><span class="qr-ph-ico">🔒</span><span>Locked</span></div></div>
        ${meta}
          <div class="pass-cta">🔒 Unlock to view pass →</div>
        </div>
      </button>`;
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

    const pass = d.pass ? renderPass(d.pass) : "";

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

// re-render in place (used by unlock.js) while preserving scroll position
window.rerender = function () {
  const y = window.scrollY;
  route();
  window.scrollTo(0, y);
};

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);
route();
