(() => {
  "use strict";

  const W = 960;
  const H = 580;
  const GRAVITY = 1150;
  const JUMP_VEL = -505;
  const MOVE_SPD = 255;
  const MAX_TILT = 38;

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
      sluices: [{ x: 335, y: 392, targetPlat: 1, active: false }],
      flags: [{ x: 855, y: 264, collected: false }]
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

  
  const levelPills = document.getElementById('levelPills');
  const btnRestart = document.getElementById('btnRestart');
  const hudTimer = document.getElementById('hudTimer');
  const hudScore = document.getElementById('hudScore');
  const hudFlags = document.getElementById('hudFlags');
  const hudTilt = document.getElementById('hudTilt');
  const hudSluice = document.getElementById('hudSluice');
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const rain = Array.from({ length: 65 }, () => ({ x: Math.random() * W, y: Math.random() * H, len: 10 + Math.random() * 14 }));
  let elapsed = 0, tilt = 0, activations = 0, revBanner = 0, spills = 0, score = 0;
  const keys = {};
  window.addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
  window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  const player = { x: 65, y: 440, vx: 0, vy: 0, w: 26, h: 36, onGround: false };

  function render(dt) {
    elapsed += dt;
    const md=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0);
    player.vx=md*MOVE_SPD;
    if((keys['w']||keys['arrowup']||keys[' '])&&player.onGround){player.vy=JUMP_VEL;player.onGround=false;}
    player.vy+=GRAVITY*dt;
    const py=player.y;player.x=Math.max(0,Math.min(W-player.w,player.x+player.vx*dt));player.y+=player.vy*dt;player.onGround=false;
    if(player.vy>=0){for(const pl of LEVELS[0].platforms){if(player.x+player.w-4>pl.x&&player.x+4<pl.x+pl.w&&py+player.h<=pl.y+8&&player.y+player.h>=pl.y){player.y=pl.y-player.h;player.vy=0;player.onGround=true;break;}}}
    for (const r of rain) {
      r.x -= 95 * dt; r.y += 420 * dt;
      if (r.y > H) { r.y = -20; r.x = Math.random() * (W + 80); }
      if (r.x < -20) r.x = W + 20;
    }
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0e221b"); grad.addColorStop(1, "#163529");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(18, 50, 38, 0.7)";
    ctx.beginPath(); ctx.moveTo(0, 360); ctx.lineTo(180, 210); ctx.lineTo(390, 320); ctx.lineTo(640, 175); ctx.lineTo(960, 300); ctx.lineTo(960, H); ctx.lineTo(0, H); ctx.fill();
    ctx.strokeStyle = "rgba(148, 210, 255, 0.22)"; ctx.lineWidth = 1.2; ctx.beginPath();
    for (const r of rain) { ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - 4, r.y + r.len); }
    ctx.stroke();

    for (const plat of LEVELS[0].platforms) {
      const isConv = plat.type === "conveyor", isSwitch = plat.type === "switchback";
      ctx.fillStyle = isConv ? "#1e3a4c" : isSwitch ? "#5a3d24" : "#284d3c";
      ctx.strokeStyle = isConv ? "#38bdf8" : isSwitch ? "#fbbf24" : "#5eead4";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 6); ctx.fill(); ctx.stroke();
      if (isConv) {
        ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 13px Segoe UI, sans-serif"; ctx.textAlign = "center";
        const sym = plat.dir > 0 ? "▶" : "◀";
        const offset = ((elapsed * 32 * plat.dir) % 28 + 28) % 28;
        for (let x = plat.x + 14 + offset; x < plat.x + plat.w - 10; x += 28) ctx.fillText(sym, x, plat.y + 16);
      }
    }

    for (const s of LEVELS[0].sluices) {
      ctx.save(); ctx.translate(s.x, s.y);
      ctx.fillStyle = "#183329"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-14, -8, 28, 40, 6); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(-14, -14); ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(-14, -14, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    for (const f of LEVELS[0].flags) {
      ctx.save(); ctx.translate(f.x, f.y);
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(0, -18); ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(26, -8); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  function runoffY(){return LEVELS[0].runoffBaseY - Math.sin(elapsed*1.4)*LEVELS[0].surgeAmp;}
  function drawPlayer(){const trim=(keys['e']?-1:0)+(keys['q']?1:0);tilt=Math.max(-MAX_TILT,Math.min(MAX_TILT,tilt+trim*1.5));ctx.fillStyle='#34d399';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(player.x,player.y,player.w,player.h,6);ctx.fill();ctx.stroke();}
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    render(dt);
    drawPlayer();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
