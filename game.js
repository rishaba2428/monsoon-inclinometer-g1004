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
    }
  ];

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const rain = Array.from({ length: 65 }, () => ({ x: Math.random() * W, y: Math.random() * H, len: 10 + Math.random() * 14 }));

  function render(dt) {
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
    }
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    render(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
