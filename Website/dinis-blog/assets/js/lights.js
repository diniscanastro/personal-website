// Easter egg: click the donut for a Formula 1 start. Fast reactions unlock the OutRun theme.
(() => {
  // ---------- Easy things to change ----------
  const LIMIT = 250;             // milliseconds to beat
  const TOUCH_LIMIT = 300;       // touchscreens respond more slowly
  const LIGHTS = 5;
  const INTERVAL = 800;          // milliseconds between lights
  const HOLD = [500, 3000];      // shortest and longest wait before they go out
  const SPIN = 6;                // how much faster the donut spins meanwhile

  const art = document.querySelector(".ascii");
  if (!art) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "donut-button";
  button.setAttribute("aria-label", "Donut");
  const board = document.createElement("div");
  board.className = "lights";
  board.hidden = true;
  board.innerHTML = `<div aria-hidden="true">${"<i></i>".repeat(LIGHTS)}</div><p role="status"></p>`;
  const lamps = board.querySelectorAll("i"), message = board.querySelector("p");
  art.after(button, board);

  let state = "idle"; // idle, waiting (for the lights to go out) or go
  let timer = 0, outAt = 0, endedAt = -Infinity;

  const show = (lit) => lamps.forEach((lamp, i) => lamp.classList.toggle("on", i < lit));

  function start() {
    state = "waiting";
    board.hidden = false;
    message.textContent = "Click when the lights go out";
    art.dataset.spin = SPIN;
    button.focus({ preventScroll: true });
    clearTimeout(timer);
    show(0);
    let lit = 0;
    const next = () => {
      show(++lit);
      timer = lit < LIGHTS
        ? setTimeout(next, INTERVAL)
        : setTimeout(() => requestAnimationFrame(lightsOut), HOLD[0] + Math.random() * (HOLD[1] - HOLD[0]));
    };
    timer = setTimeout(next, INTERVAL);
  }

  function lightsOut() {
    if (state !== "waiting") return;
    show(0);
    outAt = performance.now();
    state = "go";
  }

  function finish(text) {
    state = "idle";
    endedAt = performance.now();
    delete art.dataset.spin;
    clearTimeout(timer);
    message.textContent = text;
    timer = setTimeout(() => { board.hidden = true; }, text ? 5000 : 0);
  }

  function react(event, limit) {
    if (state === "waiting") return finish("Jump start! Click to try again");
    const time = Math.max(0, Math.round(event.timeStamp - outAt));
    if (time >= limit) return finish(`${time} ms. Limit: ${limit} ms. Try again?`);
    finish(`${time} ms. Fast!`);
    window.unlockTheme("outrun");
  }

  // Reacting counts from the press. The click that follows it must not start another round.
  button.addEventListener("pointerdown", (event) => {
    if (state !== "idle") react(event, event.pointerType === "touch" ? TOUCH_LIMIT : LIMIT);
  });
  button.addEventListener("keydown", (event) => {
    if (state === "idle" || event.repeat) return;
    if (event.key === "Escape") finish("");
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    react(event, LIMIT);
  });
  button.addEventListener("click", () => {
    if (state === "idle" && performance.now() - endedAt > 400) start();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && state !== "idle") finish(""); });
})();
