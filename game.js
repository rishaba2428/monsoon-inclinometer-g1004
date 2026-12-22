(() => {
  "use strict";

  const W = 960;
  const H = 580;
  const GRAVITY = 1150;
  const JUMP_VEL = -505;
  const MOVE_SPD = 255;
  const MAX_TILT = 38;

  // 5 Progressive Paddy-Sluice Platformer Levels
  // Every vertical jump step <= 85px and horizontal gap <= 145px (guaranteed reachable!)
  const LEVELS = [
    {
      id: 1,
      name: "Level 1: Upper Paddy Terrace",
      hint: "Guided Starter (No Timer) • Q/E balances plumb-bob • Press F (or click) on Sluice levers!",
      timeLimit: 0,
      runoffBaseY: 540,
      surgeAmp: 0,
      spawn: { x: 65, y: 440 },
      platforms: [
        { x: 25,  y: 485, w: 190, h: 24, type: "solid", tiltBias: 0 },
        { x: 255, y: 425, w: 170, h: 24, type: "switchback", tiltBias: 9 },
        { x: 470, y: 365, w: 175, h: 24, type: "conveyor", dir: 1, speed: 65, tiltBias: 4 },
        { x: 690, y: 300, w: 220, h: 24, type: "solid", tiltBias: 0 }
      ],
      sluices: [
        { x: 335, y: 392, targetPlat: 1, active: false }
      ],
      flags: [
        { x: 855, y: 264, collected: false }
      ]
    },
    {
      id: 2,
      name: "Level 2: Split-Lane Spillway",
      hint: "55s Countdown • Dual split-lane flags! Every 3rd sluice activation reverses conveyors!",
      timeLimit: 55,
      runoffBaseY: 540,
      surgeAmp: 10,
      spawn: { x: 55, y: 440 },
      platforms: [
        { x: 20,  y: 485, w: 165, h: 24, type: "solid", tiltBias: 0 },
        { x: 220, y: 420, w: 165, h: 24, type: "conveyor", dir: -1, speed: 85, tiltBias: 8 },
        { x: 425, y: 355, w: 155, h: 24, type: "switchback", tiltBias: 13 },
        // Upper lane
        { x: 610, y: 280, w: 155, h: 22, type: "conveyor", dir: 1, speed: 95, tiltBias: 7 },
        { x: 795, y: 215, w: 140, h: 22, type: "solid", tiltBias: 0 },
        // Lower split lane
        { x: 625, y: 430, w: 145, h: 22, type: "switchback", tiltBias: -12 },
        { x: 805, y: 470, w: 130, h: 22, type: "solid", tiltBias: 0 }
      ],
      sluices: [
        { x: 95,  y: 452, targetPlat: 2, active: false },
        { x: 495, y: 322, targetPlat: 5, active: false },
        { x: 695, y: 397, targetPlat: 2, active: false }
      ],
      flags: [
        { x: 870, y: 179, collected: false },
        { x: 870, y: 434, collected: false }
      ]
    },
    {
      id: 3,
      name: "Level 3: Steep Switchback Weir",
      hint: "60s Countdown • Grade steep terraces with Sluice levers before reaching both weir flags!",
      timeLimit: 60,
      runoffBaseY: 536,
      surgeAmp: 14,
      spawn: { x: 55, y: 440 },
      platforms: [
        { x: 20,  y: 485, w: 145, h: 24, type: "solid", tiltBias: 0 },
        { x: 195, y: 415, w: 145, h: 22, type: "switchback", tiltBias: 15 },
        { x: 375, y: 345, w: 160, h: 22, type: "conveyor", dir: -1, speed: 105, tiltBias: 8 },
        { x: 575, y: 275, w: 145, h: 22, type: "switchback", tiltBias: -15 },
        { x: 760, y: 210, w: 170, h: 22, type: "solid", tiltBias: 0 },
        // Lower East terrace
        { x: 575, y: 425, w: 165, h: 22, type: "conveyor", dir: 1, speed: 105, tiltBias: 9 },
        { x: 780, y: 465, w: 155, h: 22, type: "solid", tiltBias: 0 }
      ],
      sluices: [
        { x: 85,  y: 452, targetPlat: 1, active: false },
        { x: 265, y: 382, targetPlat: 3, active: false },
        { x: 455, y: 312, targetPlat: 1, active: false },
        { x: 650, y: 392, targetPlat: 3, active: false }
      ],
      flags: [
        { x: 880, y: 174, collected: false },
        { x: 865, y: 429, collected: false }
      ]
    },
    {
      id: 4,
      name: "Level 4: Overflowing Bunds",
      hint: "65s Countdown • Monsoon runoff surges higher! Time low-water crossings & balance tilt!",
      timeLimit: 65,
      runoffBaseY: 525,
      surgeAmp: 24,
      spawn: { x: 55, y: 415 },
      platforms: [
        { x: 20,  y: 465, w: 135, h: 24, type: "solid", tiltBias: 0 },
        { x: 190, y: 395, w: 140, h: 22, type: "conveyor", dir: -1, speed: 115, tiltBias: 11 },
        { x: 365, y: 325, w: 145, h: 22, type: "switchback", tiltBias: 16 },
        { x: 185, y: 250, w: 145, h: 22, type: "conveyor", dir: 1, speed: 110, tiltBias: -10 },
        { x: 25,  y: 185, w: 135, h: 22, type: "solid", tiltBias: 0 },
        // East sluice terrace
        { x: 555, y: 390, w: 155, h: 22, type: "switchback", tiltBias: -16 },
        { x: 755, y: 325, w: 175, h: 22, type: "conveyor", dir: 1, speed: 100, tiltBias: 8 }
      ],
      sluices: [
        { x: 80,  y: 432, targetPlat: 2, active: false },
        { x: 435, y: 292, targetPlat: 5, active: false },
        { x: 255, y: 217, targetPlat: 2, active: false },
        { x: 630, y: 357, targetPlat: 5, active: false }
      ],
      flags: [
        { x: 78,  y: 149, collected: false },
        { x: 880, y: 289, collected: false }
      ]
    },
    {
      id: 5,
      name: "Level 5: Monsoon Crest Mastery",
      hint: "70s Finale • 3-tier switchbacks, rapid conveyors, surge runoff & dual summit flags!",
      timeLimit: 70,
      runoffBaseY: 522,
      surgeAmp: 26,
      spawn: { x: 480, y: 420 },
      platforms: [
        { x: 405, y: 465, w: 150, h: 24, type: "solid", tiltBias: 0 },
        // West climb
        { x: 225, y: 400, w: 145, h: 22, type: "conveyor", dir: 1, speed: 120, tiltBias: -12 },
        { x: 40,  y: 330, w: 145, h: 22, type: "switchback", tiltBias: 17 },
        { x: 215, y: 255, w: 145, h: 22, type: "conveyor", dir: -1, speed: 120, tiltBias: 11 },
        { x: 35,  y: 185, w: 140, h: 22, type: "solid", tiltBias: 0 },
        // East climb
        { x: 590, y: 400, w: 145, h: 22, type: "conveyor", dir: -1, speed: 120, tiltBias: 12 },
        { x: 775, y: 330, w: 145, h: 22, type: "switchback", tiltBias: -17 },
        { x: 600, y: 255, w: 145, h: 22, type: "conveyor", dir: 1, speed: 120, tiltBias: -11 },
        { x: 785, y: 185, w: 140, h: 22, type: "solid", tiltBias: 0 }
      ],
      sluices: [
        { x: 480, y: 432, targetPlat: 2, active: false },
        { x: 110, y: 297, targetPlat: 6, active: false },
        { x: 845, y: 297, targetPlat: 2, active: false },
        { x: 285, y: 222, targetPlat: 6, active: false },
        { x: 670, y: 222, targetPlat: 2, active: false }
      ],
      flags: [
        { x: 90,  y: 149, collected: false },
        { x: 870, y: 149, collected: false }
      ]
    }
  ];

  // Procedural Web Audio FX
  const Sound = (() => {
    let ctx = null, muted = false;
    function tone(freq, dur, type = "sine", vol = 0.06, slide = null) {
      if (muted) return;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.type = type; o.frequency.setValueAtTime(freq, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur);
      } catch (e) {}
    }
    return {
      toggle: () => (muted = !muted),
      jump: () => tone(310, 0.11, "triangle", 0.05, 520),
      sluice: (rev) => rev ? tone(680, 0.22, "square", 0.06, 360) : tone(480, 0.12, "triangle", 0.06, 620),
      flag: () => { tone(587, 0.12, "triangle", 0.07); setTimeout(() => tone(880, 0.16, "triangle", 0.07), 80); },
      spill: () => tone(150, 0.25, "sawtooth", 0.07, 75),
      win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.2, "triangle", 0.08), i * 80)),
      lose: () => [320, 240, 170].forEach((f, i) => setTimeout(() => tone(f, 0.2, "sawtooth", 0.06), i * 110))
    };
  })();

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const hudFlags = document.getElementById("hudFlags");
  const hudTilt = document.getElementById("hudTilt");
  const tiltBox = document.getElementById("tiltBox");
  const hudSluice = document.getElementById("hudSluice");
  const hudTimer = document.getElementById("hudTimer");
  const timerBox = document.getElementById("timerBox");
  const hudScore = document.getElementById("hudScore");
  const levelTitle = document.getElementById("levelTitle");
  const levelHint = document.getElementById("levelHint");
  const levelPills = document.getElementById("levelPills");
  const overlay = document.getElementById("overlay");
  const modalBox = document.getElementById("modalBox");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMetrics = document.getElementById("modalMetrics");
  const modalActions = document.getElementById("modalActions");
  const btnRestart = document.getElementById("btnRestart");
  const btnMute = document.getElementById("btnMute");

  const keys = {};
  const state = {
    levelIdx: 0,
    status: "playing",
    totalScore: 0,
    cleared: new Set(),
    elapsed: 0,
    timeLeft: 0,
    activations: 0,
    revBanner: 0,
    spills: 0,
    player: { x: 65, y: 440, vx: 0, vy: 0, w: 26, h: 36, onGround: false, onPlat: null },
    tilt: 0,
    platforms: [],
    sluices: [],
    flags: [],
    rain: Array.from({ length: 65 }, () => ({ x: Math.random() * W, y: Math.random() * H, len: 10 + Math.random() * 14 }))
  };

  function buildPills() {
    levelPills.innerHTML = "";
    LEVELS.forEach((l, i) => {
      const b = document.createElement("button");
      b.className = "level-pill" + (i === state.levelIdx ? " active" : "") + (state.cleared.has(l.id) ? " cleared" : "");
      b.textContent = `L${l.id}`;
      b.title = l.name;
      b.onclick = () => loadLevel(i);
      levelPills.appendChild(b);
    });
  }

  function resetPlayerToSpawn() {
    const def = LEVELS[state.levelIdx];
    state.player = { x: def.spawn.x, y: def.spawn.y, vx: 0, vy: 0, w: 26, h: 36, onGround: false, onPlat: null };
    state.tilt = 0;
  }

  function loadLevel(idx) {
    state.levelIdx = idx;
    const def = LEVELS[idx];
    state.status = "playing";
    state.elapsed = 0;
    state.timeLeft = def.timeLimit;
    state.activations = 0;
    state.revBanner = 0;
    state.spills = 0;
    state.platforms = def.platforms.map((p) => ({ ...p, graded: false }));
    state.sluices = def.sluices.map((s) => ({ ...s, active: false }));
    state.flags = def.flags.map((f) => ({ ...f, collected: false }));
    resetPlayerToSpawn();

    levelTitle.textContent = def.name;
    levelHint.textContent = def.hint;
    overlay.classList.add("hidden");
    buildPills();
    syncHud();
  }

  function formatTime(s) {
    const c = Math.max(0, Math.ceil(s));
    return `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
  }

  function syncHud() {
    const def = LEVELS[state.levelIdx];
    const got = state.flags.filter((f) => f.collected).length;
    hudFlags.textContent = `${got} / ${state.flags.length}`;
    hudTilt.textContent = `${Math.round(state.tilt)}°`;
    hudSluice.textContent = `${state.activations} (${3 - (state.activations % 3)}→REV)`;
    hudScore.textContent = String(state.totalScore);

    tiltBox.classList.remove("warning", "danger");
    if (Math.abs(state.tilt) >= 28) tiltBox.classList.add("danger");
    else if (Math.abs(state.tilt) >= 18) tiltBox.classList.add("warning");

    timerBox.classList.remove("warning", "danger");
    if (def.timeLimit === 0) hudTimer.textContent = "PRACTICE";
    else {
      hudTimer.textContent = formatTime(state.timeLeft);
      if (state.timeLeft <= 10) timerBox.classList.add("danger");
      else if (state.timeLeft <= 20) timerBox.classList.add("warning");
    }
  }

  function activateSluice(s) {
    if (state.status !== "playing") return;
    s.active = !s.active;
    const plat = state.platforms[s.targetPlat];
    if (plat) plat.graded = !plat.graded;
    state.activations++;
    const reversed = state.activations % 3 === 0;
    if (reversed) {
      for (const p of state.platforms) {
        if (p.type === "conveyor") p.dir *= -1;
      }
      state.revBanner = 2.0;
    }
    Sound.sluice(reversed);
    syncHud();
  }

  function triggerNearbySluice() {
    const p = state.player;
    const pcx = p.x + p.w / 2, pcy = p.y + p.h / 2;
    for (const s of state.sluices) {
      if (Math.hypot(pcx - s.x, pcy - s.y) < 55) {
        activateSluice(s);
        return;
      }
    }
  }

  function triggerWin() {
    state.status = "won";
    const def = LEVELS[state.levelIdx];
    const isFinal = state.levelIdx === LEVELS.length - 1;
    const base = 500 + def.id * 150;
    const timeBonus = def.timeLimit > 0 ? Math.round(state.timeLeft * 12) : Math.max(80, 260 - Math.round(state.elapsed * 3));
    const cleanBonus = Math.max(0, 200 - state.spills * 40);
    const pts = base + timeBonus + cleanBonus;

    if (!state.cleared.has(def.id)) {
      state.totalScore += pts;
      state.cleared.add(def.id);
    } else {
      state.totalScore += Math.round(pts * 0.25);
    }
    syncHud();
    buildPills();
    Sound.win();

    modalBox.className = "modal win";
    modalBadge.textContent = isFinal ? "ALL 5 TERRACES GRADED" : `LEVEL ${def.id} CLEAR`;
    modalTitle.textContent = isFinal ? "Monsoon Crest Mastered!" : "Terraces Graded!";
    modalDesc.textContent = isFinal ? "All 5 hillside paddy sluices balanced without losing the plumb-bob!" : "All terrace flags secured safely above the monsoon runoff.";
    modalMetrics.innerHTML = `
      <div class="metric-chip"><span>SCORE</span><strong>+${pts}</strong></div>
      <div class="metric-chip"><span>SLUICES</span><strong>${state.activations}</strong></div>
      <div class="metric-chip"><span>SPILLS</span><strong>${state.spills}</strong></div>
    `;
    modalActions.innerHTML = "";
    const rep = document.createElement("button");
    rep.className = "btn btn-secondary";
    rep.textContent = "Replay";
    rep.onclick = () => loadLevel(state.levelIdx);
    modalActions.appendChild(rep);

    if (!isFinal) {
      const nxt = document.createElement("button");
      nxt.className = "btn btn-primary";
      nxt.textContent = `Next: Level ${def.id + 1} →`;
      nxt.onclick = () => loadLevel(state.levelIdx + 1);
      modalActions.appendChild(nxt);
    } else {
      const all = document.createElement("button");
      all.className = "btn btn-primary";
      all.textContent = "Play Again from L1";
      all.onclick = () => { state.totalScore = 0; state.cleared.clear(); loadLevel(0); };
      modalActions.appendChild(all);
    }
    overlay.classList.remove("hidden");
  }

  function triggerLose(reason) {
    state.status = "lost";
    syncHud();
    Sound.lose();
    modalBox.className = "modal lose";
    modalBadge.textContent = "STAGE FAILED";
    modalTitle.textContent = "Monsoon Surge!";
    modalDesc.textContent = reason;
    modalMetrics.innerHTML = `
      <div class="metric-chip"><span>FLAGS</span><strong>${state.flags.filter((f) => f.collected).length} / ${state.flags.length}</strong></div>
      <div class="metric-chip"><span>SPILLS</span><strong>${state.spills}</strong></div>
    `;
    modalActions.innerHTML = "";
    const ret = document.createElement("button");
    ret.className = "btn btn-primary";
    ret.textContent = "↻ Retry Level";
    ret.onclick = () => loadLevel(state.levelIdx);
    modalActions.appendChild(ret);
    overlay.classList.remove("hidden");
  }

  function runoffY() {
    const def = LEVELS[state.levelIdx];
    return def.runoffBaseY - Math.sin(state.elapsed * 1.4) * def.surgeAmp;
  }

  function update(dt) {
    // Animate rain
    for (const r of state.rain) {
      r.x -= 95 * dt;
      r.y += 420 * dt;
      if (r.y > H) { r.y = -20; r.x = Math.random() * (W + 80); }
      if (r.x < -20) r.x = W + 20;
    }

    if (state.status !== "playing") return;
    const def = LEVELS[state.levelIdx];
    state.elapsed += dt;
    if (state.revBanner > 0) state.revBanner = Math.max(0, state.revBanner - dt);

    if (def.timeLimit > 0) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; triggerLose("Countdown expired before grading all terrace flags."); return; }
    }

    const p = state.player;
    const moveDir = (keys["d"] || keys["arrowright"] ? 1 : 0) - (keys["a"] || keys["arrowleft"] ? 1 : 0);
    p.vx = moveDir * MOVE_SPD;

    // Conveyor push when standing on conveyor platform
    if (p.onGround && p.onPlat && p.onPlat.type === "conveyor") {
      p.vx += p.onPlat.dir * p.onPlat.speed;
    }

    if ((keys["w"] || keys["arrowup"] || keys[" "]) && p.onGround) {
      p.vy = JUMP_VEL;
      p.onGround = false;
      p.onPlat = null;
      Sound.jump();
    }

    p.vy += GRAVITY * dt;
    const prevY = p.y;
    p.x = Math.max(0, Math.min(W - p.w, p.x + p.vx * dt));
    p.y += p.vy * dt;

    // Platform top-edge collision
    p.onGround = false;
    p.onPlat = null;
    if (p.vy >= 0) {
      for (const plat of state.platforms) {
        if (p.x + p.w - 4 > plat.x && p.x + 4 < plat.x + plat.w) {
          if (prevY + p.h <= plat.y + 8 && p.y + p.h >= plat.y) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.onGround = true;
            p.onPlat = plat;
            break;
          }
        }
      }
    }

    // Plumb-bob tilt physics: switchback/ungraded platforms & movement induce tilt; Q/E trims it!
    const trim = (keys["e"] ? -1 : 0) + (keys["q"] ? 1 : 0);
    const platBias = p.onPlat ? (p.onPlat.graded ? p.onPlat.tiltBias * 0.25 : p.onPlat.tiltBias) : 0;
    const gust = def.id >= 4 ? Math.sin(state.elapsed * 2.1) * 5 : 0;
    state.tilt += (platBias + moveDir * 5 + gust) * dt + trim * 58 * dt;
    if (trim === 0 && Math.abs(platBias) < 1) {
      state.tilt *= Math.pow(0.45, dt);
    }

    if (Math.abs(state.tilt) >= MAX_TILT) {
      state.spills++;
      Sound.spill();
      resetPlayerToSpawn();
    }

    // Monsoon runoff hazard check
    if (p.y + p.h >= runoffY()) {
      state.spills++;
      Sound.spill();
      if (def.timeLimit > 0) {
        state.timeLeft = Math.max(0, state.timeLeft - 4);
        if (state.timeLeft <= 0) { triggerLose("Swept into overflowing monsoon runoff!"); return; }
      }
      resetPlayerToSpawn();
    }

    // Flag collection
    const pcx = p.x + p.w / 2, pcy = p.y + p.h / 2;
    for (const f of state.flags) {
      if (!f.collected && Math.hypot(pcx - f.x, pcy - f.y) < 32) {
        f.collected = true;
        Sound.flag();
      }
    }
    if (state.flags.every((f) => f.collected)) {
      triggerWin();
      return;
    }

    syncHud();
  }

  function render() {
    const def = LEVELS[state.levelIdx];
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0e221b");
    grad.addColorStop(1, "#163529");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Distant hillside silhouettes
    ctx.fillStyle = "rgba(18, 50, 38, 0.7)";
    ctx.beginPath();
    ctx.moveTo(0, 360); ctx.lineTo(180, 210); ctx.lineTo(390, 320); ctx.lineTo(640, 175); ctx.lineTo(960, 300); ctx.lineTo(960, H); ctx.lineTo(0, H);
    ctx.fill();

    // Monsoon rain streaks
    ctx.strokeStyle = "rgba(148, 210, 255, 0.22)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const r of state.rain) {
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - 4, r.y + r.len);
    }
    ctx.stroke();

    // Terrace platforms
    for (const plat of state.platforms) {
      const isConv = plat.type === "conveyor";
      const isSwitch = plat.type === "switchback";
      ctx.fillStyle = isConv ? "#1e3a4c" : isSwitch ? (plat.graded ? "#285842" : "#5a3d24") : "#284d3c";
      ctx.strokeStyle = isConv ? "#38bdf8" : isSwitch ? (plat.graded ? "#4ade80" : "#fbbf24") : "#5eead4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 6);
      ctx.fill();
      ctx.stroke();

      // Conveyor direction chevrons
      if (isConv) {
        ctx.fillStyle = "#7dd3fc";
        ctx.font = "bold 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        const sym = plat.dir > 0 ? "▶" : "◀";
        const offset = ((state.elapsed * 32 * plat.dir) % 28 + 28) % 28;
        for (let x = plat.x + 14 + offset; x < plat.x + plat.w - 10; x += 28) {
          ctx.fillText(sym, x, plat.y + 16);
        }
      }
    }

    // Sluice valve levers
    for (const s of state.sluices) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.fillStyle = "#183329";
      ctx.strokeStyle = s.active ? "#4ade80" : "#fbbf24";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-14, -8, 28, 40, 6);
      ctx.fill();
      ctx.stroke();

      // Lever arm
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(s.active ? 14 : -14, -14);
      ctx.stroke();

      ctx.fillStyle = s.active ? "#4ade80" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(s.active ? 14 : -14, -14, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#d1fae5";
      ctx.font = "bold 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SLUICE [F]", 0, -24);
      ctx.restore();
    }

    // Goal Flags
    for (const f of state.flags) {
      if (f.collected) continue;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.lineTo(0, -18);
      ctx.stroke();

      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(26, -8);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Player & Plumb-Bob Inclinometer Indicator
    const p = state.player;
    ctx.save();
    ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
    ctx.fillStyle = "#34d399";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 6);
    ctx.fill();
    ctx.stroke();

    // Plumb-bob gauge above player head
    ctx.save();
    ctx.translate(0, -34);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 18, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    ctx.rotate((state.tilt * Math.PI) / 180);
    ctx.strokeStyle = Math.abs(state.tilt) > 25 ? "#fb7185" : "#fbbf24";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 14);
    ctx.stroke();
    ctx.fillStyle = Math.abs(state.tilt) > 25 ? "#fb7185" : "#fbbf24";
    ctx.beginPath();
    ctx.arc(0, 14, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // Monsoon Runoff Water Level
    const ry = runoffY();
    ctx.fillStyle = "rgba(24, 119, 165, 0.72)";
    ctx.fillRect(0, ry, W, H - ry);
    ctx.strokeStyle = "#7dd3fc";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const wy = ry + Math.sin(x * 0.04 + state.elapsed * 5) * 4;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();

    // Reversal Banner on every 3rd sluice activation
    if (state.revBanner > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(251, 191, 36, ${Math.min(1, state.revBanner)})`;
      ctx.font = "800 22px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("⚡ 3rd SLUICE CYCLE — CONVEYORS REVERSED!", W / 2, 42);
      ctx.restore();
    }
  }

  canvas.addEventListener("click", (e) => {
    if (state.status !== "playing") return;
    const r = canvas.getBoundingClientRect();
    const mx = (e.clientX - r.left) * (W / r.width);
    const my = (e.clientY - r.top) * (H / r.height);
    for (const s of state.sluices) {
      if (Math.hypot(mx - s.x, my - s.y) < 36) {
        activateSluice(s);
        return;
      }
    }
  });

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
    if (!e.repeat && (k === "f" || k === "enter")) triggerNearbySluice();
    if (k === "r") loadLevel(state.levelIdx);
    keys[k] = true;
  });
  window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
  window.addEventListener("blur", () => { for (const k in keys) keys[k] = false; });

  btnRestart.onclick = () => loadLevel(state.levelIdx);
  btnMute.onclick = () => { btnMute.textContent = Sound.toggle() ? "🔇" : "🔊"; };

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  loadLevel(0);
  requestAnimationFrame(loop);
})();
