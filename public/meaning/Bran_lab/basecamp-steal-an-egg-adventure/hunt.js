/* Egg Empire IRL · An orbital relay run, drawn and played entirely on this device. */
(() => {
  'use strict';

  const W = 900, H = 600, CELL = 16;
  const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const pos = (x, y) => ({ x, y });
  const TAU = Math.PI * 2;
  const shore = [[61,335],[80,276],[107,226],[160,184],[232,155],[314,141],[370,118],[437,118],[498,93],[551,93],[612,72],[682,82],[717,105],[778,116],[816,147],[838,191],[838,224],[859,267],[852,312],[826,347],[826,391],[781,420],[749,452],[701,477],[631,488],[578,511],[505,526],[453,518],[382,535],[328,516],[264,512],[204,487],[166,467],[120,453],[99,424],[71,400],[59,366]];
  const layouts = [
    { gate:[143,357], guard:[755,211], nests:[[333,446],[608,339],[691,177]],
      pools:[[458,320,73,43],[644,418,44,23]], breezes:[[254,349],[456,397],[553,233]],
      trails:[
        [[123,362],[199,366,233,361,282,368],[331,374,336,420,334,448]],
        [[279,368],[319,386,388,401,443,398],[502,395,547,356,610,342],[652,330,715,304,741,264]],
        [[290,368],[339,356,340,298,373,271],[414,235,506,248,555,232],[612,216,636,193,692,180]],
        [[551,233],[609,233,606,292,610,342]]
      ] },
    { gate:[147,365], guard:[770,236], nests:[[309,251],[611,388],[712,205]],
      pools:[[448,281,54,100],[646,431,45,26]], breezes:[[259,340],[448,279],[597,282]],
      trails:[
        [[144,366],[207,362,228,327,265,307],[294,291,294,268,310,252]],
        [[263,308],[330,281,377,280,449,280],[505,280,550,284,593,283],[645,279,675,238,713,205]],
        [[264,310],[320,337,345,395,434,402],[506,406,561,393,612,387]],
        [[593,282],[569,313,569,361,612,387]]
      ] },
    { gate:[150,349], guard:[772,317], nests:[[316,446],[554,202],[717,291]],
      pools:[[397,261,60,59],[470,404,79,40],[643,318,43,42]], breezes:[[260,388],[467,321],[566,257]],
      trails:[
        [[144,351],[192,375,227,388,260,388],[292,392,309,428,317,446]],
        [[171,353],[240,349,280,332,327,337],[382,345,432,326,469,324],[519,318,531,279,562,257],[569,239,566,212,554,201]],
        [[459,326],[493,337,551,362,593,373],[667,386,705,344,719,291]],
        [[558,254],[621,248,668,246,719,291]]
      ] }
  ];
  const palettes = [
    { sky:'#020713', nebula:'#173d5c', deck:'#394c5a', floor:'#435a67', seam:'#273948', line:'#627a85', track:'#637b85', metal:'#273946', edge:'#97b4bb', glow:'#62e5ef', pit:'#0b2335', energy:'#38b6c5', orbit:'#387da0', code:'VX / 01' },
    { sky:'#10080e', nebula:'#5c2830', deck:'#52494a', floor:'#65534c', seam:'#3b3539', line:'#82716a', track:'#8d7564', metal:'#453c40', edge:'#cab49e', glow:'#ffba70', pit:'#351d25', energy:'#f16e3a', orbit:'#b77c5a', code:'HF / 02' },
    { sky:'#070919', nebula:'#342655', deck:'#3d4259', floor:'#4e526d', seam:'#2b3046', line:'#686e8a', track:'#767d98', metal:'#30344b', edge:'#babdd3', glow:'#9fe8ff', pit:'#15162e', energy:'#ad7bff', orbit:'#8079c7', code:'ER / 03' }
  ];
  const rarityInk = ['#a6fb78','#63eaff','#ffd273'];
  const eggSkin = [
    ['#285849','#51b493','#b2ffd0'],['#243c7a','#4289cc','#c0ffff'],['#814630','#d79848','#fff5ab']
  ];

  function randomSource(seed) {
    let value = (Number.isFinite(seed) ? seed : Math.random() * 4294967295) >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let t = Math.imul(value ^ value >>> 15, 1 | value);
      t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function inIsland(x, y) {
    let inside = false;
    for (let i = 0, j = shore.length - 1; i < shore.length; j = i++) {
      const a = shore[i], b = shore[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    }
    return inside;
  }

  function create({ canvas, biome = 0, speedBonus = 0, trial = false, onFinish = () => {}, onUpdate = () => {}, onSound = () => {}, seed } = {}) {
    const region = clamp(Math.floor(biome) || 0, 0, 2);
    const p = palettes[region], rand = randomSource(seed);
    const speed = 112 * (1 + clamp(Number(speedBonus) || 0, 0, 0.65));
    const inTrial = trial === true && region === 2;
    const layout = layouts[region], gate = pos(...layout.gate);
    const variation = () => (rand() - 0.5) * 25;
    const nests = layout.nests.map(([x,y],rarity) => ({ x:x+variation(), y:y+variation(), rarity })).filter(n => !inTrial || n.rarity === 2);
    const relays = inTrial ? [pos(548,213),pos(582,393),pos(310,323)] : [];
    let relayCount = 0, relayPulse = 0, relayCharge = 0, droneCooldown = 0;
    function dronePosition() {
      return pos(541 + Math.sin(elapsed*1.2) * 62, 312 + Math.cos(elapsed*1.2) * 36);
    }
    const pools = layout.pools.map(([x,y,rx,ry]) => ({ x:x+variation(), y:y+variation(), rx, ry }));
    const bridge = region === 1 ? { x:pools[0].x, y:279, halfWidth:pools[0].rx+9, halfHeight:15 } : null;
    const breezes = layout.breezes.map(([x,y])=>pos(x,y));
    const guardianHome = pos(...layout.guard);
    const player = { ...gate, dir:1, walking:false, stride:0 };
    const guard = { ...guardianHome, dir:-1, stride:0 };
    let phase = 'idle', resumePhase = 'hunt', elapsed = 0, cargo = null, focusNest = null, route = [], guardRoute = [];
    let wake = 0, replan = 0, sprint = 0, cooldown = 0, nearNest = null, lastHint = '';
    let pointer = null, backing = null, spore = null, sporeClock = 0, tangled = 0;
    const used = new Set(), keys = new Set(), particles = [];
    const grid = new Map();
    const directions = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    const gridKey = (x, y) => x + y * 100;
    const onBridge = (x,y) => bridge && Math.abs(y - bridge.y) <= bridge.halfHeight && Math.abs(x - bridge.x) <= bridge.halfWidth;
    const passable = (x, y) => inIsland(x,y) && (onBridge(x,y) || !pools.some(q => ((x - q.x) / (q.rx + 3)) ** 2 + ((y - q.y) / (q.ry + 4)) ** 2 < 1));

    for (let j = 0; j < H / CELL; j++) {
      for (let i = 0; i < W / CELL; i++) {
        const x = i * CELL, y = j * CELL;
        if (passable(x,y)) grid.set(gridKey(i,j), { i, j, x, y });
      }
    }
    function clearLine(a, b) {
      const count = Math.ceil(near(a,b) / 6);
      for (let i = 1; i <= count; i++) {
        const t = i / count;
        if (!passable(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false;
      }
      return true;
    }
    function snap(point) {
      const nearest = grid.get(gridKey(Math.round(point.x / CELL),Math.round(point.y / CELL)));
      if (nearest) return nearest;
      let best = null, distance = Infinity;
      for (const cell of grid.values()) {
        const d = near(cell,point);
        if (d < distance) { distance = d; best = cell; }
      }
      return best;
    }
    function pathTo(from, to) {
      const target = passable(to.x,to.y) ? to : snap(to);
      if (clearLine(from,target)) return [pos(target.x,target.y)];
      const first = snap(from), last = snap(target);
      const frontier = [first], cost = new Map([[first,0]]), parent = new Map();
      while (frontier.length) {
        let ix = 0, best = Infinity;
        for (let i = 0; i < frontier.length; i++) {
          const cell = frontier[i], total = cost.get(cell) + near(cell,last);
          if (total < best) { ix = i; best = total; }
        }
        const current = frontier.splice(ix,1)[0];
        if (current === last) {
          let cursor = last;
          const reverse = [target];
          while (cursor && cursor !== first) { reverse.push(cursor); cursor = parent.get(cursor); }
          const points = reverse.reverse(), smoothed = [];
          let anchor = from;
          for (let i = 0; i < points.length; i++) {
            let far = i;
            while (far + 1 < points.length && clearLine(anchor,points[far+1])) far++;
            anchor = pos(points[far].x,points[far].y);
            smoothed.push(anchor);
            i = far;
          }
          return smoothed;
        }
        for (const [di,dj] of directions) {
          const next = grid.get(gridKey(current.i+di,current.j+dj));
          if (!next || !clearLine(current,next)) continue;
          const candidate = cost.get(current) + near(current,next);
          if (candidate >= (cost.get(next) ?? Infinity)) continue;
          cost.set(next,candidate); parent.set(next,current);
          if (!frontier.includes(next)) frontier.push(next);
        }
      }
      return [];
    }

    function active() { return phase === 'hunt' || phase === 'escape'; }

    function info() {
      const at = v => ({ x: Math.round(v.x), y: Math.round(v.y) });
      return { phase, biome: region, trial:inTrial, relayCount, relayCharge:+Math.min(1,relayCharge/.8).toFixed(2), elapsedSeconds:+elapsed.toFixed(2),
        relays:relays.map((r,i)=>({ ...r, index:i+1, active:cargo!==null && i===relayCount, charged:i<relayCount })),
        sweepDrone:inTrial ? { ...at(dronePosition()), stunned:droneCooldown>0 } : null, coordinates:'900 × 600, origin top left, x right, y down', width:W, height:H,
        player:{ ...at(player), speed:Math.round(speed), moving:player.walking }, gate:{ ...gate, radius:32 },
        nests:nests.map(n => ({ ...at(n), rarity:n.rarity, taken: n.rarity === cargo })),
        guardian:{ ...at(guard), awake:phase === 'escape' && wake <= 0, wakingIn:+wake.toFixed(2) },
        pools:pools.map(q => ({ ...at(q), rx:q.rx, ry:q.ry })), bridge:bridge && { ...bridge }, feathers:breezes.map((b,i) => ({ ...b, used:used.has(i) })),
        spore:spore && { ...at(spore), radius:spore.radius, bloomsIn:+Math.max(0,spore.warn).toFixed(2), faded:spore.spent }, slowedFor:+tangled.toFixed(2),
        rarity:cargo, selectedNest:focusNest?.rarity ?? null, nearNest:nearNest?.rarity ?? null,
        dashReadyIn:+cooldown.toFixed(2), dashRemaining:+sprint.toFixed(2), target:pointer && at(pointer), hint:hint() };
    }
    function hint() {
      if (phase === 'paused') return 'Flight paused.';
      if (phase === 'win') return inTrial ? 'Godspeed Trial cleared. Core extracted.' : 'Egg extracted. Return complete.';
      if (phase === 'lose') return 'Intercepted. Your pilot ejected safely.';
      if (inTrial && phase === 'hunt') return 'Retrieve the apex egg. Then link three numbered relays before returning to BASE.';
      if (inTrial && phase === 'escape' && relayCount < relays.length) {
        if (relayCharge>0) return 'Linking Relay ' + (relayCount+1) + '. Hold position or Dash to link instantly.';
        return 'Link Relay ' + (relayCount+1) + ' of 3. Dash through its ring or hold it briefly.';
      }
      if (phase === 'escape' && spore && !spore.spent && spore.warn > 0 && near(player,spore) < 115) return 'Flux field charging! Steer around it or Dash through.';
      if (phase === 'escape') return cooldown < .01 ? 'Return to BASE. Dash or drive across a boost pad.' : 'Return to BASE. A boost pad refills Dash.';
      if (nearNest) return 'Egg in range. Press Space or tap the egg to retrieve it.';
      return 'Tap an egg to plot a route, or drive close and press Space.';
    }
    function notify(force = false) {
      const h = hint(), signature = phase + h + String(cargo) + String(cooldown < 0.01);
      if (force || signature !== lastHint) {
        lastHint = signature; onUpdate({ hint:h, phase, trial:inTrial, relayCount, rarity:cargo, canDash:phase === 'escape' && cooldown < 0.01, nearNest:nearNest?.rarity ?? null });
      }
    }

    function burst(point, color, count) {
      for (let i = 0; i < count; i++) {
        const angle = rand() * TAU;
        particles.push({ x:point.x, y:point.y-11, vx:Math.cos(angle)*(10+rand()*37), vy:Math.sin(angle)*24-15, t:0.33+rand()*0.32, color });
      }
    }
    function take(n) {
      if (!n || phase !== 'hunt') return;
      cargo = n.rarity; phase = 'escape'; nearNest = null; focusNest = null; route = []; pointer = null;
      wake = inTrial ? 1.35 : [1.4,1.1,.9][n.rarity]; replan = 0; sporeClock = n.rarity === 0 ? 2.8 : 1.2;
      burst(n,rarityInk[cargo],17); onSound('pickup'); notify();
    }
    function dash() {
      if (phase !== 'escape' || cooldown > 0.01) return;
      sprint = Math.min(1.6,sprint + .75); cooldown = 3.35; tangled = 0; burst(player,'#fff5b3',9); onSound('dash'); notify();
    }
    function finish(win) {
      if (!active()) return;
      phase = win ? 'win' : 'lose'; keys.clear(); route = []; pointer = null; player.walking = false;
      notify(); onSound(win ? 'win' : 'tag'); onFinish(inTrial ? { win, rarity:2, trial:true, relayCount, elapsedSeconds:+elapsed.toFixed(2) } : { win, rarity:cargo ?? 0 });
    }
    function start() {
      Object.assign(player,gate,{ dir:1,walking:false,stride:0 }); Object.assign(guard,guardianHome,{dir:-1,stride:0});
      relayCount=0; relayPulse=0; relayCharge=0; droneCooldown=0; player.heading=0;
      phase = 'hunt'; elapsed = 0; cargo = null; focusNest = null; nearNest = null; route = []; guardRoute = [];
      spore = null; sporeClock = 0; tangled = 0; wake = 0; cooldown = 0; sprint = 0; replan = 0; pointer = null;
      keys.clear(); used.clear(); particles.length = 0; notify(true); draw();
    }
    function stop() { phase = 'stopped'; keys.clear(); route = []; pointer = null; }
    function input(action, pressed = true) {
      if (action === 'pause' && pressed && (active() || phase === 'paused')) {
        if (phase === 'paused') phase = resumePhase;
        else { resumePhase = phase; phase = 'paused'; }
        keys.clear(); notify(true); draw(); return;
      }
      if (!active()) return;
      if (action === 'action') { if (pressed) { if (phase === 'escape') dash(); else take(nests.find(n => near(n,player) < 38)); } return; }
      if (!['up','down','left','right'].includes(action)) return;
      if (pressed) { keys.add(action); route = []; pointer = null; focusNest = null; }
      else keys.delete(action);
    }
    function point(nx, ny) {
      if (!active() || !Number.isFinite(nx) || !Number.isFinite(ny)) return;
      const tap = pos(clamp(nx,0,1)*W,clamp(ny,0,1)*H);
      const cssWidth = canvas?.getBoundingClientRect?.().width || W;
      const cssHeight = canvas?.getBoundingClientRect?.().height || H;
      // Keep at least a 46 point hit area even when the island fits a small phone.
      const hitX = Math.max(44,23*W/cssWidth), hitY = Math.max(48,23*H/cssHeight);
      focusNest = phase === 'hunt' ? nests.find(n => ((n.x-tap.x)/hitX)**2 + ((n.y-15-tap.y)/hitY)**2 <= 1) || null : null;
      const tappedCamp = ((tap.x-gate.x)/Math.max(61,hitX))**2 + ((tap.y-gate.y+16)/Math.max(68,hitY))**2 < 1;
      const relay = phase === 'escape' ? relays.find(r => ((r.x-tap.x)/hitX)**2 + ((r.y-tap.y)/hitY)**2 <= 1) : null;
      const target = focusNest || relay || (tappedCamp ? gate : tap);
      if (focusNest && near(focusNest,player) < 38) { take(focusNest); return; }
      route = pathTo(player,target); pointer = route.length ? route[route.length-1] : null;
    }
    function move(actor, dx, dy) {
      const before = pos(actor.x,actor.y);
      if (passable(actor.x+dx,actor.y+dy)) { actor.x += dx; actor.y += dy; }
      else {
        if (passable(actor.x+dx,actor.y)) actor.x += dx;
        if (passable(actor.x,actor.y+dy)) actor.y += dy;
      }
      if (Math.abs(dx) > 0.15) actor.dir = Math.sign(dx);
      const moved = near(actor,before);
      if(moved>.02) actor.heading=Math.atan2(actor.y-before.y,actor.x-before.x);
      actor.stride += moved * 0.12;
      return moved;
    }
    function follow(actor, waypoints, distance) {
      let moved = 0;
      while (waypoints.length && distance > 0) {
        const next = waypoints[0], length = near(actor,next);
        if (length < 0.7) { waypoints.shift(); continue; }
        const travel = Math.min(distance,length);
        const result = move(actor,(next.x-actor.x)/length*travel,(next.y-actor.y)/length*travel);
        moved += result; distance -= travel;
        if (travel === length) waypoints.shift();
        else break;
      }
      return moved;
    }
    // The mech telegraphs flux fields along the escape route. Common eggs stay approachable.
    function spores(dt, dx, dy) {
      if (!cargo) return;
      sporeClock -= dt;
      if (sporeClock <= 0 && !spore && near(player,gate) > 115) {
        const toward = route[0] || (dx || dy ? pos(player.x + dx,player.y + dy) : gate);
        const distance = Math.max(.001,near(player,toward));
        const ahead = (region === 0 ? 94 : 82) + speed * .05;
        const guess = pos(player.x+(toward.x-player.x)/distance*ahead,player.y+(toward.y-player.y)/distance*ahead);
        const spot = passable(guess.x,guess.y) ? guess : snap(guess);
        spore = { x:spot.x, y:spot.y, radius:22 + cargo*2, warn:.88, life:1.12, spent:false };
        sporeClock = 2.6; onSound('rustle');
      }
      if (!spore) return;
      if (spore.warn > 0) { spore.warn -= dt; return; }
      spore.life -= dt;
      if (!spore.spent && near(player,spore) < spore.radius) {
        spore.spent = true;
        if (sprint <= 0) { tangled = cargo === 2 ? .95 : .7; burst(player,'#f6bb90',9); }
        else burst(player,'#ffedad',7);
      }
      if (spore.life <= 0) spore = null;
    }
    function updateTrial(dt) {
      relayPulse=Math.max(0,relayPulse-dt);
      droneCooldown=Math.max(0,droneCooldown-dt);
      const relay=relays[relayCount];
      relayCharge = relay && near(relay,player)<28 ? relayCharge+dt : 0;
      if(relayCharge>0 && (sprint>0 || relayCharge>=.8)){
        // The Phoenix reignites Dash as the Aegis Dragon disrupts the pursuing mech.
        relayCount++; relayPulse=1; relayCharge=0; wake=.85; cooldown=0; tangled=0; sprint=Math.max(.18,sprint);
        spore=null; sporeClock=1.7; burst(relay,'#81fcff',14); onSound('feather'); notify(true);
      }
      if(droneCooldown===0 && near(player,dronePosition())<21){
        droneCooldown=2;
        if(sprint<=0) { tangled=.62; burst(player,'#fc878a',7); }
      }
    }
    function tick(dt) {
      elapsed += dt; tangled = Math.max(0,tangled-dt);
      sprint = Math.max(0,sprint-dt); cooldown = Math.max(0,cooldown-dt);
      const dx = Number(keys.has('right')) - Number(keys.has('left')), dy = Number(keys.has('down')) - Number(keys.has('up'));
      const length = Math.hypot(dx,dy), dist = speed * dt * (sprint > 0 ? 1.86 : tangled > 0 ? 0.28 : 1);
      player.walking = (length ? move(player,dx/length*dist,dy/length*dist) : follow(player,route,dist)) > 0.01;
      if (!route.length) pointer = null;
      if (phase === 'hunt') {
        nearNest = nests.find(n => near(n,player) < 38) || null;
        if (focusNest && near(focusNest,player) < 13) take(focusNest);
      } else if (phase === 'escape') {
        if(inTrial) updateTrial(dt);
        if (relayCount === relays.length && near(player,gate) < 32) { finish(true); return; }
        breezes.forEach((b,i) => {
          if (!used.has(i) && near(b,player) < 22) {
            used.add(i); sprint = Math.min(1.6,sprint + .85); cooldown = 0; burst(b,'#ffef9c',12); onSound('feather');
          }
        });
        spores(dt,dx,dy);
        wake = Math.max(0,wake - dt);
        if (wake <= 0) {
          replan -= dt;
          if (replan <= 0) { guardRoute = pathTo(guard,player); replan = 0.23; }
          const pursuitSpeed = inTrial ? 202 : [98,134,157][cargo] + region * [5,10,19][cargo];
          follow(guard,guardRoute,pursuitSpeed*dt);
          if (near(guard,player) < 21) { finish(false); return; }
        }
      }
      for (let i = particles.length-1; i >= 0; i--) {
        const q = particles[i]; q.t -= dt;
        if (q.t <= 0) { particles.splice(i,1); continue; }
        q.x += q.vx*dt; q.y += q.vy*dt; q.vy += 47*dt;
      }
      notify();
    }
    function step(seconds) {
      if (!active() || !Number.isFinite(seconds) || seconds <= 0) return;
      let remaining = Math.min(seconds,30);
      while (remaining > 0.00001 && active()) {
        const dt = Math.min(remaining,1/60); tick(dt); remaining -= dt;
      }
    }

    // All map art uses the same coordinates as collision and navigation.
    function oval(c,x,y,rx,ry,color,rot=0) {
      c.beginPath(); c.ellipse(x,y,Math.max(0.01,rx),Math.max(0.01,ry),rot,0,TAU);
      c.fillStyle = color; c.fill();
    }
    function line(c, pts, color, width=2) {
      c.beginPath(); c.moveTo(...pts[0]);
      for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]);
      c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = color; c.lineWidth = width; c.stroke();
    }
    function polygon(c, pts, color) {
      c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]);
      c.closePath(); c.fillStyle = color; c.fill();
    }
    function curve(c, pts, color, width=2, close=false) {
      c.beginPath(); c.moveTo(...pts[0]); for (let i=1; i<pts.length; i++) c.bezierCurveTo(...pts[i]);
      if (close) { c.closePath(); c.fillStyle=color; c.fill(); }
      else { c.lineCap='round'; c.lineJoin='round'; c.lineWidth=width; c.strokeStyle=color; c.stroke(); }
    }
    function star(c,x,y,size,color) {
      polygon(c,[[x,y-size],[x+size*.24,y-size*.25],[x+size*.78,y],[x+size*.24,y+size*.2],[x,y+size],[x-size*.24,y+size*.2],[x-size*.78,y],[x-size*.24,y-size*.25]],color);
    }
    const terrainPaint = Math.floor(rand()*0xffffffff);
    function ring(c,x,y,rx,ry,color,width=2,a=0,b=TAU) {
      c.beginPath(); c.ellipse(x,y,rx,ry,0,a,b); c.strokeStyle=color; c.lineWidth=width; c.stroke();
    }
    function shape(c,points) {
      c.beginPath(); c.moveTo(...points[0]); for(const pt of points.slice(1)) c.lineTo(...pt); c.closePath();
    }
    function hull(c,x,y,rx,ry,depth,top,front,edge) {
      const face=[[x-rx,y],[x-rx*.62,y-ry],[x+rx*.66,y-ry],[x+rx,y],[x+rx*.62,y+ry],[x-rx*.64,y+ry]];
      const lip=face.map(([a,b])=>[a,b+depth]);
      polygon(c,lip,front); polygon(c,face,top);
      line(c,[face[0],face[1],face[2]],edge,1.35); line(c,[lip[3],lip[4],lip[5]],'#111c29',1.3);
    }
    function textAt(c,text,x,y,size,color,align='left') {
      c.fillStyle=color; c.font='bold '+size+'px ui-monospace, Menlo, monospace';
      c.textAlign=align; c.textBaseline='middle'; c.fillText(text,x,y);
    }
    function shine(c,x,y,r,color,strength=.36) {
      const glow=c.createRadialGradient(x,y,0,x,y,r);
      glow.addColorStop(0,color); glow.addColorStop(1,'transparent');
      c.save(); c.globalAlpha=strength; oval(c,x,y,r,r,glow); c.restore();
    }
    function badge(c,x,y,label,ink='#aff9ff',fill='#101f2d',size=13) {
      c.save(); c.font='bold '+size+'px ui-monospace, Menlo, monospace';
      const w=c.measureText(label).width*.5+7, h=size*.68+2;
      polygon(c,[[x-w+4,y-h],[x+w,y-h],[x+w,y+h-4],[x+w-4,y+h],[x-w,y+h],[x-w,y-h+4]],fill);
      line(c,[[x-w+4,y-h],[x+w-1,y-h]],ink,1.4);
      textAt(c,label,x,y+.4,size,ink,'center'); c.restore();
    }
    function orbitBackdrop(c,rng) {
      const sky=c.createLinearGradient(0,H,W,0); sky.addColorStop(0,p.sky); sky.addColorStop(.66,p.nebula); sky.addColorStop(1,p.sky);
      c.fillStyle=sky; c.fillRect(0,0,W,H);
      for(let i=0;i<390;i++){
        const x=rng()*W,y=rng()*H,r=rng(),col=i%6?'#b1cad7':p.glow;
        c.globalAlpha=.34+rng()*.65;
        if(r>.98) star(c,x,y,3+r*1.3,col);
        else { c.fillStyle=col; c.fillRect(x,y,.55+r,.55+r); }
      }
      c.globalAlpha=1;
      // A low-lit planetary limb gives each station a horizon far beneath its deck.
      const x=region===1?778:161, y=region===1?83:58, r=region===2?73:102;
      const planet=c.createRadialGradient(x-r*.5,y-r*.54,2,x+r*.15,y+r*.14,r*1.38);
      planet.addColorStop(0,region===1?'#d5ac80':region===2?'#aca6ca':'#7eabbf');
      planet.addColorStop(.38,p.orbit); planet.addColorStop(.66,p.nebula); planet.addColorStop(1,p.sky);
      c.save(); c.globalAlpha=.9;
      if(region===2){
        c.save();c.translate(x,y);c.rotate(-.34);ring(c,0,0,r*1.7,r*.36,'#9486b5',6);ring(c,0,0,r*1.81,r*.4,'#635c96',2);c.restore();
      }
      oval(c,x,y,r,r,planet);
      c.save(); c.beginPath(); c.arc(x,y,r,0,TAU); c.clip(); c.translate(x,y); c.rotate(-.30);
      for(let i=0;i<20;i++){
        let yy=rng()*r*2-r;c.globalAlpha=.09+rng()*.13;
        curve(c,[[-r,yy],[-r*.75,yy-r*.24,r*.1,yy+r*.13,r*1.09,yy-r*.17]],i%2?p.sky:'#c3d2de',2+rng()*7);
      }
      c.restore(); c.globalAlpha=1;
      ring(c,x,y,r,r,'#accee1',1.2,3.52,4.96);
      if(region===2){
        c.save();c.translate(x,y);c.rotate(-.34);ring(c,0,0,r*1.7,r*.36,'#c0a5ca',5.5,0,Math.PI);c.restore();
      }
      c.restore();
      // Distant spacecraft trails; the navigation and gates occupy the solid platform.
      for(let i=0;i<3;i++){ const sx=420+rng()*450, sy=17+rng()*38;line(c,[[sx-15,sy+4],[sx,sy]],'#537287',.8);oval(c,sx,sy,1.5,.9,'#d9e3df'); }
    }
    function vent(c,x,y,s,angle=0){
      c.save(); c.translate(x,y); c.rotate(angle);c.scale(s,s);
      polygon(c,[[-14,-5],[11,-5],[14,-2],[14,5],[-11,5],[-14,2]],p.seam);
      for(let i=-10;i<12;i+=4)line(c,[[i,-2],[i-3,2]],p.line,1.4);
      c.restore();
    }
    function pylon(c,x,y,s,style) {
      c.save(); c.translate(x,y); c.scale(s,s);
      oval(c,9,3,25,6,'rgba(5,10,22,.32)',-.1);
      hull(c,0,0,20,7,3,p.floor,p.metal,p.edge);
      if(style==='dish'){
        polygon(c,[[-5,0],[-3,-19],[6,-27],[7,-24],[2,-15],[5,-1]],'#879da7');
        c.save(); c.translate(1,-24);c.rotate(-.37);
        curve(c,[[ -22,-5 ],[-13,16,11,16,22,-5],[2,0,-11,-2,-22,-5]],'#8da8b0',1,true);
        oval(c,0,-5,22,5,'#3d596b');ring(c,0,-5,22,5,'#aec8cb',1.3);
        line(c,[[-16,-4],[2,-15],[12,-4]],'#97b1bc',1.2);
        oval(c,2,-15,2,2,p.glow); c.restore();
      }else if(style==='solar'){
        polygon(c,[[-3,-2],[-3,-21],[2,-21],[4,0]],'#8ea1a6');
        const panel=(xoff)=>{
          c.save(); c.translate(xoff,-24);c.transform(1,.12,-.29,.76,0,0);
          c.fillStyle='#142935';c.fillRect(-13,-12,26,24);c.fillStyle='#385b79';c.fillRect(-12,-11,24,22);
          for(let i=-8;i<12;i+=5)line(c,[[i,-10],[i,10]],'#7196aa',.7);
          line(c,[[-12,0],[12,0]],'#7290a2',1);
          line(c,[[-13,11],[-13,-12],[12,-12]],'#a0b9bf',1); c.restore();
        }; panel(-14);panel(14);
      }else if(style==='forge'){
        polygon(c,[[-11,-1],[-11,-31],[-8,-42],[8,-42],[12,-31],[11,0]],'#252c35');
        polygon(c,[[-10,-29],[-6,-41],[1,-41],[1,-2],[-10,-1]],'#8a6861');
        polygon(c,[[0,-42],[7,-42],[12,-31],[8,-4],[0,-2]],'#4d4a4f');
        for(let j=0;j<3;j++)line(c,[[-7,-10-j*7],[-4,-10-j*7]],'#ffc06e',1.8);
        hull(c,0,-35,14,3,5,'#bd9c85','#61555b','#e2bc96');shine(c,0,-42,12,'#ffae5f',.48);
        line(c,[[-6,-42],[5,-42]],'#ffbc6f',2.3);
      }else if(style==='spire'){
        polygon(c,[[-14,0],[-8,-38],[5,-60],[12,-41],[7,-2],[0,4]],'#242b48');
        polygon(c,[[-13,-2],[-8,-37],[5,-60],[0,-11]],'#657695');
        polygon(c,[[5,-60],[12,-41],[5,-18],[0,-11]],'#496281');
        line(c,[[4,-53],[5,-42],[-2,-21]],'#bca8ff',2.5);
        polygon(c,[[9,0],[14,-22],[22,-29],[20,-9],[16,1]],'#69859d');
        line(c,[[14,-13],[19,-23]],'#a0edec',1.8);
      }else {
        hull(c,0,-3,13,6,7,p.line,p.seam,p.edge);
        polygon(c,[[-4,-8],[-2,-34],[5,-44],[6,-9]],'#4e6372');
        line(c,[[1,-13],[1,-33],[4,-38]],p.edge,2);
        line(c,[[-9,-26],[10,-26]],p.line,2.3);
        line(c,[[3,-39],[3,-55]],'#c0d0cf',1.7);
        oval(c,3,-55,2,2,p.glow);shine(c,3,-55,6,p.glow,.48);
      }
      c.restore();
    }
    function pit(c,q,rng) {
      const {x,y,rx,ry}=q;
      oval(c,x,y+3,rx+5,ry+6,p.seam); ring(c,x,y,rx+3,ry+3,p.edge,1.4);
      const g=c.createLinearGradient(x,y-ry,x,y+ry);g.addColorStop(0,p.seam);g.addColorStop(.2,p.pit);g.addColorStop(1,p.floor);
      oval(c,x,y,rx,ry,g);
      c.save(); c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();
      if(region===0){
        const fan=(xx,yy,rr)=>{
          oval(c,xx,yy,rr,rr*.64,'#111f2c');ring(c,xx,yy,rr,rr*.64,p.line,2.3);
          c.save();c.translate(xx,yy);c.scale(1,.64);
          for(let j=0;j<9;j++){
            c.rotate(TAU/9); polygon(c,[[3,-2],[rr*.69,-rr*.36],[rr*.87,-rr*.1],[rr*.58,rr*.12],[rr*.18,3]],'#465e6c');
          } c.restore(); oval(c,xx,yy,5.4,3.5,'#77929c'); };
        fan(x,y+2,Math.min(rx*.72,ry*1.25));
        for(let k=-2;k<=2;k++)line(c,[[x-rx,y+k*12],[x+rx,y+k*12]],'rgba(115,157,163,.30)',.85);
      }else if(region===1){
        const hot=c.createRadialGradient(x,y+ry*.08,1,x,y+ry*.08,rx*1.2);
        hot.addColorStop(0,'#ffcd6b');hot.addColorStop(.37,'#fa904c');hot.addColorStop(.72,'#b84f41');hot.addColorStop(1,'#55313a');
        oval(c,x,y+ry*.22,rx*.93,ry*.95,hot);
        for(let k=0;k<18;k++){const lx=x-rx+rng()*rx*2, ly=y-ry+rng()*ry*2;
          polygon(c,[[lx-7,ly],[lx-2,ly-2],[lx+4,ly-2.5],[lx+9,ly],[lx+1,ly+2]],k%2?'#833d3d':'#e17a43');}
      }else{
        const flux=c.createRadialGradient(x,y,1,x,y,rx);flux.addColorStop(0,'#181934');flux.addColorStop(.58,'#31365b');flux.addColorStop(1,'#8479c6');
        oval(c,x,y+1,rx,ry,flux);
        for(let k=0;k<5;k++)ring(c,x-2+k,y+3-k*.7,rx*(.25+k*.16),ry*(.19+k*.16),k%2?'#6970ae':'#505583',.95,2+k*.9,5.2+k*.9);
        for(let k=0;k<25;k++){const xx=x-rx+rng()*rx*2,yy=y-ry+rng()*ry*2;oval(c,xx,yy,.7,.7,'#afb7e1');}
      }
      c.restore();
      for(let i=0;i<8;i++){
        const a=.15+i*Math.PI/4;ring(c,x,y,rx+2,ry+2,i%2?p.glow:p.line,2.5,a,a+.16);
      }
    }
    function background(c) {
      const rng=randomSource(terrainPaint);
      orbitBackdrop(c,rng);
      const shallow=shore.map(([x,y])=>[x,y+7]), bottom=shore.map(([x,y])=>[x,y+24]);
      polygon(c,bottom,'#111925');
      for(let i=0;i<shore.length;i++){
        const a=shore[i],b=shore[(i+1)%shore.length];
        polygon(c,[a,b,[b[0],b[1]+23],[a[0],a[1]+23]],i%3===0?p.seam:i%3===1?p.metal:'#273340');
        line(c,[[a[0],a[1]+9],[b[0],b[1]+9]],p.line,1.2);
        if(a[1]>400) {
          const x=a[0]+(b[0]-a[0])*.48,y=a[1]+(b[1]-a[1])*.48;
          line(c,[[x-6,y+15],[x+6,y+15]],p.glow,2.1);shine(c,x,y+15,9,p.glow,.32);
        }
      }
      polygon(c,shallow,p.edge); polygon(c,shore,p.deck);
      c.save();shape(c,shore);c.clip();
      const glaze=c.createLinearGradient(0,105,850,H);glaze.addColorStop(0,p.floor);glaze.addColorStop(.64,p.deck);glaze.addColorStop(1,p.metal);
      c.fillStyle=glaze;c.fillRect(0,0,W,H);
      // Offset hull panels with machined corners and occasional recessed vents.
      for(let row=0;row<10;row++) for(let col=-1;col<12;col++) {
        const yy=80+row*50, xx=col*91+(row%2?19:-26);
        const pts=[[xx,yy+6],[xx+8,yy],[xx+81,yy],[xx+89,yy+7],[xx+86,yy+47],[xx+8,yy+47],[xx,yy+38]];
        c.save(); c.globalAlpha=.3+rng()*.2; polygon(c,pts,rng()>.6?p.floor:p.deck); c.restore();
        line(c,[...pts,pts[0]],p.seam,1.15);line(c,[[xx+11,yy+2],[xx+52,yy+2]],p.line,.65);
        for(const x of [xx+10,xx+78]) {oval(c,x,yy+8,1.2,.8,p.seam);oval(c,x,yy+38,1.2,.8,p.seam);}
        if(rng()>.82)vent(c,xx+58,yy+26,.54);
      }
      for(const path of layout.trails)curve(c,path,p.seam,27);
      for(const path of layout.trails)curve(c,path,p.track,20);
      c.save(); c.setLineDash([8,14]);for(const path of layout.trails)curve(c,path,p.edge,1.6);c.restore();
      // Perimeter guide conduit follows the deck edge.
      c.save();c.translate(450,300);c.scale(.95,.93);c.translate(-450,-300);
      line(c,[...shore,shore[0]],p.line,2);c.setLineDash([10,33]);line(c,[...shore,shore[0]],p.glow,1.4);c.restore();
      for(const q of pools)pit(c,q,rng);
      if(bridge){
        const {x,y,halfWidth:rw,halfHeight:rh}=bridge;
        c.fillStyle='#2c333c';c.fillRect(x-rw-2,y-rh-2,rw*2+4,rh*2+5);
        for(let i=0;i<13;i++){const xx=x-rw+i*(rw*2/13);c.fillStyle=i%2?'#98968d':'#838887';c.fillRect(xx,y-rh+1,rw*2/13-1,rh*2-2);}
        for(const yy of [y-rh,y+rh]){line(c,[[x-rw,yy],[x+rw,yy]],'#d6c99d',3);c.save();c.setLineDash([6,7]);line(c,[[x-rw,yy],[x+rw,yy]],'#42464a',2.5);c.restore();}
      }
      const sites=[[171,232,.85],[218,208,.65],[348,171,.75],[445,157,.98],[554,130,.7],[631,117,.75],[780,172,.72],[796,373,.7],[697,444,.61],[548,479,.76],[377,487,.62],[218,451,.7]];
      const styles=region===0?['solar','tower','dish']:region===1?['forge','tower','forge']:['spire','tower','spire'];
      sites.forEach(([x,y,s],i)=>{if(passable(x,y))pylon(c,x,y,s,styles[i%styles.length]);});
      c.restore();
      c.save();c.translate(812,520);c.rotate(-.16);ring(c,0,0,15,15,p.line,1);
      line(c,[[-25,0],[-7,0]],p.edge,1);line(c,[[8,0],[24,0]],p.edge,1);
      polygon(c,[[0,-22],[4,7],[0,3],[-4,7]],p.glow); c.restore();
      textAt(c,p.code,790,551,10,p.edge);
    }
    function launchPad(c) {
      const {x,y}=gate, ready=cargo!==null && relayCount===relays.length;
      const lamp=ready?'#a9ff9e':inTrial && cargo!==null?'#eaa47a':'#6cd8eb';
      c.save(); c.translate(x,y);
      hull(c,0,1,49,23,7,'#546571','#253241','#a4aeb0');hull(c,0,-1,36,15,2,'#334554','#253441',lamp);
      ring(c,0,-1,31,12,lamp,1.45);
      for(const sign of [-1,1]){
        line(c,[[sign*42,-2],[sign*42,-15]],'#7e8c94',2.5);oval(c,sign*42,-15,2.8,1.8,lamp);
      }
      // A vertical reusable shuttle with offset boosters and a cyan flight deck.
      c.translate(-8,-4);
      oval(c,0,2,20,6,'#1b2a36');
      for(const sign of [-1,1]){
        c.save();c.scale(sign,1);
        polygon(c,[[9,-26],[15,-35],[19,-23],[20,-8],[24,-1],[11,-3]],'#405360');
        polygon(c,[[14,-30],[16,-32],[18,-22],[18,-9],[13,-8]],'#b4bec0');
        line(c,[[14,-10],[18,-10]],'#ed9a5d',2);
        polygon(c,[[9,-23],[20,-5],[21,1],[11,-3]],'#7695a8');
        c.restore();
      }
      polygon(c,[[-10,-6],[-10,-35],[-6,-52],[0,-61],[7,-51],[11,-34],[11,-6],[6,-1],[-6,-1]],'#dde3dd');
      polygon(c,[[0,-61],[7,-51],[11,-34],[11,-6],[6,-1],[4,-24],[5,-38]],'#8798a0');
      polygon(c,[[-7,-45],[-1,-55],[4,-45],[5,-41],[-8,-41]],'#365665');
      line(c,[[-6,-43],[-2,-49],[2,-44]],'#91edfa',1.3);
      polygon(c,[[-10,-27],[10,-27],[10,-22],[-10,-22]],'#db885a');
      polygon(c,[[-8,-7],[8,-7],[7,-1],[4,2],[-6,2]],'#394756');
      line(c,[[-5,1],[5,1]],'#91efff',2.5);
      if(ready){shine(c,0,3,18,lamp,.58);ring(c,8,7,42,16,lamp,2);}
      c.restore();
    }
    function capsule(c,x,y,r,s=1){
      const a=eggSkin[r];
      c.save();c.translate(x,y);c.scale(s,s);
      const shell=()=>{c.beginPath();c.moveTo(-1,-29);c.bezierCurveTo(9,-29,19,-9,18,1);c.bezierCurveTo(18,20,-18,20,-18,1);c.bezierCurveTo(-18,-10,-10,-27,-1,-29);c.closePath();};
      const g=c.createLinearGradient(-16,-18,17,11);g.addColorStop(0,a[2]);g.addColorStop(.28,a[1]);g.addColorStop(.73,a[0]);g.addColorStop(1,'#172435');
      shell();c.fillStyle=g;c.fill();c.strokeStyle=a[2];c.lineWidth=1.4;c.stroke();
      c.save();c.clip();
      // Segmented shell plating and a different silhouette mark for each tier.
      polygon(c,[[-20,3],[-14,-3],[-9,1],[-7,14],[-18,11]],a[0]);
      polygon(c,[[20,0],[13,-5],[9,-2],[8,13],[19,10]],a[0]);
      if(r===0) {
        line(c,[[-12,-13],[-5,-6],[2,-9],[11,-2]],a[2],2.4);
        line(c,[[-7,-23],[-2,-16],[-5,-6]],a[0],2);
      } else if(r===1){
        for(let j=0;j<2;j++)line(c,[[-15,-11+j*7],[-7,-4+j*7],[1,-10+j*7],[11,-4+j*7],[17,-9+j*7]],a[2],2.2);
      } else {
        polygon(c,[[-2,-20],[9,-12],[4,-12],[9,-4],[1,-8],[-6,1],[-4,-9],[-11,-12],[-5,-13]],a[2]);
        line(c,[[-14,7],[-7,5],[-1,8],[11,2]],a[1],1.8);
      }
      oval(c,-8,-15,2.1,5,'rgba(239,255,249,.74)',.42);c.restore();c.restore();
    }
    function incubator(c,n) {
      const color=rarityInk[n.rarity],taken=n.rarity===cargo;
      c.save();c.translate(n.x,n.y);
      oval(c,2,4,28,8,'rgba(3,10,21,.48)');
      hull(c,0,0,27,10,4,'#4b5b65','#202c38','#96abb0');hull(c,0,-2,21,6,2,'#263341','#17212d',color);
      for(const sign of [-1,1]){
        polygon(c,[[sign*23,0],[sign*23,-8],[sign*20,-13],[sign*17,-8],[sign*18,-2]],'#586c78');
        line(c,[[sign*21,-9],[sign*20,-6]],color,1.7);
      }
      if(!taken){
        shine(c,0,-15,30,color,.28);capsule(c,0,-13+Math.sin(elapsed*2+n.rarity)*1.4,n.rarity,.95);
      }
      for(let i=0;i<=n.rarity;i++)oval(c,(i-n.rarity/2)*5.5,7,1.7,1.1,color);
      c.restore();
    }
    function boostPad(c,b,i){
      const usedPad=used.has(i); c.save();c.translate(b.x,b.y);c.rotate(-.23);
      hull(c,0,0,17,7,2,usedPad?'#52606a':'#3b515a','#233543',usedPad?'#6d7a82':'#ffd282');
      for(let j=0;j<2;j++)line(c,[[5-j*7,-3],[1-j*7,0],[5-j*7,3]],usedPad?'#74858b':'#ffe3a0',2.3);
      if(!usedPad && cargo!==null) {shine(c,0,0,20,'#ffb95d',.27);ring(c,0,0,20+Math.sin(elapsed*3+i)*2,8,'rgba(255,220,133,.62)',1.15);}
      c.restore();
    }
    // The driver's electric rover is viewed from above; its wheels steer with the game input.
    function pilot(c) {
      const x=player.x,y=player.y, heading=player.heading||0, boosting=sprint>0;
      c.save();c.translate(x,y+1);oval(c,2,2,22,9,'rgba(4,9,17,.44)',Math.sin(heading)*.19);
      c.rotate(heading);
      if(boosting){
        const flick=3+Math.sin(elapsed*38)*3;
        for(const sign of [-1,1]) {
          polygon(c,[[-13,sign*8-3],[-28-flick,sign*8],[-13,sign*8+3]],'#37c7fa');
          polygon(c,[[-13,sign*8-1.5],[-23-flick*.5,sign*8],[-13,sign*8+1.5]],'#defdff');
        }
      }
      for(const sign of [-1,1]){
        for(const axle of [-12,11]){
          polygon(c,[[axle-7,sign*7],[axle-7,sign*13],[axle-4,sign*15],[axle+5,sign*15],[axle+7,sign*13],[axle+7,sign*7]],'#141f2b');
          line(c,[[axle-4,sign*13],[axle+4,sign*13]],'#8da4ac',1.7);
          line(c,[[axle-2,sign*10],[axle+3,sign*10]],'#263645',2.1);
        }
      }
      polygon(c,[[-23,-8],[-15,-13],[-5,-11],[7,-10],[21,-6],[25,0],[20,7],[4,11],[-11,11],[-22,7]],'#c9dadd');
      polygon(c,[[-21,-7],[-16,-11],[-5,-10],[5,-8],[17,-5],[4,-4],[-16,-4]],'#eef0dc');
      polygon(c,[[-19,5],[6,6],[22,1],[18,7],[2,11],[-14,9]],'#578190');
      polygon(c,[[2,-8],[16,-5],[23,0],[15,4],[6,4]],'#ec9d66');
      polygon(c,[[7,-4],[15,-3],[17,-1],[11,1]],'#f5c48c');
      polygon(c,[[-10,-6],[-5,-8],[4,-6],[8,-2],[6,4],[-2,7],[-11,4]],'#203648');
      polygon(c,[[-6,-5],[1,-5],[5,-2],[2,2],[-5,3],[-9,0]],'#55b9d0');
      line(c,[[-7,-4],[-2,-5],[2,-4]],'#cafbff',1.4);
      line(c,[[19,-4],[21,-2]],'#e4ffff',2.4);line(c,[[20,3],[16,5]],'#c6fbff',2.4);
      polygon(c,[[-22,-10],[-16,-10],[-16,10],[-22,10]],'#334756');
      line(c,[[-21,-8],[-21,-3]],'#a9eff8',1.5);line(c,[[-21,3],[-21,8]],'#a9eff8',1.5);
      if(cargo!==null){c.save();c.translate(-15,0);c.rotate(-heading);capsule(c,0,-3,cargo,.35);c.restore();}
      c.restore();
      if(phase==='hunt' && elapsed<6){const f=.55+.35*Math.cos(elapsed*3);c.save();c.globalAlpha=f;polygon(c,[[x-5,y-24],[x+5,y-24],[x,y-18]],'#f0ffea');c.restore();}
    }
    function sentinel(c) {
      const s=region===2?1.12:region===1?1.06:1, awake=cargo!==null;
      const accent=awake?'#ff7c65':p.glow, leg=awake&&wake<=0?Math.sin(guard.stride*.72):0;
      c.save();c.translate(guard.x,guard.y);c.scale(guard.dir*s,s);
      oval(c,2,5,34,12,'rgba(4,9,18,.50)');
      for(const side of [-1,1]){
        const d=side*leg*3;
        polygon(c,[[side*12,-15],[side*21,-13],[side*24,-1+d],[side*28,2+d],[side*27,7+d],[side*12,6+d],[side*13,0],[side*8,-8]],'#28313d');
        polygon(c,[[side*14,-13],[side*21,-11],[side*21,-3+d],[side*16,0+d],[side*13,-5]],'#758293');
        line(c,[[side*16,-6+d],[side*20,-5+d]],accent,1.9);
        polygon(c,[[side*16,-26],[side*26,-29],[side*31,-21],[side*26,-8],[side*23,-4],[side*20,-11]],'#455565');
        polygon(c,[[side*17,-27],[side*25,-31],[side*32,-24],[side*28,-18],[side*20,-19]],'#8a9fa8');
      }
      const light=region===0?'#abb9bc':region===1?'#d2a284':'#afb1cc';
      polygon(c,[[-22,-31],[-14,-42],[7,-45],[23,-36],[22,-20],[9,-10],[-8,-9],[-20,-18]],'#364553');
      polygon(c,[[-21,-30],[-12,-41],[6,-43],[20,-35],[14,-30],[0,-27],[-12,-28]],light);
      polygon(c,[[1,-27],[14,-31],[22,-35],[21,-22],[10,-13],[1,-11]],'#536378');
      polygon(c,[[-15,-29],[-3,-33],[10,-32],[20,-30],[12,-20],[-6,-18],[-17,-23]],'#16212f');
      line(c,[[-12,-25],[-5,-24],[7,-27],[15,-27]],accent,3.3);shine(c,0,-25,14,accent,.32);
      for(let j=0;j<3;j++)line(c,[[-6+j*4,-16],[-5+j*4,-13]],'#86919a',1.2);
      if(region===0) {
        line(c,[[-10,-40],[-13,-49]],'#9dabb2',2.1);oval(c,-13,-50,2,2,accent);
      } else {
        for(const sign of [-1,1])polygon(c,[[sign*9,-39],[sign*24,-58],[sign*22,-41],[sign*16,-34]],light);
      }
      if(inTrial){polygon(c,[[-14,-42],[-4,-59],[3,-64],[11,-45],[2,-40]],'#5b5c84');line(c,[[-4,-53],[2,-60],[5,-50]],'#d7abff',2);}
      c.restore();
      if(wake>0 && awake || !awake) {
        const xx=guard.x+26,yy=guard.y-46*s;
        polygon(c,[[xx,yy-8],[xx+8,yy],[xx,yy+8],[xx-8,yy]],awake?'#ffd19b':'#355367');
        textAt(c,awake?'!':'•',xx,yy+.4,11,awake?'#543c34':'#9ee4f0','center');
      }
    }
    function fluxField(c){
      if(!spore)return;const q=spore,r=q.radius,warm=q.warn>0;
      c.save();c.translate(q.x,q.y);
      c.globalAlpha=q.spent ? .33 : Math.min(1,q.life*5);
      oval(c,0,0,r,r*.74,warm?'rgba(253,141,103,.19)':'rgba(243,108,114,.48)');
      ring(c,0,0,r,r*.74,warm?'#ffbd85':'#ffb0a5',2);
      if(warm){c.setLineDash([3,3]);const f=Math.max(.04,1-q.warn/.88);ring(c,0,0,r*f,r*.74*f,'#ffdeaa',1.6);c.setLineDash([]);textAt(c,'!',0,0,17,'#ffe8ba','center');}
      else for(let j=0;j<5;j++){const a=j/5*TAU;line(c,[[Math.cos(a)*r*.95,Math.sin(a)*r*.67],[Math.cos(a+.4)*r*.46,Math.sin(a+.2)*r*.3-3],[Math.cos(a+.1)*r*.1,-3]],'#ffe2b5',1.4);}
      c.restore();
    }
    function relayMarker(c,r,i) {
      const lit=i===relayCount && phase==='escape', done=i<relayCount;
      const color=done?'#80dec8':lit?'#ffdc7d':'#a1aec8';
      c.save();c.translate(r.x,r.y);
      hull(c,0,0,22,9,3,'#344058','#242d43',color);
      const rr=lit?22+Math.sin(elapsed*4)*2:19;
      ring(c,0,0,rr,rr*.58,color,lit?2.8:1.2);
      for(const sign of [-1,1]){
        polygon(c,[[sign*13,-1],[sign*16,-20],[sign*20,-23],[sign*19,-2]],done?'#7898a1':'#667994');
        line(c,[[sign*17,-5],[sign*18,-17]],color,2.1);
      }
      if(lit){shine(c,0,-12,29,'#ffd083',.35);ring(c,0,-1,36,18,'rgba(255,225,140,.40)',1.6);}
      if(lit && relayCharge>0) ring(c,0,0,26,16,'#fff9bd',3,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,relayCharge/.8));
      badge(c,0,-21,String(i+1),color,'#182131',16);
      c.restore();
    }
    function apexProjection(c,x,y,scale,dragon) {
      c.save();c.translate(x,y);c.scale(scale,scale);const ice=dragon?'#9af6ff':'#ffd197',mid=dragon?'#4b9cb8':'#fa9a58';
      shine(c,0,0,23,mid,.23);
      if(dragon) {
        // Horned Aegis profile with swept sail-wings and a segmented tail.
        polygon(c,[[-26,7],[-16,9],[-9,2],[-5,-3],[-10,-15],[-14,-26],[-1,-21],[6,-9],[11,-14],[14,-21],[16,-15],[22,-20],[20,-13],[28,-11],[25,-5],[15,-4],[9,4],[5,8],[-5,7],[-15,14],[-25,13],[-31,9]],mid);
        polygon(c,[[-6,0],[-10,-12],[-14,-26],[-3,-19],[4,-8]],ice);
        polygon(c,[[3,-4],[9,-16],[12,-21],[13,-13],[9,-4]],'#c2faff');
        line(c,[[10,-6],[16,-10],[23,-9]],ice,1.9);oval(c,19,-11,1.5,1.1,'#f4ffc7');
      } else {
        // Firebird rising with a three-feathered train.
        polygon(c,[[0,-8],[-13,-14],[-27,-26],[-22,-12],[-29,-15],[-18,-3],[-24,-4],[-11,3],[-2,4],[-9,22],[-2,17],[-2,26],[5,12],[7,16],[10,3],[20,-5],[29,-18],[20,-14],[25,-26],[10,-14],[5,-11],[8,-17],[13,-17],[9,-20],[3,-19]],mid);
        polygon(c,[[-24,-22],[-15,-12],[-4,-6],[-6,-2],[-13,-5]],ice);
        polygon(c,[[7,-9],[23,-22],[15,-8],[8,-3]],ice);line(c,[[0,4],[-4,17],[1,11]],ice,1.5);
      }
      c.restore();
    }
    function sweepDrone(c) {
      const d=dronePosition(), muted=droneCooldown>0, color=muted?'#b7b4c4':'#ff8b9b';
      c.save();c.translate(d.x,d.y);
      ring(c,0,0,20,11,muted?'#74768e':'#f79ab4',1.3);
      oval(c,2,0,16,4,'rgba(7,13,30,.32)');
      c.translate(0,-11+Math.sin(elapsed*3));polygon(c,[[-18,-3],[-9,-1],[-4,-5],[6,-4],[11,-1],[18,-4],[14,3],[5,5],[-4,4],[-14,3]],'#9ea9b6');
      polygon(c,[[-7,-2],[-1,-7],[6,-4],[5,2],[-4,3]],'#465568');line(c,[[-3,0],[4,-1]],color,2.3);c.restore();
    }
    function draw() {
      if(!canvas?.getContext)return;
      const c=canvas.getContext('2d');if(!c || !canvas.width || !canvas.height)return;
      if(!backing && typeof document!=='undefined'){
        backing=document.createElement('canvas');backing.width=W*1.5;backing.height=H*1.5;
        const base=backing.getContext('2d');base.scale(1.5,1.5);background(base);
      }
      c.save();c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
      if(backing)c.drawImage(backing,0,0,W,H);else background(c);
      if(pointer && route.length){
        c.save();c.beginPath();c.moveTo(player.x,player.y);for(const pt of route)c.lineTo(pt.x,pt.y);
        c.strokeStyle='#d0faff';c.lineWidth=2.4;c.setLineDash([3,7]);c.lineDashOffset=-elapsed*12;c.stroke();c.restore();
        ring(c,pointer.x,pointer.y,9+Math.sin(elapsed*5)*2,4.5,'#deffff',1.8);
      }
      breezes.forEach((b,i)=>boostPad(c,b,i));fluxField(c);
      const scene=[{y:gate.y-2,paint:()=>launchPad(c)},{y:player.y,paint:()=>pilot(c)},{y:guard.y,paint:()=>sentinel(c)}];
      for(const n of nests)scene.push({y:n.y,paint:()=>incubator(c,n)});
      if(inTrial){
        for(const [i,r] of relays.entries())scene.push({y:r.y,paint:()=>relayMarker(c,r,i)});
        if(phase==='escape')scene.push({y:dronePosition().y,paint:()=>sweepDrone(c)});
      }
      scene.sort((a,b)=>a.y-b.y).forEach(o=>o.paint());
      const open=cargo!==null && relayCount===relays.length;
      badge(c,gate.x,gate.y+35,inTrial && cargo!==null && !open?'BASE · LOCK':'BASE',open?'#adffb4':p.glow,'#172635',15);
      if(inTrial && phase==='hunt') {
        apexProjection(c,gate.x-33,gate.y-77,.64,true);
        apexProjection(c,gate.x+24,gate.y-77,.6,false);
      }
      if(relayPulse>0){
        c.save();c.globalAlpha=Math.min(1,relayPulse*2);
        const lift=(1-relayPulse)*20;
        apexProjection(c,guard.x-17,guard.y-59-lift,.92,true);
        apexProjection(c,player.x+5,player.y-38-lift,.78,false);
        c.restore();
        const r=relays[relayCount-1],t=1-relayPulse; c.save();c.globalAlpha=relayPulse;ring(c,r.x,r.y,21+t*75,14+t*43,'#a5ffe9',2.7);c.restore();
      }
      for(const q of particles){c.globalAlpha=Math.min(1,q.t*4);star(c,q.x,q.y,2.7,q.color);}c.globalAlpha=1;
      if(phase==='paused'){c.fillStyle='rgba(6,14,30,.55)';c.fillRect(0,0,W,H);badge(c,W/2,H/2,'FLIGHT PAUSED','#c3f8ff','#1d2a40',18);}
      c.restore();
    }
    return { start, stop, step, draw, point, input, state:info };
  }
  window.EggHunt = Object.freeze({ create });
})();
