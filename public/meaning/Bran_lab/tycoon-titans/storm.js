// Sky defense runs only when the host steps it. Coordinates are fractions of the map.
window.TitanStorm = (() => {
  'use strict';

  const HZ = 60,
    TAU = Math.PI * 2;
  const HQ = { x: 0.5, y: 0.45 };
  const ports = [
    [0.21, 0.12],
    [0.5, 0.12],
    [0.79, 0.12],
    [0.92, 0.28],
    [0.92, 0.49],
    [0.92, 0.72],
    [0.77, 0.86],
    [0.5, 0.86],
    [0.23, 0.86],
    [0.08, 0.72],
    [0.08, 0.49],
    [0.08, 0.28],
  ];
  const cyan = '#5af2ff',
    lime = '#bcff5f',
    pink = '#ff628f';

  function create({ wave = 1, armor = 0, onFinish = () => {}, onHit = () => {} } = {}) {
    const level = Math.min(4, Math.max(1, wave | 0));
    const defense = Math.min(5, Math.max(0, armor | 0));
    const total = 7 + level * 4;
    const lastSpawn = 720 + (level - 1) * 49;
    const travel = 194 - level * 13;
    const end = lastSpawn + travel;
    const reload = [282, 210, 168, 138, 117, 92][defense];
    let frame = 0,
      elapsed = 0,
      nextShot = reload,
      nextPulse = 0;
    let stopped = 0,
      escaped = 0,
      done = false,
      cursor = 0;
    let width = 850,
      height = 540;
    let enemies = [],
      effects = [];

    // Send pairs at the start and finish. Distinct lanes keep clusters tappable.
    const schedule = Array.from({ length: total }, (_, id) => {
      const [sx, sy] = ports[(level * 3 + 7 + id * 5) % ports.length];
      const start = Math.round(lastSpawn * Math.max(0, Math.min(1, (id - 1) / (total - 3))));
      const due = start + travel - (id === total - 1 ? 0 : (id * 17 + 9) % 21);
      return { id, start, due, sx, sy, x: sx, y: sy };
    });

    function spawn() {
      while (cursor < total && schedule[cursor].start <= frame) {
        enemies.push(schedule[cursor++]);
      }
    }
    spawn();

    function finishIfReady() {
      if (!done && stopped + escaped === total) {
        done = true;
        onFinish({ stopped, total });
      }
    }

    function effect(kind, point, life, color) {
      effects.push({ kind, x: point.x, y: point.y, born: frame, life, color });
    }

    function clearClouds(targets, kind) {
      if (kind === 'pulse') {
        nextPulse = frame + 4 * HZ;
        effect(kind, HQ, 33, cyan);
      }
      if (kind === 'auto') {
        nextShot = frame + reload;
        effect(kind, targets[0], 13, lime);
      }
      for (const target of targets) effect('burst', target, 26, kind === 'auto' ? lime : cyan);
      stopped += targets.length;
      enemies = enemies.filter((e) => !targets.includes(e));
      onHit();
      finishIfReady();
      return true;
    }

    function tick() {
      frame++;
      spawn();
      effects = effects.filter((f) => frame - f.born < f.life);
      for (const e of enemies) {
        const t = (frame - e.start) / (e.due - e.start);
        const progress = (0.62 * t + 0.38 * t * t) * 0.86;
        const bend = Math.sin(t * Math.PI) * (e.id % 2 ? 0.12 : -0.12);
        const dx = HQ.x - e.sx,
          dy = HQ.y - e.sy;
        e.x = e.sx + dx * progress - dy * bend;
        e.y = e.sy + dy * progress + dx * bend;
      }
      if (enemies.length && frame >= nextShot) {
        const closest = enemies.reduce((a, b) => (a.due <= b.due ? a : b));
        clearClouds([closest], 'auto');
      }
      enemies = enemies.filter((e) => {
        if (frame < e.due) return true;
        escaped++;
        effect('leak', HQ, 27, pink);
        return false;
      });
      finishIfReady();
    }

    function step(dt) {
      if (done || !Number.isFinite(dt) || dt <= 0) return;
      elapsed = Math.min(end, elapsed + dt * HZ);
      while (!done && frame < Math.floor(elapsed + 1e-8)) tick();
    }

    function size() {
      return Math.max(0.73, Math.min(width, height) / 373);
    }

    function tap(x, y) {
      if (done || !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > 1 || y > 1)
        return false;
      let best,
        radius = Math.max(33, size() * 38);
      for (const e of enemies) {
        const distance = Math.hypot((x - e.x) * width, (y - e.y) * height);
        if (distance <= radius) {
          radius = distance;
          best = e;
        }
      }
      return best ? clearClouds([best], 'tap') : false;
    }

    function pulse() {
      if (done || frame < nextPulse || !enemies.length) return false;
      return clearClouds(enemies, 'pulse');
    }

    function snapshot() {
      const seconds = (ticks) => Math.ceil(Math.max(0, ticks) / (HZ / 10)) / 10;
      return {
        stopped,
        total,
        escaped,
        remaining: done ? 0 : seconds(end - frame),
        cooldown: done ? 0 : seconds(nextPulse - frame),
        enemies: enemies.map(({ x, y, due }) => ({ x, y, incoming: seconds(due - frame) })),
      };
    }

    function draw(ctx, w, h) {
      if (w <= 0 || h <= 0) return;
      width = w;
      height = h;
      const cx = w * HQ.x,
        cy = h * HQ.y,
        s = size();
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.clip();
      ctx.lineJoin = ctx.lineCap = 'round';
      const fog = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(w, h) * 0.53);
      fog.addColorStop(0, 'rgba(7, 13, 47, 0.20)');
      fog.addColorStop(0.5, 'rgba(9, 13, 52, 0.50)');
      fog.addColorStop(1, 'rgba(21, 8, 60, 0.78)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);

      // Each shield arc lights as the automatic interceptor charges.
      const r = s * (34 + 1.2 * Math.sin(frame / 12));
      disk(ctx, cx, cy, r, '#00d7fa31');
      ring(ctx, cx, cy, r, '#aafaffbf', 1.6 * s);
      ring(ctx, cx, cy, r + 4 * s, '#071235ba', 3 * s);
      ring(
        ctx,
        cx,
        cy,
        r + 4 * s,
        lime,
        2.6 * s,
        -TAU / 4,
        TAU * Math.min(1, 1 - (nextShot - frame) / reload),
      );
      for (let i = 0; i < defense; i++) {
        const a = (i * TAU) / defense + frame / 65;
        const ax = cx + Math.cos(a) * r,
          ay = cy + Math.sin(a) * r;
        disk(ctx, ax, ay, 4.7 * s, '#143156');
        disk(ctx, ax, ay, 3 * s, lime);
      }

      for (const e of enemies) {
        const x = e.x * w,
          y = e.y * h;
        const t = frame / 11 + e.id * 8;
        const urgent = e.due - frame < 40;
        const scale = s * (1 + 0.04 * Math.sin(t) + (urgent ? 0.08 : 0));
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.rotate(0.095 * Math.sin(t * 1.3));
        cloud(ctx, urgent, t);
        ctx.restore();
      }

      for (const f of effects) {
        const t = (frame - f.born) / f.life;
        const x = f.x * w,
          y = f.y * h;
        ctx.globalAlpha = 1 - t;
        if (f.kind === 'auto') {
          for (const [color, line] of [
            [lime, 7 * s],
            ['#fff', 3 * s],
          ]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x, y);
            ctx.strokeStyle = color;
            ctx.lineWidth = line;
            ctx.stroke();
          }
        } else if (f.kind === 'pulse') {
          const reach = (0.02 + t * (2 - t)) * Math.hypot(w, h) * 0.58;
          disk(ctx, cx, cy, reach, '#35dcff55');
          ring(ctx, cx, cy, reach, cyan, 9 * s);
          ring(ctx, cx, cy, reach, '#fff', 3 * s);
        } else {
          const radius = (f.kind === 'leak' ? 34 + t * 38 : 13 + t * 29) * s;
          ring(ctx, x, y, radius, f.color, (1 - t) * 7 * s);
          disk(ctx, x, y, (1 - t) * 22 * s, '#ffffffda');
          for (let i = 0; i < 9; i++) {
            const a = (TAU * i) / 9;
            const d = radius * (i % 2 ? 1.6 : 1.25);
            disk(ctx, x + d * Math.cos(a), y + d * Math.sin(a), 3.2 * s, i % 2 ? '#fff' : f.color);
          }
        }
      }
      ctx.restore();
    }
    return { step, draw, pulse, tap, snapshot };
  }

  function disk(ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function ring(ctx, x, y, r, color, width, start = 0, sweep = TAU) {
    ctx.beginPath();
    ctx.arc(x, y, r, start, start + sweep);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function cloud(ctx, urgent, t) {
    const edge = urgent ? '#ff9582' : '#ffcfff';
    const aura = ctx.createRadialGradient(0, 0, 13, 0, 0, 41);
    aura.addColorStop(0, urgent ? '#ff266dcb' : '#b122ffb8');
    aura.addColorStop(1, '#bc23ff00');
    disk(ctx, 0, 0, 41, aura);
    const puff = ctx.createLinearGradient(-5, -21, 0, 17);
    puff.addColorStop(0, urgent ? '#ff708b' : '#e99aff');
    puff.addColorStop(0.35, '#974bfa');
    puff.addColorStop(0.65, '#5622bf');
    puff.addColorStop(1, '#210d6b');
    ctx.beginPath();
    ctx.moveTo(-17, 15);
    ctx.bezierCurveTo(-34, 14, -33, -8, -17, -9);
    ctx.bezierCurveTo(-14, -25, 8, -26, 12, -12);
    ctx.bezierCurveTo(21, -16, 27, -9, 25, -3);
    ctx.bezierCurveTo(35, 4, 28, 17, 17, 15);
    ctx.bezierCurveTo(9, 20, -9, 19, -17, 15);
    ctx.closePath();
    ctx.strokeStyle = '#1b0844';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = edge;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.fillStyle = puff;
    ctx.fill();
    ring(ctx, -3, -7, 11, '#fffaffaa', 2.3, 3.52, 1.25);
    ring(ctx, -17, 2, 8, '#f8c8ff9c', 2.1, 3.62, 1.13);

    for (const sign of [-1, 1]) {
      ctx.save();
      ctx.scale(sign, 1);
      ctx.beginPath();
      ctx.moveTo(3, 3);
      ctx.lineTo(17, -3);
      ctx.bezierCurveTo(19, 10, 6, 12, 3, 3);
      ctx.closePath();
      ctx.strokeStyle = '#251056';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = urgent ? '#ffdc65' : '#b4ffff';
      ctx.fill();
      ctx.restore();
    }
    ctx.translate(0, 1.4 * Math.sin(t * 2));
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(9, 10);
    ctx.lineTo(3, 18);
    ctx.lineTo(10, 18);
    ctx.lineTo(-6, 31);
    ctx.lineTo(-2, 21);
    ctx.lineTo(-10, 21);
    ctx.closePath();
    ctx.strokeStyle = '#29124d';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#ffe659';
    ctx.fill();
  }

  return { create };
})();
