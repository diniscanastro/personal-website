// Unlockable colour themes. Names, hints and texts are in content/themes/_index.md,
// the colours at the top of css/main.css. Each theme is unlocked from:
//   green: matrix.js    amber: the Konami code, below    outrun: lights.js
(() => {
  const root = document.documentElement;
  const themes = JSON.parse(document.getElementById("theme-data").textContent);
  const standard = themes[0].id;

  // ---------- Saved in the browser. If storage is blocked, it lasts until the next page. ----------
  const memory = {};
  function read(key) {
    try { return localStorage.getItem(key) ?? memory[key] ?? ""; } catch { return memory[key] ?? ""; }
  }
  function write(key, value) {
    memory[key] = value;
    try { localStorage.setItem(key, value); } catch { /* blocked */ }
  }
  const isUnlocked = (id) => id === standard || read("unlocked").split(" ").includes(id);
  const current = () => { const id = read("theme"); return id && isUnlocked(id) ? id : standard; };

  function use(id) { write("theme", id); refresh(); }

  // Applies the theme and updates the list on the themes page
  function refresh() {
    const active = current();
    if (active === standard) delete root.dataset.theme; else root.dataset.theme = active;
    document.querySelectorAll(".theme").forEach((card) => {
      const id = card.dataset.id, open = isUnlocked(id), button = card.querySelector("button");
      if (open) card.dataset.theme = id; else delete card.dataset.theme;
      card.querySelector(".theme-locked")?.toggleAttribute("hidden", open);
      card.querySelector(".theme-open").hidden = !open;
      button.hidden = false;
      button.textContent = id === active ? "[ in use ]" : "[ use ]";
      button.setAttribute("aria-pressed", id === active);
      button.onclick = () => use(id);
    });
  }

  // ---------- Unlocking ----------
  function unlock(id) {
    const theme = themes.find((t) => t.id === id);
    if (!theme || isUnlocked(id)) return;
    write("unlocked", `${read("unlocked")} ${id}`.trim());
    refresh();
    announce(theme);
  }

  function announce({ id, name, unlocked }) {
    const make = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text });
    const panel = make("dialog", "pane unlock", "");
    const title = make("h2", "", `Theme unlocked: ${name}`);
    title.id = "unlock-title";
    panel.setAttribute("aria-labelledby", title.id);
    const buttons = make("p", "unlock-buttons", "");
    const useIt = make("button", "button", "[ use it now ]"), close = make("button", "button", "[ nice! ]");
    useIt.addEventListener("click", () => { use(id); panel.close(); });
    close.addEventListener("click", () => panel.close());
    buttons.append(useIt, close);
    panel.append(make("p", "pane-title", `$ unlock ${id}`), title, make("p", "", unlocked), buttons);
    panel.addEventListener("close", () => panel.remove());
    document.body.append(panel);
    panel.showModal(); // the browser handles Esc and keyboard focus
  }

  // ---------- Konami code ----------
  const CODE = "up up down down left right left right b a".split(" ");
  const SWIPE = 30; // shortest swipe, in pixels

  let entered = [];
  function enter(...inputs) { // the accepted meanings of one key press or gesture
    entered = [...entered, inputs].slice(-CODE.length);
    if (entered.length < CODE.length || !entered.every((e, i) => e.includes(CODE[i]))) return;
    entered = [];
    unlock("amber");
  }
  addEventListener("keydown", (event) => {
    if (!event.repeat) enter(event.key.toLowerCase().replace("arrow", ""));
  });
  // On touchscreens: swipes for the arrows, two taps for B and A
  let from = null;
  addEventListener("touchstart", (event) => { from = event.touches.length === 1 ? event.touches[0] : null; }, { passive: true });
  addEventListener("touchend", (event) => {
    if (!from) return;
    const to = event.changedTouches[0], x = to.clientX - from.clientX, y = to.clientY - from.clientY;
    from = null;
    if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE) enter("b", "a");
    else if (Math.abs(x) > Math.abs(y)) enter(x > 0 ? "right" : "left");
    else enter(y > 0 ? "down" : "up");
  }, { passive: true });

  // The back button can restore a page drawn before the last change
  addEventListener("pageshow", (event) => { if (event.persisted) refresh(); });
  refresh();
  window.unlockTheme = unlock;
})();
