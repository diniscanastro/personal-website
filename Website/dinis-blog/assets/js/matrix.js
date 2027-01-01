// Easter egg: a white rabbit hides in an empty line of the neofetch pane. Clicking it starts
// the rain and unlocks the green theme.
(() => {
  // ---------- Easy things to change ----------
  const SECONDS = 5;  // total, including the fade out
  const SPEED = 20;   // characters each column falls per second
  const SIZE = 18;    // character size in pixels
  const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモラリルレロワン0123456789:.=*+-<>";

  const FADE = 0.8;   // seconds

  // Always green, whatever the theme
  const BG = "#0d180a", FG = "#7fee64", HEAD = "#cfe8c6";

  const lines = document.querySelectorAll(".blank");
  if (!lines.length) return;

  let stop = null;

  // A different empty line and position on every visit
  const rabbit = document.createElement("button");
  rabbit.type = "button";
  rabbit.className = "rabbit";
  rabbit.textContent = "(\\_/)";
  rabbit.setAttribute("aria-label", "White rabbit");
  rabbit.style.left = `calc(${Math.random()} * (100% - 5ch))`;
  lines[Math.floor(Math.random() * lines.length)].append(rabbit);

  rabbit.addEventListener("click", () => {
    if (stop) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) window.unlockTheme("green");
    else rain();
  });

  function rain() {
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
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      drops.forEach((drop, i) => {
        ctx.fillStyle = FG;
        ctx.fillText(drop.char, i * SIZE, drop.row * SIZE);
        drop.row++;
        drop.char = random();
        ctx.fillStyle = HEAD;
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
      window.unlockTheme("green");
    };
    addEventListener("keydown", onKey);
    canvas.addEventListener("click", () => stop?.());
    requestAnimationFrame(tick);
  }
})();
