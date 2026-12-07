/* Egg Empire IRL · Three-lane magnetic treadmill pursuit. All distances are virtual metres. */
(function (root) {
  'use strict';

  const WIDTH = 900, HEIGHT = 520;
  const HORIZON = 123, FOOT = 432, LANE = 181;
  const TAU = Math.PI * 2;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const finite = (n, fallback) => Number.isFinite(n) ? n : fallback;
  const laneName = lane => ['left','middle','right'][lane];
  // Each row reads from left to right. # is a raised barrier, + a charge strip.
  // Separate homeward charts give each delivery a second route to learn.
  const courses = [
    { name:'Launch Belt', rival:12, guard:12.5, gap:46, home:218, stride:32, par:22000, limit:36, dock:0, courier:[2,0,2],
      chase:['..+','+#.','.#+','#.+'], escape:['.+#','#+.','+.#'], color:['#111d37','#43668b','#61e8ed','#e2ff95','#229cae'] },
    { name:'Ion Switchyard', rival:14, guard:13.7, gap:54, home:248, stride:31, par:24500, limit:39, dock:2, courier:[0,2,1,0],
      chase:['+.#','#+.','.#+','+##'], escape:['#.+','.+#','+.#','##+'], color:['#13203c','#395086','#66d8ff','#f1e998','#697be1'] },
    { name:'Helios Pursuit', rival:15.1, guard:14.5, gap:62, home:266, stride:30, par:26500, limit:43, dock:0, courier:[2,1,0,2],
      chase:['+#.','.#+','#+#','+.#','##+'], escape:['.#+','#+#','+.#','##+','+.#'], color:['#38243e','#b45b4d','#ffc774','#fff0a9','#dc6a4e'] },
    { name:'Tempest Foundry', rival:16.1, guard:15.3, gap:67, home:285, stride:29, par:28500, limit:45, dock:2, courier:[0,2,0,1,2],
      chase:['#.+','+##','#+#','##+','+.#'], escape:['+.#','##+','#+#','+##','##+','#+.'], color:['#1b1832','#655077','#d6a2ff','#99f9de','#9564cb'] },
    { name:'Singularity Drive', rival:17.2, guard:16.1, gap:72, home:309, stride:28, par:31000, limit:47, dock:0, courier:[2,0,1,2,0],
      chase:['+#.','##+','+##','#+#','##+','+##'], escape:['#+#','+##','##+','#+#','##+','+##','#+.'], color:['#080c20','#35497a','#93eaff','#ffbcff','#ac6bd4'] },
  ];

  const perspective = z => 30 / (30 + Math.max(-11,z));
  function project(lane, z) {
    const scale = perspective(z);
    return { x: WIDTH/2 + (lane - 1)*LANE*scale, y: HORIZON + (FOOT-HORIZON)*scale, scale };
  }
  function seedValue(n) {
    return Number.isFinite(n) ? Math.floor(n) >>> 0 : (Math.random()*4294967296) >>> 0;
  }
  function generator(seed) {
    let n = seed;
    return () => { n=(Math.imul(n,1664525)+1013904223)>>>0; return n/4294967296; };
  }
  const reflect = (lane, mirrored) => mirrored ? 2-lane : lane;

  function create(options = {}) {
    const course = clamp(Math.trunc(finite(options.course,0)),0,4);
    const chart = courses[course];
    const speed = clamp(finite(options.speed,1),1,1.7);
    const seed = seedValue(options.seed);
    const mirrored = (seed & 1) === 1;
    const dockLane = reflect(chart.dock,mirrored);
    const call = (name,...args) => { if (typeof options[name] === 'function') options[name](...args); };
    const canvas = options.canvas;
    const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    // Seed mirrors the authored racing line; time trials remain comparable.
    let r, rows, lastHud, backdrop;
    const sound = name => call('onSound',name);
    function reset() {
      r = {phase:'ready',previous:'chase',t:0,distance:0,stageDistance:0,velocity:14.2*speed,
        lane:1,lanePosition:1,courierLane:reflect(chart.courier[0],mirrored),
        courierPosition:reflect(chart.courier[0],mirrored),courierTurn:0,gap:chart.gap,lead:22,lock:0,
        hull:3,hits:0,combo:0,strips:0,boostTime:0,cool:0,perfect:false,surge:0,stun:0,
        flash:0,message:'',messageTime:0,medal:0,reason:'',egg:false};
      rows = []; lastHud = '';
    }
    reset();

    function makeRows(phase) {
      const isHome = phase==='escape';
      const pattern = isHome ? chart.escape : chart.chase;
      const first = isHome ? 26 : 28;
      const limit = isHome ? chart.home-24 : chart.limit*35;
      const result = [];
      for (let i=0;first+i*chart.stride<=limit;i++) {
        const code = pattern[i%pattern.length];
        const road = mirrored ? [...code].reverse().join('') : code;
        result.push({at:first+i*chart.stride,road,passed:false,blocked:[0,1,2].filter(k=>road[k]==='#'),lane:road.indexOf('+')});
      }
      return result;
    }
    function upcoming() {
      // Only a handful of rows can be ahead and visible at once.
      return rows.find(row=>!row.passed);
    }
    function setMessage(message,time=1.2) {r.message=message;r.messageTime=time;}
    function raceHint() {
      if (r.phase==='ready') return 'Steer with the arrows. Boost toward the egg courier.';
      if (r.phase==='paused') return 'Race paused. Resume when ready.';
      if (r.phase==='won') return 'Delivery secured at the dock.';
      if (r.phase==='lost') return r.reason;
      if (r.messageTime>0) return r.message;
      if (r.phase==='escape' && chart.home-r.stageDistance<33) return 'Dock in the '+laneName(dockLane)+' lane.';
      if (r.phase==='chase' && r.gap<9) return 'Match the courier in the '+laneName(r.courierLane)+' lane.';
      const next=upcoming();
      if (next && next.at-r.stageDistance<16 && next.blocked.includes(r.lane)) return 'Barrier ahead! Move to the '+laneName(next.lane)+' lane.';
      if (r.phase==='escape') return 'Egg on board! Follow the belt to the dock.';
      return r.t<4 ? 'Follow the egg courier. Press Boost for speed.' : 'Cross the glowing arrows to recharge Boost.';
    }
    function info() {
      const row=upcoming();
      const near=row ? {kind:row.blocked.length?'gate':'strip',lane:row.lane,blocked:row.blocked.slice(),distance:Math.max(0,row.at-r.stageDistance)} : null;
      return {phase:r.phase,course,courseName:chart.name,speed,lane:r.lane,lanePosition:r.lanePosition,courierLane:r.courierLane,
        gap:Math.max(0,r.gap),pursuerGap:r.lead,dockLane,distance:r.distance,
        remaining:r.egg ? Math.max(0,chart.home-r.stageDistance) : Math.max(0,r.gap-2),
        stageDistance:r.stageDistance,escapeLength:chart.home,elapsedMs:Math.round(1000*r.t),timeMs:Math.round(1000*r.t),
        hull:r.hull,hits:r.hits,boostReady:r.cool<=0 && r.stun<=0,boostCooldown:r.cool,boostActive:r.boostTime>0,
        boostPerfect:r.perfect && r.boostTime>0,combo:r.combo,strips:r.strips,egg:r.egg,
        medal:r.medal,near,hint:raceHint(),reason:r.reason};
    }
    function emit(force=false) {
      const i=info();
      const key=[i.phase,i.lane,i.courierLane,i.hull,i.combo,i.boostReady,Math.ceil(i.boostCooldown),i.boostActive,
        Math.ceil(i.gap),Math.ceil(i.remaining),Math.floor(r.t*4),i.hint].join('/');
      if (force || key!==lastHud) {lastHud=key; call('onUpdate',i);}
    }
    function start() {
      reset(); r.phase='chase'; rows=makeRows('chase'); emit(true); draw(); return info();
    }
    function stop() {
      r.phase='stopped'; rows=[];
    }
    function finish(win,reason) {
      if (r.phase!=='chase' && r.phase!=='escape') return;
      r.phase=win?'won':'lost';r.reason=reason;
      const timeMs=Math.max(1,Math.round(r.t*1000));
      r.medal=!win?0:r.hits===0 && r.strips>=2 && timeMs<=chart.par?3:r.hits<=1 && timeMs<=chart.par*1.55?2:1;
      emit(true);sound(win?'win':'bump');
      call('onFinish',{win,timeMs,medal:r.medal,course,reason,hits:r.hits,strips:r.strips});
    }
    function collect() {
      r.egg=true; r.phase='escape'; r.stageDistance=0; r.lead=22; r.gap=0; r.lock=0;
      rows=makeRows('escape');r.cool=Math.min(r.cool,1.2);r.flash=.7;
      setMessage('Egg secured! Escape to the dock.',1.7);sound('pickup');
    }
    function cross(row) {
      const selected=clamp(Math.round(r.lanePosition),0,2);
      row.passed=true;
      if (row.blocked.includes(selected)) {
        r.hull--;r.hits++;r.combo=0;r.flash=.55;r.stun=.88;r.boostTime=0;r.surge=0;
        r.velocity*=.62;
        if(r.egg) r.lead-=4.5; else r.gap+=4;
        setMessage('Barrier! Your shield absorbed the hit.',1.35);sound('bump');
        if (!r.hull) finish(false,'Shields depleted. Look ahead for an open lane.');
      } else if (row.lane===selected) {
        r.strips++;r.combo++;r.surge=.88;r.cool=Math.max(0,r.cool-1.65);
        setMessage(r.cool<=0?'Charge strip! Boost ready.':'Charge strip! Boost recharging faster.',.92);sound('charge');
      } else r.combo=0;
    }
    function input(action,pressed=true) {
      if (!pressed) return;
      if(action==='pause') {
        if (r.phase==='paused') r.phase=r.previous;
        else if (r.phase==='chase'||r.phase==='escape') {r.previous=r.phase;r.phase='paused';}
        else return;
        emit(true);return;
      }
      if (r.phase!=='chase' && r.phase!=='escape') return;
      if(action==='left'||action==='right') {
        r.lane=clamp(r.lane+(action==='left'?-1:1),0,2);
      } else if(action==='boost' && r.cool<=0 && r.stun<=0) {
        const row=upcoming(), ahead=row?row.at-r.stageDistance:Infinity;
        r.perfect=r.surge>0 || Boolean(row && ahead<=9 && Math.abs(r.lanePosition-row.lane)<.48);
        r.boostTime=r.perfect?1.85:1.45;r.cool=6.4;r.flash=.24;
        setMessage(r.perfect?'Perfect boost!':'Boost engaged.',.8);sound('dash');
      }
      emit();
    }
    function point(nx,ny) {
      if (!Number.isFinite(nx)||!Number.isFinite(ny)||(r.phase!=='chase'&&r.phase!=='escape')) return;
      const scale=clamp((ny*HEIGHT-HORIZON)/(FOOT-HORIZON),.46,1.35);
      r.lane=clamp(Math.round(1+(nx*WIDTH-WIDTH/2)/(LANE*scale)),0,2);
      emit();
    }
    function tick(dt) {
      r.t+=dt;
      r.lanePosition+=clamp(r.lane-r.lanePosition,-dt*5.15,dt*5.15);
      r.courierPosition+=clamp(r.courierLane-r.courierPosition,-dt*1.85,dt*1.85);
      for (const timer of ['boostTime','cool','stun','surge','flash','messageTime']) r[timer]=Math.max(0,r[timer]-dt);
      const target=14.2*speed*(r.stun>0?.57:r.boostTime>0?(r.perfect?1.85:1.58):1)+(r.surge>0?2.4:0);
      r.velocity+=(target-r.velocity)*Math.min(1,dt*5);
      const travel=r.velocity*dt;
      r.distance+=travel;r.stageDistance+=travel;
      const row=upcoming();
      if(row && r.stageDistance>=row.at) cross(row);
      if(r.phase!=='chase' && r.phase!=='escape') return;
      if(r.phase==='chase') {
        // The courier can strafe while ahead. At grappling range it visibly holds its lane.
        const leg=Math.floor((r.stageDistance+8)/(54-course*3));
        if(leg>r.courierTurn && r.gap>11) {
          r.courierTurn=leg;
          r.courierLane=reflect(chart.courier[leg%chart.courier.length],mirrored);
        }
        r.gap=clamp(r.gap+chart.rival*(1+.025*Math.sin(r.t*1.1))*dt-travel,1.1,142);
        if(r.gap<=4.7 && Math.abs(r.courierPosition-r.lanePosition)<.48) r.lock+=dt; else r.lock=0;
        if(r.lock>=.22) collect();
        else if(r.t>=chart.limit || r.gap>=122) finish(false,'The courier slipped away. Use the charge strips and Boost.');
      } else {
        r.lead=clamp(r.lead+travel-chart.guard*dt,0,36);
        if(r.lead<=0) finish(false,'The interceptor caught up. Recharge on the glowing strips.');
        else if(r.stageDistance>=chart.home && Math.abs(r.lanePosition-dockLane)<.53) finish(true,'Egg delivered.');
        else if(r.stageDistance>=chart.home+18) finish(false,'Missed the dock. Follow the green landing lights on the return.');
      }
    }
    function step(seconds) {
      if (!Number.isFinite(seconds)||seconds<=0||(r.phase!=='chase'&&r.phase!=='escape')) return;
      let left=Math.min(120,seconds);
      while(left>1e-8 && (r.phase==='chase'||r.phase==='escape')) {
        const dt=Math.min(left,1/60);tick(dt);left-=dt;
      }
      if(r.phase==='chase'||r.phase==='escape') emit();
    }

    // The floor and every object use one projection. Objects stay in the lane they occupy.
    const [sky, haze, neon, bright, accent]=chart.color;
    function poly(c,ps,fill,edge,width=1) {
      c.beginPath();c.moveTo(ps[0][0],ps[0][1]);
      for(let i=1;i<ps.length;i++) c.lineTo(ps[i][0],ps[i][1]);
      c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}
    }
    function path(c,ps,stroke,width=1) {
      c.beginPath();c.moveTo(ps[0][0],ps[0][1]);
      for(let i=1;i<ps.length;i++) c.lineTo(ps[i][0],ps[i][1]);
      c.lineWidth=width;c.strokeStyle=stroke;c.stroke();
    }
    function oval(c,x,y,a,b,color,rotation=0) {
      c.beginPath();c.ellipse(x,y,a,b,rotation,0,TAU);c.fillStyle=color;c.fill();
    }
    function box(c,x,y,w,h,ink) {c.fillStyle=ink;c.fillRect(x,y,w,h);}
    function label(c,text,x,y,size,ink,align='left') {
      c.font='bold '+size+'px system-ui, sans-serif';c.textAlign=align;c.fillStyle=ink;c.fillText(text,x,y);
    }
    function streak(c,x,y,w,k,col) {box(c,x,y,w,k,col);box(c,x+w+4,y,2*k,k,col);}
    function skyScene(c) {
      const rand=generator(seed^((course+1)*123157));
      const skyFill=c.createLinearGradient(0,0,0,244);skyFill.addColorStop(0,sky);skyFill.addColorStop(.65,haze);skyFill.addColorStop(1,'#16232f');
      c.fillStyle=skyFill;c.fillRect(0,0,WIDTH,HEIGHT);
      for(let i=0;i<92;i++) {
        const x=rand()*WIDTH,y=rand()*153,a=rand();box(c,x,y,a>.9?2.6:1.45,a>.9?2.6:1.45,a>.58?'#bed9dd':'#7795a1');
        if(a>.97){box(c,x-2,y+1,6,1,'#eafff4');box(c,x+1,y-2,1,6,'#eafff4');}
      }
      const px=[653,552,619,631,563][course],py=[55,67,68,45,60][course],pr=[38,25,61,34,42][course];
      const glow=c.createRadialGradient(px,py,2,px,py,pr*2.1);
      glow.addColorStop(0,course===2?'#fff5c4':'#8de0e57d');glow.addColorStop(.5,neon+'3c');glow.addColorStop(1,neon+'00');
      c.fillStyle=glow;c.fillRect(px-pr*2.2,0,pr*4.4,180);
      if(course===4) {
        oval(c,px,py,pr,pr,'#dbabec');oval(c,px,py,pr-3,pr-3,'#060817');
        c.save();c.translate(px,py);c.rotate(-.19);for(let i=0;i<4;i++){
          c.beginPath();c.ellipse(0,0,pr*(1.2+i*.23),5+i*2.1,0,0,TAU);c.lineWidth=3-i*.5;c.strokeStyle=i%2?neon:bright;c.stroke();
        }c.restore();
      } else {
        const orb=c.createLinearGradient(px-pr,py-pr,px+pr,py+pr);
        orb.addColorStop(0,course===2?'#fff6b1':bright);orb.addColorStop(.48,course===2?'#ffbb6e':neon);orb.addColorStop(1,course===2?'#ec6a59':haze);
        oval(c,px,py,pr,pr,orb);
        c.save();c.beginPath();c.arc(px,py,pr,0,TAU);c.clip();
        for(let i=0;i<6;i++) {
          const y=py-pr*.8+i*pr*.27;
          path(c,[[px-pr,y+9],[px-pr*.25,y],[px+pr*.18,y+2],[px+pr,y-8]],course===2?'#ffdc823f':'#264f6b55',2+i%3);
        } c.restore();
        if(course===0 || course===3){c.beginPath();c.ellipse(px,py,pr*1.65,pr*.34,-.32,-.17,Math.PI+1);c.strokeStyle=bright;c.lineWidth=3;c.stroke();}
      }
      for(let layer=0;layer<2;layer++) {
        const ridge=[[0,210]];
        for(let x=-40;x<=960;x+=28+rand()*30) ridge.push([x,107+layer*19+rand()*21]);
        ridge.push([940,220]);poly(c,ridge,layer?'#213144':'#38455b');
      }
      for(let j=0;j<25;j++) {
        const x=j*41+rand()*27-30, w=13+rand()*28, top=101+rand()*44;
        poly(c,[[x,161],[x,top+6],[x+7,top],[x+w,top],[x+w,161]],'#1b2939');
        if(j%3===0)path(c,[[x+w*.5,top],[x+w*.5,top-13]],'#334656',2);
        for(let y=top+8;y<149;y+=8)streak(c,x+5,y,w*.35,2,j%3===0?neon:'#667384');
      }
      // Different silhouettes make each station recognizable before a barrier appears.
      for(const side of [-1,1]) {
        c.save();c.translate(side<0?139:761,149);c.scale(side<0?1:-1,1);
        if(course===0){
          poly(c,[[-66,0],[-61,-8],[-23,-10],[-14,-54],[-2,-62],[10,-58],[20,-11],[61,-9],[70,0]],'#24374b','#6b8f99',2);
          path(c,[[-22,-12],[-9,-47],[3,-49],[16,-13]],neon,3);
          path(c,[[-66,-11],[-64,-30],[-46,-44],[-26,-45]],'#263649',6);
        } else if(course===1){
          for(let k=0;k<3;k++) {const x=-40+k*30,y=-34-(k===1?23:0);box(c,x,y,5,-y,'#293745');path(c,[[x-9,y],[x+2,y-7],[x+14,y]],neon,3);}
          path(c,[[-47,-36],[-11,-47],[4,-59],[23,-43],[40,-34]],'#93c7d5',1.6);
        } else if(course===2){
          for(let k=0;k<2;k++){const x=-68+k*63,y=-35+k*5;box(c,x+23,y,5,-y,'#293544');poly(c,[[x,y],[x+15,y-22],[x+65,y-22],[x+49,y]],'#624e53','#ffd486',2);for(let j=1;j<4;j++)path(c,[[x+13*j,y],[x+15+13*j,y-22]],'#a78668',1);}
        } else if(course===3){
          for(let k=0;k<2;k++){const x=-34+k*59,y=-30-k*7;box(c,x-17,y,34,-y,'#253240');oval(c,x,y,27,27,'#47525f');oval(c,x,y,22,22,'#182733');for(let j=0;j<8;j++){const a=j*TAU/8;poly(c,[[x+4*Math.cos(a),y+4*Math.sin(a)],[x+20*Math.cos(a+.18),y+20*Math.sin(a+.18)],[x+14*Math.cos(a+.7),y+14*Math.sin(a+.7)]],'#657283');}oval(c,x,y,5,5,neon);}
        } else {
          for(let k=0;k<3;k++){const x=-58+k*41,at=-45-(k===1?33:0);poly(c,[[x,0],[x+5,at+9],[x+10,at],[x+17,0]],'#131a2c','#456178',2);path(c,[[x+7,at+13],[x+5,-8]],neon,2);}
        }
        c.restore();
      }
      poly(c,[[0,163],[152,151],[265,157],[354,144],[450,147],[550,144],[690,156],[770,149],[900,163],[900,520],[0,520]],'#101b29');
      for(let i=0;i<42;i++){const x=rand()*WIDTH,y=163+rand()*338;path(c,[[x,y],[x+10+rand()*60,y],[x+48,y+8]],'#263440',1.5);}
      for (const side of [-1,1]) {
        c.save(); if(side===1){c.translate(WIDTH,0);c.scale(-1,1);}
        poly(c,[[0,212],[165,178],[240,176],[236,182],[0,246]],'#203143');
        path(c,[[0,216],[167,180],[227,178]],'#526674',2);
        for(let k=0;k<7;k++) {
          const x=k*39, y=227-k*7;path(c,[[x,y],[x+13,y+1],[x+19,y-2]],neon+'6f',1.8);
        }
        poly(c,[[0,308],[95,280],[158,275],[125,290],[47,306],[0,327]],'#243447');
        c.restore();
      }
    }
    function makeBackdrop() {
      if(!canvas?.ownerDocument?.createElement)return null;
      const layer=canvas.ownerDocument.createElement('canvas');layer.width=WIDTH;layer.height=HEIGHT;
      const c=layer.getContext('2d');if(!c)return null;skyScene(c);return layer;
    }
    function strip(c,l1,l2,z1,z2,fill) {
      const a=project(l1,z1),b=project(l2,z1),d=project(l2,z2),e=project(l1,z2);
      poly(c,[[a.x,a.y],[b.x,b.y],[d.x,d.y],[e.x,e.y]],fill);
    }
    function across(c,z,l1,l2,ink,width) {
      const a=project(l1,z), b=project(l2,z);
      path(c,[[a.x,a.y],[b.x,b.y]],ink,width*a.scale);
    }
    function road(c) {
      const fade=c.createLinearGradient(0,HORIZON,0,HEIGHT);fade.addColorStop(0,'#405367');fade.addColorStop(.45,'#35465a');fade.addColorStop(1,'#233547');
      strip(c,-.63,2.63,-10,650,fade);
      for(let i=0;i<3;i++)strip(c,i-.475,i+.475,-10,650,i===1?'#344757':'#304150');
      for(const edge of [-.57,2.57]) {
        strip(c,edge-.067,edge+.067,-10,650,'#8998a6');strip(c,edge-.026,edge+.026,-10,650,'#293e4d');
      }
      for(const divider of [.5,1.5]) {strip(c,divider-.018,divider+.018,-10,650,'#192e3e');strip(c,divider-.005,divider+.005,-10,650,'#78909b');}
      const ribOffset=r.distance%2.5;
      for(let z=105-ribOffset;z>=-9;z-=2.5){
        const front=project(1,z);
        across(c,z,-.49,2.49,'#293847',.95);
        across(c,z+.09,-.49,2.49,'#586b76',.7);
        if(front.scale>.49) {
          for(let lane=0;lane<3;lane++)
            across(c,z+.16,lane-.20,lane+.20,'#86949a55',.8);
        }
      }
      const offset=r.distance%10;
      for(let z=210-offset;z>=-9;z-=10) {
        const p=project(1,z);
        across(c,z,-.49,2.49,'#182a39',2.2);
        across(c,z+.22,-.49,2.49,'#70828a',.9);
        for(let lane=0;lane<3;lane++) {
          const a=project(lane-.43,z+2),b=project(lane-.32,z+2);
          path(c,[[a.x,a.y],[b.x,b.y]],'#879ca4',1.7*p.scale);
        }
        for(const edge of [-.57,2.57]) strip(c,edge-.037,edge+.037,z+.4,z+3,neon);
      }
      const sideOffset=r.distance%32;
      for(let z=248-sideOffset;z>=-10;z-=32) {
        for(const side of [-1,1]){
          const a=project(1+side*1.76,z),k=a.scale;
          c.save();c.translate(a.x,a.y);c.scale(k*(side>0?-1:1),k);
          poly(c,[[-21,0],[-18,-15],[-5,-32],[1,-30],[7,-9],[4,0]],'#213342','#718593',1.8);
          poly(c,[[-13,-17],[-6,-29],[-1,-28],[-8,-16]],neon);c.restore();
        }
      }
    }
    function drivePods(c) {
      for(const right of [false,true]){
        c.save();if(right){c.translate(WIDTH,0);c.scale(-1,1);}
        poly(c,[[-12,363],[38,334],[67,333],[102,358],[131,416],[108,461],[53,495],[-10,493]],'#26394a','#606e7d',2);
        poly(c,[[-5,365],[39,341],[63,341],[80,354],[4,393]],'#4c5e6e');
        for(let i=0;i<5;i++) path(c,[[6+i*11,368-i*4],[22+i*11,361-i*4]],'#9aadb2',2);
        poly(c,[[-5,410],[37,381],[72,374],[111,405],[97,444],[42,477],[-7,467]],'#162535','#415361',2);
        c.save();c.translate(55,423);c.rotate(-.56);c.scale(1,.83);
        oval(c,0,0,48,37,'#596d78');oval(c,0,0,42,32,'#1d2c39');oval(c,0,0,34,27,'#74848c');
        c.save();c.scale(1,.77);c.rotate(r.distance*.069);
        for(let i=0;i<8;i++){c.rotate(TAU/8);poly(c,[[8,-4],[31,-7],[32,-2],[11,4]],'#334652');}
        c.restore();oval(c,0,0,13,10,'#263847');oval(c,0,0,6,5,neon);c.restore();
        path(c,[[-2,482],[33,484],[82,459]],accent,4);
        c.restore();
      }
    }
    function barrier(c,x,y,s) {
      c.save();c.translate(x,y);c.scale(s,s);
      oval(c,0,3,68,7,'#111a259c');
      poly(c,[[-66,-2],[-59,-34],[-49,-41],[49,-41],[58,-34],[66,-2]],'#233343','#101c27',3);
      poly(c,[[-59,-31],[-49,-40],[47,-40],[56,-31]],'#d1a06c');
      poly(c,[[-56,-29],[57,-29],[61,-8],[-61,-8]],'#dd754c');
      for(let j=-42;j<=39;j+=30)poly(c,[[j-8,-27],[j+4,-27],[j-7,-10],[j-19,-10]],'#613f41');
      poly(c,[[-17,-29],[0,-46],[17,-29],[0,-13]],'#fcdbc1','#ff8c5d',2);
      path(c,[[0,-37],[0,-28]],'#65343c',3);box(c,-1.6,-25,3.2,3,'#65343c');
      box(c,-61,-7,122,4,'#6d8188');
      c.restore();
    }
    function charger(c,ln,z) {
      strip(c,ln-.35,ln+.35,z-2,z+3,'#193e4e');
      const center=project(ln,z);c.save();c.translate(center.x,center.y);c.scale(center.scale,center.scale);
      for(let j=0;j<2;j++) {
        const y=7-j*10;poly(c,[[-43,y],[-14,y-9],[0,y-11],[15,y-9],[43,y],[19,y],[0,y-5],[-19,y]],j?neon:'#c3f9eb');
      }
      c.restore();
    }
    function dock(c,z) {
      if (z>190 || z<-10) return;
      const p=project(dockLane,z),s=p.scale;
      strip(c,dockLane-.48,dockLane+.48,z-2,z+10,'#2a645d');
      c.save();c.translate(p.x,p.y);c.scale(s,s);
      for(const sign of [-1,1]) {
        poly(c,[[sign*67,2],[sign*81,2],[sign*82,-59],[sign*74,-71],[sign*62,-70],[sign*62,-53],[sign*68,-48]],'#293d46','#86cbb2',2);
        box(c,sign<0?-79:71,-52,8,36,'#abffbd');
      }
      path(c,[[-73,-65],[-57,-89],[57,-89],[73,-65]],'#233b4a',11);
      path(c,[[-74,-65],[-58,-90],[58,-90],[74,-65]],'#9bffc4',3);
      label(c,'DOCK',0,-73,16,'#d8ffe4','center');
      for(let i=0;i<4;i++)box(c,-56+i*29,-2,15,4,'#abffbd');
      c.restore();
    }
    function courier(c) {
      if(r.egg)return;
      const z=clamp(r.gap,1.1,100),p=project(r.courierPosition,z),s=p.scale*.89;
      const bob=4*Math.sin(r.t*4);
      c.save();c.translate(p.x,p.y);c.scale(s,s);
      if(z>10) {
        const marker=1/Math.max(.5,s);
        c.save();c.scale(marker,marker);poly(c,[[-4,-47],[4,-47],[0,-42]],'#ffdd94');
        path(c,[[-10,-49],[-17,-49],[-17,-43]],'#f5d598',1.5);path(c,[[10,-49],[17,-49],[17,-43]],'#f5d598',1.5);c.restore();
      }
      oval(c,0,0,49,8,'#101a2685');c.translate(0,-15+bob);
      for(const sign of [-1,1]){
        poly(c,[[sign*9,-46],[sign*28,-54],[sign*64,-43],[sign*51,-37],[sign*22,-38],[sign*15,-21]],'#294452','#b7dcdf',2.3);
        poly(c,[[sign*29,-48],[sign*56,-44],[sign*50,-40],[sign*28,-43]],neon);
        path(c,[[sign*20,-30],[sign*29,-18],[sign*18,-11]],'#a0b5aa',3);
        poly(c,[[sign*23,-37],[sign*37,-37],[sign*32,-21-bob],[sign*27,-17]],'#78eef0b0');
      }
      poly(c,[[-19,-44],[-13,-58],[0,-65],[13,-58],[19,-44],[13,-34],[-13,-34]],'#bed2ce','#1f3445',2.8);
      poly(c,[[-10,-55],[2,-59],[12,-51],[5,-47],[-9,-49]],'#168b9c');
      // A luminous egg remains visible inside the open courier harness.
      c.beginPath();c.moveTo(0,-40);c.bezierCurveTo(9,-39,19,-22,17,-12);c.bezierCurveTo(15,2,-13,3,-17,-10);c.bezierCurveTo(-19,-20,-9,-39,0,-40);c.fillStyle='#f6e6ac';c.fill();c.strokeStyle='#6f634d';c.lineWidth=2.2;c.stroke();
      poly(c,[[-13,-20],[-3,-26],[2,-20],[11,-26],[14,-19],[3,-13],[-3,-19],[-11,-15]],'#f3a762');
      oval(c,-4,-30,3,5,'#fffae0',.48);
      if(r.gap<12) {
        path(c,[[-37,-53],[-44,-53],[-44,-43]],bright,3);
        path(c,[[37,-53],[44,-53],[44,-43]],bright,3);
      }
      c.restore();
    }
    function runner(c) {
      const p=project(r.lanePosition,0),lean=clamp(r.lane-r.lanePosition,-1,1)*8;
      const gait=Math.sin(r.distance*.38), stride=gait*10, bob=Math.abs(gait)*3;
      c.save();c.translate(p.x,p.y);c.scale(.96,.96);
      oval(c,0,1,36,7,'#09192690');
      if(r.boostTime>0) {
        for(const dir of [-1,1]) {
          const kick=10+8*Math.sin(r.t*27+dir);
          poly(c,[[dir*9,-43],[dir*22,-41],[dir*28,15+kick],[dir*15,7]],'#74f9e9b0');
          poly(c,[[dir*13,-36],[dir*19,-37],[dir*22,5+kick]],'#d5fff0');
        }
      }
      c.translate(lean,-bob);
      for(const sign of [-1,1]) {
        const foot=sign*stride;
        const hipX=sign*11, kneeX=sign*(14+Math.max(0,-foot)*.26);
        path(c,[[hipX,-36],[kneeX,-17+foot*.46],[sign*18,-3+foot*.65]],'#101f34',11);
        path(c,[[hipX,-35],[kneeX,-20+foot*.46]],'#697d91',8);
        path(c,[[kneeX,-16+foot*.46],[sign*18,-7+foot*.65]],'#96afb7',7);
        poly(c,[[sign*13,-7+foot*.65],[sign*23,-8+foot*.65],[sign*25,foot*.62],[sign*12,foot*.62]],'#243847',neon,1.4);
        const handX=sign*(27+Math.max(0,foot)*.2);
        path(c,[[sign*17,-63],[sign*26,-52-foot*.45],[handX,-42-foot*.8]],'#17283a',9);
        path(c,[[sign*18,-62],[sign*25,-53-foot*.45]],'#a6b7be',6);
        oval(c,handX,-40-foot*.8,4.5,5.5,neon);
      }
      poly(c,[[-20,-66],[-12,-72],[12,-72],[20,-66],[17,-45],[10,-34],[-10,-34],[-16,-46]],'#687c8b','#192939',2.5);
      poly(c,[[-14,-64],[-8,-68],[8,-68],[14,-64],[10,-44],[0,-39],[-10,-44]],'#243546');
      path(c,[[-13,-60],[-7,-64],[7,-64],[13,-60]],'#b2fae8',3);
      if(r.egg){
        oval(c,0,-52,11,15,'#edbd79');oval(c,-3,-57,3,5,'#fff0bb',.4);
        path(c,[[-10,-50],[-1,-47],[10,-51]],'#805957',2.4);
      } else {box(c,-6,-57,12,4,neon);box(c,-4,-50,8,3,'#758c9a');}
      poly(c,[[-14,-76],[-12,-88],[-5,-95],[7,-95],[14,-87],[15,-75],[9,-67],[-7,-67]],'#c5d3d4','#1b2c3e',2.5);
      poly(c,[[-12,-78],[13,-78],[11,-71],[6,-69],[-7,-70]],'#284450');
      path(c,[[-10,-76],[-3,-75],[10,-76]],neon,2.5);
      poly(c,[[-6,-92],[2,-93],[4,-81],[-2,-80]],'#839aa4');
      c.restore();
      if (r.egg && r.stageDistance<19) {
        const t=r.stageDistance/19;
        c.save();c.globalAlpha=(1-t)*.82;
        c.beginPath();c.ellipse(p.x,p.y-4,33+37*t,8+9*t,0,0,TAU);c.strokeStyle=bright;c.lineWidth=3*(1-t)+1;c.stroke();
        for(let i=0;i<8;i++){
          const a=i*TAU/8+t, x=p.x+Math.cos(a)*(22+29*t),y=p.y-48+Math.sin(a)*19-21*t;
          poly(c,[[x,y-3],[x+2.4,y],[x,y+3],[x-2.4,y]],'#ffe2a3');
        }
        c.restore();
      }
    }
    function interceptor(c) {
      // Searchlights creep up from behind as the interceptor closes on the runner.
      const heat=1-clamp(r.lead/36,0,1);
      const w=35+heat*57,top=HEIGHT-heat*112;
      for(const side of [-1,1]){
        const x=WIDTH/2+side*(145-heat*37);
        const gradient=c.createLinearGradient(0,top,0,HEIGHT);
        gradient.addColorStop(0,'#ff956800');gradient.addColorStop(1,'#ff895a55');
        poly(c,[[x-side*22,HEIGHT],[x+side*14,HEIGHT],[x+side*w,top],[x-side*w,top]],gradient);
        if(heat>.45) {
          const y=HEIGHT+10-(heat-.45)*64;
          poly(c,[[x-side*30,y+26],[x-side*21,y+3],[x,y-7],[x+side*23,y],[x+side*29,y+21]],'#263341','#778b99',2);
          path(c,[[x-side*16,y+4],[x,y-2],[x+side*15,y+3]],'#ff8667',3);
        }
      }
    }
    function hud(c) {
      poly(c,[[0,0],[259,0],[244,35],[0,35]],'#0b162ae3');
      box(c,12,11,4,15,neon);
      label(c,String(course+1).padStart(2,'0')+'  /  '+chart.name.toUpperCase(),25,24,15,'#e1f1ee');
      if (r.phase==='chase'||r.phase==='escape'||r.phase==='paused') {
        const text=r.egg?'DOCK  '+laneName(dockLane).toUpperCase():'COURIER  '+Math.ceil(r.gap)+' m';
        poly(c,[[650,0],[900,0],[900,35],[665,35]],'#0b162ae3');
        label(c,text,881,24,17,r.egg?'#bcffd3':'#f7e4ae','right');
      }
      if(r.boostTime>0) {
        for(let i=0;i<7;i++){
          const side=i%2?1:-1, y=179+((r.t*253+i*79)%306), x=450+side*(115+(y-179)*.86+i*9);
          path(c,[[x,y],[x+side*21,y+30]],'#bcfeee66',2+i%3);
        }
      }
      if (r.flash>.03 && !r.egg && r.stun>0) {
        c.save();c.globalAlpha=Math.min(.46,r.flash);box(c,0,0,5,HEIGHT,'#ff9267');box(c,WIDTH-5,0,5,HEIGHT,'#ff9267');c.restore();
      }
      if(r.phase==='paused'){
        box(c,0,0,WIDTH,HEIGHT,'#06121d88');
        poly(c,[[316,218],[584,218],[597,231],[584,273],[316,273],[303,260]],'#102237',neon,2);
        label(c,'BELT PAUSED',450,254,27,'#e7faf3','center');
      } else if(r.phase==='chase' && r.t<4.3) {
        poly(c,[[274,474],[626,474],[635,484],[625,505],[275,505],[265,496]],'#102235e8');
        label(c,'MATCH THE EGG COURIER’S LANE',450,496,15,'#fff0c9','center');
      } else if(r.egg && chart.home-r.stageDistance<40 && r.phase==='escape') {
        const text=laneName(dockLane).toUpperCase()+' LANE  /  DOCK';
        poly(c,[[292,474],[608,474],[619,484],[608,505],[292,505],[281,495]],'#172f36ef','#78d6ac',1);
        label(c,text,450,496,18,'#c6ffd1','center');
      }
    }
    function draw() {
      if(!ctx || !canvas || r.phase==='stopped') return;
      if(!backdrop) backdrop=makeBackdrop();
      ctx.save();ctx.setTransform(canvas.width/WIDTH,0,0,canvas.height/HEIGHT,0,0);
      if(backdrop)ctx.drawImage(backdrop,0,0);else skyScene(ctx);
      road(ctx);drivePods(ctx);
      const sprites=[];
      if (r.egg) {
        const z=chart.home-r.stageDistance;
        if (z<190 && z>-10) sprites.push({z,paint:()=>dock(ctx,z)});
      } else sprites.push({z:r.gap,paint:()=>courier(ctx)});
      for(const row of rows) {
        const z=row.at-r.stageDistance;
        if(z>180)break;
        if(z< -8)continue;
        sprites.push({z,paint:()=>{
          charger(ctx,row.lane,z);
          for(const lane of row.blocked) {const p=project(lane,z);barrier(ctx,p.x,p.y,p.scale);}
        }});
      }
      sprites.push({z:0,paint:()=>runner(ctx)});
      sprites.sort((a,b)=>b.z-a.z).forEach(sprite=>sprite.paint());
      if(r.egg)interceptor(ctx);
      hud(ctx);ctx.restore();
    }
    return Object.freeze({start,stop,step,draw,input,point,info});
  }
  function parMs(course) {return courses[clamp(Math.trunc(finite(course,0)),0,4)].par;}
  const api=Object.freeze({create,parMs});
  if(root)root.EggBelt=api;
  if(typeof module==='object' && module.exports)module.exports=api;
})(typeof window==='undefined'?null:window);
