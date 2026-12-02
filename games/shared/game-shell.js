// Shared helpers for playable 2D games
window.GameShell = (() => {
  const BLOCKED_KEYS = new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Space",
    " ",
  ]);

  function preventScrollKeys() {
    window.addEventListener(
      "keydown",
      (e) => {
        if (
          BLOCKED_KEYS.has(e.key) ||
          BLOCKED_KEYS.has(e.code)
        ) {
          const tag = document.activeElement?.tagName;
          if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
            e.preventDefault();
          }
        }
      },
      { passive: false }
    );
  }

  function loadBest(key, fallback = 0) {
    try {
      const v = localStorage.getItem("game2d_best_" + key);
      return v !== null ? Number(v) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveBest(key, val) {
    try {
      localStorage.setItem("game2d_best_" + key, String(val));
    } catch {
      // ignore
    }
  }

  // Subtle optional Web Audio blip without external assets
  let audioCtx = null;
  function tone(freq = 440, dur = 0.06, type = "sine", vol = 0.04) {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {
      // ignore audio errors
    }
  }

  preventScrollKeys();

  return { loadBest, saveBest, tone };
})();
