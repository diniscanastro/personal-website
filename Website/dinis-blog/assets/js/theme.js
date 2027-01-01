// Colour switch in the top bar. The colours themselves are at the top of css/main.css.
// head.html applies a saved choice before the page is drawn, so it doesn't flash green first.
(() => {
  const root = document.documentElement;
  const button = document.querySelector(".theme-switch");

  function apply(tokyo) {
    if (tokyo) root.dataset.theme = "tokyo"; else delete root.dataset.theme;
    button.setAttribute("aria-pressed", tokyo);
  }
  function saved() {
    try { return localStorage.getItem("theme") === "tokyo"; } catch { return root.dataset.theme === "tokyo"; }
  }

  button.addEventListener("click", () => {
    const tokyo = root.dataset.theme !== "tokyo";
    apply(tokyo);
    try { localStorage.setItem("theme", tokyo ? "tokyo" : "green"); } catch { /* storage blocked: lasts until the next page */ }
  });
  // The back button can restore a page drawn before the last switch
  addEventListener("pageshow", (event) => { if (event.persisted) apply(saved()); });

  apply(saved());
  button.hidden = false;
})();
