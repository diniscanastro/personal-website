// Easter egg: click the name on the homepage a few times quickly.
(() => {
  // ---------- Easy things to change ----------
  const CLICKS = 3;
  const SECONDS = 5;  // total, including the fade out
  const SPEED = 20;   // characters each column falls per second
  const SIZE = 18;    // character size in pixels
  const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモラリルレロワン0123456789:.=*+-<>";

  const MAX_GAP = 500; // milliseconds allowed between clicks
  const FADE = 0.8;    // seconds

  const name = document.querySelector(".info-name");
  if (!name) return;

  let clicks = 0, lastClick = -Infinity, stop = null;

  // Repeated clicks would otherwise select the name
  name.addEventListener("mousedown", (event) => { if (event.detail > 1) event.preventDefault(); });
  name.addEventListener("click", () => {
    const now = performance.now();
    clicks = now - lastClick <= MAX_GAP ? clicks + 1 : 1;
    lastClick = now;
    if (clicks < CLICKS) return;
    clicks = 0;
    if (!stop && !matchMedia("(prefers-reduced-motion: reduce)").matches) rain();
  });

  function rain() {
    const colors = getComputedStyle(document.documentElement);
    const bg = colors.getPropertyValue("--bg"), fg = colors.getPropertyValue("--fg"), head = colors.getPropertyValue("--text");
    const width = innerWidth, height = innerHeight, scale = devicePixelRatio || 1;

    const canvas = document.createElement("canvas");
    canvas.className = "matrix";
    canvas.setAttribute("aria-hidden", "true");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.font = `${SIZE}px monospace`;
    document.body.append(canvas);

    const rows = Math.ceil(height / SIZE);
    const random = () => CHARS[Math.floor(Math.random() * CHARS.length)];
    // Each column starts somewhere above the screen, so they don't fall in a line
    const drops = Array.from({ length: Math.ceil(width / SIZE) }, () => ({ row: -Math.floor(Math.random() * rows), char: random() }));

    function step() {
      ctx.globalAlpha = 0.09; // older characters fade into the background
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      drops.forEach((drop, i) => {
        ctx.fillStyle = fg;
        ctx.fillText(drop.char, i * SIZE, drop.row * SIZE);
        drop.row++;
        drop.char = random();
        ctx.fillStyle = head;
        ctx.fillText(drop.char, i * SIZE, drop.row * SIZE);
        if (drop.row > rows && Math.random() < 0.1) drop.row = 0;
      });
    }

    let first = null, steps = 0;
    function tick(now) {
      if (!stop) return;
      first ??= now;
      const elapsed = (now - first) / 1000;
      if (elapsed >= SECONDS) return stop();
      const due = Math.floor(elapsed * SPEED);
      if (due > steps) { steps = due; step(); }
      canvas.style.opacity = Math.min(1, (SECONDS - elapsed) / FADE);
      requestAnimationFrame(tick);
    }

    const onKey = (event) => { if (event.key === "Escape") stop(); };
    stop = () => {
      stop = null;
      canvas.remove();
      removeEventListener("keydown", onKey);
    };
    addEventListener("keydown", onKey);
    canvas.addEventListener("click", () => stop?.());
    requestAnimationFrame(tick);
  }
})();
