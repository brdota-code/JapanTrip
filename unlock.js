/* =====================================================================
   Client-side "curtain" unlock.
   - Injects a lock button into the app bar and a password modal.
   - On the correct password, decodes PRIVATE_GATE.blob into window.PRIVATE
     and re-renders so hotels / QR / flight refs appear.
   - State is kept in sessionStorage so it survives page navigation within
     the tab (cleared when the tab closes, or on manual lock).
   NOTE: a curtain, not encryption — see private.js header.
   ===================================================================== */
(function () {
  const SS_KEY = "trip_private";

  // ---- helpers ------------------------------------------------------
  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function decodeBlob(b64) {
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function rerender() {
    if (typeof window.rerender === "function") window.rerender();
  }

  // ---- restore prior unlock (runs before app.js first render) -------
  try {
    const saved = sessionStorage.getItem(SS_KEY);
    if (saved) window.PRIVATE = JSON.parse(saved);
  } catch (e) { /* ignore */ }

  function isUnlocked() { return !!window.PRIVATE; }

  function setUnlocked(payload) {
    window.PRIVATE = payload;
    try { sessionStorage.setItem(SS_KEY, JSON.stringify(payload)); } catch (e) {}
    updateBtn();
    rerender();
  }
  function lock() {
    window.PRIVATE = null;
    try { sessionStorage.removeItem(SS_KEY); } catch (e) {}
    updateBtn();
    rerender();
  }

  // ---- button -------------------------------------------------------
  let btn;
  function updateBtn() {
    if (!btn) return;
    if (isUnlocked()) {
      btn.className = "lockbtn unlocked";
      btn.innerHTML = "🔓 <span>Unlocked</span>";
      btn.title = "Private details are visible — tap to hide them";
    } else {
      btn.className = "lockbtn";
      btn.innerHTML = "🔒 <span>Unlock</span>";
      btn.title = "Unlock hotels, tickets & confirmation codes";
    }
  }

  // ---- modal --------------------------------------------------------
  let overlay;
  function buildModal() {
    overlay = document.createElement("div");
    overlay.className = "lock-overlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="lock-modal" role="dialog" aria-modal="true" aria-labelledby="lockTitle">
        <div class="lock-emoji">🔐</div>
        <h3 id="lockTitle">Trip details</h3>
        <p class="lock-sub">Enter the password to reveal hotels, tickets and confirmation codes.</p>
        <form id="lockForm">
          <input id="lockInput" type="password" autocomplete="off" placeholder="Password"
                 aria-label="Password" />
          <div class="lock-err" id="lockErr" role="alert"></div>
          <div class="lock-actions">
            <button type="button" class="lock-cancel" id="lockCancel">Cancel</button>
            <button type="submit" class="lock-go">Unlock</button>
          </div>
        </form>
      </div>`;
    document.body.appendChild(overlay);

    const form = overlay.querySelector("#lockForm");
    const input = overlay.querySelector("#lockInput");
    const err = overlay.querySelector("#lockErr");

    overlay.querySelector("#lockCancel").addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.textContent = "";
      const val = input.value;
      if (!val) return;
      const h = await sha256Hex(val);
      if (h === PRIVATE_GATE.hash) {
        const payload = decodeBlob(PRIVATE_GATE.blob);
        closeModal();
        setUnlocked(payload);
      } else {
        err.textContent = "That password didn't match. Try again.";
        input.select();
      }
    });
  }
  function openModal() {
    if (!overlay) buildModal();
    overlay.hidden = false;
    const input = overlay.querySelector("#lockInput");
    overlay.querySelector("#lockErr").textContent = "";
    input.value = "";
    setTimeout(() => input.focus(), 30);
    document.addEventListener("keydown", escClose);
  }
  function closeModal() {
    if (overlay) overlay.hidden = true;
    document.removeEventListener("keydown", escClose);
  }
  function escClose(e) { if (e.key === "Escape") closeModal(); }

  // ---- wire up on load ---------------------------------------------
  function init() {
    const bar = document.querySelector(".appbar-inner");
    if (bar && !bar.querySelector(".lockbtn")) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.addEventListener("click", () => (isUnlocked() ? lock() : openModal()));
      bar.appendChild(btn);
      updateBtn();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
