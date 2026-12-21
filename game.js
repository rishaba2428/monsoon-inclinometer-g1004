(() => {
  "use strict";

  const W = 960;
  const H = 580;
  const GRAVITY = 1150;
  const JUMP_VEL = -505;
  const MOVE_SPD = 255;
  const MAX_TILT = 38;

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
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    render(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
