// Spinning ASCII donut, after Andy Sloane's donut.c (https://www.a1k0n.net/2011/07/20/donut-math.html).
// Replaces the art from ascii.txt, which stays visible when JavaScript is off.
(() => {
  // ---------- Easy things to change ----------
  const SHADES = ".,-~:;=!*#$@"; // darkest to brightest
  const BRIGHT = 5;              // shades from this position on use the bright colour
  const SPEED = 1;               // 2 is twice as fast
  const FPS = 20;
  const COLS = 39, ROWS = 16, SIZE = 25;

  const art = document.querySelector(".ascii");
  if (!art) return;

  const TUBE = 1, RING = 2, DISTANCE = 5;

  // The donut faces the viewer and turns by `angle` around its vertical axis, left to right
  function frame(angle) {
    const cosA = Math.cos(angle), sinA = Math.sin(angle);
    const shade = new Int8Array(COLS * ROWS).fill(-1);
    const depth = new Float32Array(COLS * ROWS);
    for (let t = 0; t < 2 * Math.PI; t += 0.07) {     // around the tube
      const cosT = Math.cos(t), sinT = Math.sin(t);
      for (let p = 0; p < 2 * Math.PI; p += 0.025) {  // around the ring
        const cosP = Math.cos(p), sinP = Math.sin(p);
        const flatX = (RING + TUBE * cosT) * cosP, flatZ = TUBE * sinT;
        const x = flatX * cosA - flatZ * sinA;
        const y = (RING + TUBE * cosT) * sinP;
        const near = 1 / (DISTANCE + flatX * sinA + flatZ * cosA);
        const col = Math.floor(COLS / 2 + SIZE * near * x);
        const row = Math.floor(ROWS / 2 - SIZE / 2 * near * y); // characters are twice as tall as wide
        if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
        const i = row * COLS + col;
        if (near <= depth[i]) continue;
        depth[i] = near;
        // Which way the surface faces, lit from the upper left behind the viewer
        const normalX = cosT * cosP * cosA - sinT * sinA;
        const normalY = cosT * sinP;
        const normalZ = cosT * cosP * sinA + sinT * cosA;
        const light = (-0.6 * normalX + 0.8 * normalY - normalZ) / Math.SQRT2; // 1 is fully lit
        shade[i] = Math.max(0, Math.min(SHADES.length - 1, Math.floor(light * SHADES.length)));
      }
    }
    let html = "", bold = false;
    for (let i = 0; i < shade.length; i++) {
      const wantsBold = shade[i] >= BRIGHT;
      if (wantsBold !== bold) { html += wantsBold ? "<b>" : "</b>"; bold = wantsBold; }
      html += shade[i] < 0 ? " " : SHADES[shade[i]];
      if (i % COLS === COLS - 1) html += "\n";
    }
    return html + (bold ? "</b>" : "");
  }

  let elapsed = 0, last = 0, paused = false, visible = true, running = false;
  const draw = () => { art.innerHTML = frame(0.5 + elapsed * SPEED); };

  function tick(now) {
    if (paused || !visible) { running = false; return; }
    if (now - last >= 1000 / FPS - 2) {
      elapsed += Math.min(now - last, 100) / 1000 * (art.dataset.spin || 1); // no jump after switching tabs. lights.js sets the spin
      last = now;
      draw();
    }
    requestAnimationFrame(tick);
  }
  function start() {
    if (running || paused || !visible) return;
    running = true;
    requestAnimationFrame((now) => { last = now; requestAnimationFrame(tick); });
  }

  // Visitors who ask for less motion get a still donut until they press play
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ascii-toggle";
  const label = () => {
    button.textContent = paused ? "[play]" : "[pause]";
    button.setAttribute("aria-label", paused ? "Play donut animation" : "Pause donut animation");
  };
  button.addEventListener("click", () => { paused = !paused; label(); start(); });
  label();
  art.after(button);

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(art);
  draw();
  start();
})();
