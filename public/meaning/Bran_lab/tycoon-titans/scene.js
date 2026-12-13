globalThis.Sky = ((canvas) => {
  'use strict';
  const ctx = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height;
  const bg = new Image(),
    towers = new Image();
  bg.src = globalThis.assets?.sky || 'art/sky.webp';
  towers.src = globalThis.assets?.towers || 'art/towers.webp';
  const pads = [
    [0.194, 0.321],
    [0.808, 0.321],
    [0.2, 0.713],
    [0.793, 0.713],
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let clock = 0,
    particles = [],
    raised = -1,
    time = 0;
  function pop(i) {
    raised = i;
    time = clock;
    const [x, y] = pads[i] || [0.5, 0.45];
    for (let j = 0; j < 42; j++)
      particles.push({
        x: x * w,
        y: y * h - 60,
        vx: Math.cos(j * 2.4) * (150 + j * 6),
        vy: Math.sin(j * 2.4) * 380 - 180,
        c: ['#ffe269', '#fff', '#c2ff61', '#34f0ff'][j % 4],
        age: 0,
      });
  }
  function draw(s, dt, battle) {
    clock += dt;
    if (!bg.naturalWidth || !towers.naturalWidth) return;
    ctx.drawImage(bg, 0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const lv = s.level[i];
      const x = w * pads[i][0],
        y = h * pads[i][1];
      const f = Math.min(1, (clock - time) * 2.5);
      const scale = raised === i && !reduced ? 1 + 0.15 * Math.sin(f * Math.PI) : 1;
      if (lv) {
        const size = (i < 2 ? 325 : 373) * scale * (lv === 1 ? 0.92 : lv === 2 ? 1 : 1.06);
        ctx.save();
        ctx.translate(x, y + size * 0.21);
        if (lv === 3) {
          ctx.shadowBlur = 28;
          ctx.shadowColor = '#ffdf32';
        }
        ctx.drawImage(
          towers,
          i * 443.5 + 3,
          lv > 1 ? 438 : 0,
          437,
          lv > 1 ? 449 : 421,
          -size / 2,
          -size * 0.92,
          size,
          size * 0.95,
        );
        ctx.restore();
      }
      if (!battle && !reduced && lv) {
        for (let j = 0; j < 3; j++) {
          const t = (clock * 0.32 + i * 0.26 + j * 0.33) % 1;
          const px = x + (w / 2 - x) * t,
            py = y + (h * 0.485 - y) * t - Math.sin(Math.PI * t) * 75;
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, 7);
          ctx.fillStyle = '#ffdf49';
          ctx.strokeStyle = '#a26513';
          ctx.lineWidth = 3;
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fff9b1';
          ctx.fillRect(px - 5, py - 6, 6, 5);
        }
      }
    }
    if (!reduced) {
      for (let i = 0; i < 27; i++) {
        const t = (i * 4.21 + clock * 0.26) % 1,
          x = ((i * 0.617 + 0.017 * clock) % 1) * w,
          y = (1 - t) * h;
        const r = (Math.sin(clock * 2 + i * 5) + 1) * 5 * Math.sin(t * Math.PI);
        ctx.fillStyle = 'rgba(255,255,230,.85)';
        ctx.beginPath();
        for (let j = 0; j < 8; j++) {
          const d = j % 2 ? 0.22 * r : r;
          ctx.lineTo(x + Math.cos(j * 0.7854) * d, y + Math.sin(j * 0.7854) * d * 1.4);
        }
        ctx.fill();
      }
      for (const p of particles) {
        p.age += dt;
        p.x += dt * p.vx;
        p.y += dt * p.vy;
        p.vy += dt * 700;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.age * 7);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = Math.max(0, 1 - p.age);
        ctx.fillRect(-6, -12, 12, 24);
        ctx.restore();
      }
    }
    particles = particles.filter((p) => !reduced && p.age < 1);
    if (battle) {
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (width && height) {
        ctx.save();
        ctx.scale(w / width, h / height);
        battle.draw(ctx, width, height);
        ctx.restore();
      }
    }
  }
  return { pads, draw, pop, reduced };
})(document.querySelector('canvas'));
