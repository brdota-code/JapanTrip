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

/* --- minimalist line-art city icons (stroke = currentColor) -------- */
const svg = (inner) =>
  `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" ` +
  `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const CITY_ICONS = {
  // Tokyo — Tokyo Tower (lattice)
  "tokyo-1": svg('<path d="M9 27 L14.5 7 M23 27 L17.5 7 M16 7 L16 3.5 M14.5 7 L17.5 7 M12.4 15 L19.6 15 M11 20.5 L21 20.5 M9 27 L23 27"/>'),
  // Osaka — castle keep (two tiers, upturned eaves)
  "osaka": svg('<path d="M11 27 L21 27 L21 20 L11 20 Z M8 20 Q16 15 24 20 M8 20 L6.8 18.8 M24 20 L25.2 18.8 M13 20 L13 16 L19 16 L19 20 M11 16 Q16 12 21 16 M16 16 L16 13"/>'),
  // Hiroshima & Miyajima — floating torii
  "hiroshima-miyajima": svg('<path d="M11 25 L11 11 M21 25 L21 11 M9.5 14 L22.5 14 M7 11 Q16 8 25 11 M16 14 L16 11 M8 27 q4 -1.6 8 0 t8 0"/>'),
  // Kyoto — five-story pagoda
  "kyoto": svg('<path d="M16 26 L16 5.5 M8 22 Q16 18 24 22 M9.7 17 Q16 13.7 22.3 17 M11.3 12.2 Q16 9.2 20.7 12.2 M13 6 L19 6"/>'),
  // Kanazawa — stone garden lantern (tōrō)
  "kanazawa": svg('<path d="M13.5 27 L18.5 27 M16 27 L16 20 M13 20 L19 20 M14 20 L14 15 L18 15 L18 20 M12 15 Q16 11.2 20 15 M12 15 L10.9 14 M20 15 L21.1 14 M16 15 L16 12"/><circle cx="16" cy="17.4" r="1.15"/><circle cx="16" cy="11.4" r="0.85"/>'),
  // Seoul — palace gate (Korean upturned roof)
  "seoul": svg('<path d="M8 27 L24 27 M10 27 L10 17 L22 17 L22 27 M13 27 L13 21 Q16 18.5 19 21 L19 27 M7 17 Q16 11 25 17 M7 17 L5.6 15.4 M25 17 L26.4 15.4 M16 11 L16 8.8"/>'),
  // Hong Kong — harbour skyline
  "hong-kong": svg('<path d="M6 26 L26 26 M8 26 L8 16 L11 16 L11 26 M12.5 26 L12.5 11 L15 11 L15 26 M13.75 11 L13.75 8 M16.5 26 L16.5 19 L18.5 19 L18.5 26 M20 26 L20 14 L23 14 L23 26 M24.5 26 L24.5 20"/>'),
  // Tokyo (finale) — same tower
  "tokyo-2": null
};
CITY_ICONS["tokyo-2"] = CITY_ICONS["tokyo-1"];

const cityIcon = (id) => CITY_ICONS[id] || svg('<circle cx="16" cy="16" r="9"/>');

/* --- schedule overview -------------------------------------------- */
function renderOverview() {
  const cards = TRIP.cities.map((c) => `
    <a class="city-card view" href="#/city/${c.id}" style="--accent:${c.accent}">
      <div class="stripe"></div>
      <div class="cc-body">
        <div class="cc-emoji">${cityIcon(c.id)}</div>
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

  const trainsPanel = (priv && (priv.trains || priv.car))
    ? `<div class="book flights-panel">
         <div class="fp-head">🚆 Trains & car</div>
         <div class="fp-body">
           ${(priv.trains || []).map((t) => `
             <div class="flight-row">
               <div class="fr-date">${esc(t.date)}</div>
               <div class="fr-main">
                 <div class="fr-route">${esc(t.route)}</div>
                 ${t.times ? `<div class="fr-times">🕑 ${esc(t.times)}</div>` : ""}
                 <div class="fr-sub">${esc(t.detail || "")}${t.ref ? ` · <span class="conf">${esc(t.ref)}</span>` : ""}</div>
               </div>
             </div>`).join("")}
           ${priv.car ? `
             <div class="flight-row">
               <div class="fr-date">🚗</div>
               <div class="fr-main">
                 <div class="fr-route">${esc(priv.car.provider || "Rental car")}</div>
                 <div class="fr-times">🕑 Pick up ${esc(priv.car.pickup || "")} · Drop ${esc(priv.car.dropoff || "")}</div>
                 <div class="fr-sub">${esc(priv.car.vehicle || "")}${priv.car.ref ? ` · <span class="conf">${esc(priv.car.ref)}</span>` : ""}</div>
               </div>
             </div>` : ""}
           ${priv.trainsNote ? `<div class="fp-note">${esc(priv.trainsNote)}</div>` : ""}
         </div>
       </div>`
    : `<button class="book flights-locked" type="button" onclick="document.querySelector('.lockbtn')?.click()">
         <span>🚆 Trains &amp; car</span><span class="fp-lock">🔒 Unlock to view</span>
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
      ${trainsPanel}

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
        <div class="dh-emoji">${cityIcon(c.id)}</div>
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
