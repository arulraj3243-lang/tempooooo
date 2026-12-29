(() => {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;

  const state = {
    started: false,
    bpm: 100,
    beatTime: 0,
    beatCount: 0,
    pulse: 0,
    lastTime: 0,
  };

  function startGame() {
    state.started = true;
    state.beatTime = 0;
    state.beatCount = 0;
    state.pulse = 1;
  }

  function update(dt) {
    const beatInterval = 60 / state.bpm;
    state.beatTime += dt;
    if (state.beatTime >= beatInterval) {
      state.beatTime -= beatInterval;
      state.beatCount += 1;
      state.pulse = 1;
    }
    state.pulse = Math.max(0, state.pulse - dt * 3.2);
  }

  function render() {
    // Background
    ctx.fillStyle = "#14182b";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Subtle beat grid
    ctx.strokeStyle = `rgba(110, 140, 255, ${0.08 + state.pulse * 0.14})`;
    ctx.lineWidth = 1;
    for (let x = 0; x <= WIDTH; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y <= HEIGHT; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }

    // Center title card
    const radius = 58 + state.pulse * 12;
    ctx.beginPath();
    ctx.arc(WIDTH / 2, HEIGHT / 2 - 40, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(124, 247, 212, ${0.35 + state.pulse * 0.55})`;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#eef2ff";
    ctx.font = "bold 46px system-ui, sans-serif";
    ctx.fillText("TEMPO TOWER", WIDTH / 2, HEIGHT / 2 - 26);

    ctx.fillStyle = "#9fb0ff";
    ctx.font = "16px system-ui, sans-serif";
    ctx.fillText("G0372 — Phase 1 Scaffold Ready", WIDTH / 2, HEIGHT / 2 + 12);

    ctx.fillStyle = "#7cf7d4";
    ctx.font = "18px system-ui, sans-serif";
    const promptText = state.started
      ? `Beat #${state.beatCount} (${state.bpm} BPM)`
      : "Press ENTER or SPACE to test beat pulse";
    ctx.fillText(promptText, WIDTH / 2, HEIGHT / 2 + 76);

    // Footer HUD
    ctx.fillStyle = "rgba(238, 242, 255, 0.65)";
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText(
      "index.html • style.css • game.js linked",
      WIDTH / 2,
      HEIGHT - 24
    );
  }

  function loop(timestamp) {
    if (!state.lastTime) state.lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000);
    state.lastTime = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.addEventListener("keydown", (event) => {
    if (event.code === "Enter" || event.code === "Space") {
      event.preventDefault();
      if (!state.started) startGame();
    }
  });

  requestAnimationFrame(loop);
})();
