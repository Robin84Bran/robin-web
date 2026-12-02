/* Offline signal console. A saved descriptor reconstructs its original four choices. */
(function (root, factory) {
  const signals = factory();
  if (typeof module === "object" && module.exports) module.exports = signals;
  if (root) root.EggSignals = signals;
})(typeof window === "undefined" ? null : window, function () {
  "use strict";
  const SUBJECTS = ["math", "science"];
  const LIMIT = 999999999;
  const MAX_DATE = Date.UTC(9999, 11, 31, 23, 59, 59, 999);
  const bounded = (value, min, max, fallback = min) => Number.isFinite(value) ?
    Math.min(max, Math.max(min, Math.floor(value))) : fallback;
  const subjectOK = name => SUBJECTS.includes(name);
  function hash(text) {
    let value = 2166136261;
    for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
    return value >>> 0;
  }
  function random(seed) {
    let n = seed >>> 0;
    return (lo, hi) => {
      n = (n + 0x6d2b79f5) >>> 0;
      let z = Math.imul(n ^ (n >>> 15), 1 | n);
      z ^= z + Math.imul(z ^ (z >>> 7), 61 | z);
      const unit = ((z ^ (z >>> 14)) >>> 0) / 4294967296;
      return lo + Math.floor(unit * (hi - lo + 1));
    };
  }
  function shuffle(values, pick) {
    const out = [...values];
    for (let i = out.length - 1; i > 0; i--) {
      const j = pick(0, i);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  const word = (options, pick) => options[pick(0, options.length - 1)];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function number(title, prompt, right, wrong, unit, explanation) {
    const values = new Set([right]);
    for (const n of wrong) if (Number.isInteger(n) && n >= 0) values.add(n);
    for (let d = 1; values.size < 4; d++) values.add(right + d);
    const show = n => String(n) + (unit ? " " + unit : "");
    return { title, prompt, answer: show(right), alternatives: [...values].slice(1,4).map(show), explanation };
  }
  const words = (title, prompt, answer, alternatives, explanation) => ({ title,prompt,answer,alternatives,explanation });
  const math = {
    cargo(l,p) {
      const packs=p(3,5+l), crates=p(4,5+l*2), lose=p(1,crates-1), share=p(2,3+l);
      const left=packs*crates-lose, each=Math.floor(left/share), rem=left%share;
      if(l>=5) return number("Reverse manifest",`The crew reserves ${lose} cells. It gives ${share} rovers ${each} cells EACH and has ${rem} more cells left. Every cell came from full crates of ${crates} cells. How many crates did it start with?`,
        packs,[share*each,Math.floor(share*each/crates),packs+1,packs*crates],"crates",
        `Work backward. The load was ${share} × ${each} + ${rem} + ${lose} = ${packs*crates} cells. Divide by ${crates} cells per crate to get ${packs} crates.`);
      return number("Supply manifest", `A courier loads ${packs} crates of ${crates} cells. ${lose} cells stay at base. Split the rest equally among ${share} rovers. How many whole cells can EACH rover get?`,
        each,[Math.ceil(left/share),left,Math.floor(packs*crates/share),each-1,each+2],"cells",
        `${packs} × ${crates} − ${lose} = ${left} cells. Dividing by ${share} gives ${each} each and ${rem} left over.`);
    },
    fraction(l,p) {
      const d=l<3?p(3,5):p(5,6+l), n=p(1,d-1), per=p(3+l,7+2*l), tank=d*per, add=p(2,Math.min(6+2*l,n*per));
      if(l>=5) {
        const split=p(2,5), initial=tank*split, remaining=(d-n)*per*split, sent=remaining/split;
        return number("Two-stage transfer",`A tank starts with ${initial} L. The crew sends ${n}/${d} of the starting amount to one rover. It then sends 1/${split} of the REMAINING coolant to another. How much is left?`,
          remaining-sent,[remaining,sent,initial-n*per-sent,remaining+sent],"L",
          `After the first transfer ${initial} − (${initial} ÷ ${d} × ${n}) = ${remaining} L remains. The next transfer uses ${remaining} ÷ ${split} = ${sent} L, leaving ${remaining-sent} L.`);
      }
      return number("Coolant transfer",`A full tank holds ${tank} L. The crew transfers ${n}/${d} of it to a rover, then adds ${add} L to the original tank. How much is in the original tank now?`,
        tank-n*per+add,[n*per+add,tank-n*per,tank-per+add,tank+n*per-add],"L",
        `One of ${d} equal portions is ${tank} ÷ ${d} = ${per} L. Moving ${n} of those portions leaves ${tank-n*per} L. Adding ${add} gives ${tank-n*per+add} L.`);
    },
    deck(l,p) {
      const border=l<=2?1:p(1,Math.min(4,l-1)), w=p(3,6+l)+2*border, h=p(3,5+l)+2*border;
      const inside=(w-2*border)*(h-2*border);
      return number("Shield deck", `A rectangular deck is ${w} m by ${h} m. A strip ${border} m wide runs INSIDE all four edges. What is the area of the uncovered rectangle in the middle?`,
        inside,[w*h-inside,(w-border)*(h-border),w*h,(w-2*border)*h],"m²",
        `Both sides take up space. The middle measures ${w} − 2 × ${border} = ${w-2*border} m by ${h-2*border} m. Its area is ${inside} m².`);
    },
    relay(l,p) {
      const a=p(2,3+l), b=a+p(1,2+l), cycle=a*b/gcd(a,b), offset=l>=4?p(2,16):0;
      return number("Relay synchronizer",`Two beacons flash together at second ${offset}. One flashes every ${a} seconds and the other every ${b}. At which second will they next flash together?`,
        offset+cycle,[offset+a+b,offset+b,offset+2*cycle,cycle],"s",
        `The first positive number divisible by both ${a} and ${b} is ${cycle}. Counting ${cycle} seconds from second ${offset} reaches second ${offset+cycle}.`);
    },
    vector(l,p) {
      const east=p(4,8+l), west=p(1,east-1), north=p(2,3+l), scale=p(2,3+l);
      return number("Navigation grid",`Vector flies ${east} squares east, ${north} north and ${west} west. Each square is ${scale} km. It can return using only horizontal or vertical moves. What is the SHORTEST way home in km?`,
        (east-west+north)*scale,[(east+west+north)*scale,(east-west)*scale,east-west+north,(east+north)*scale],"km",
        `The east and west moves cancel by ${west} squares. Home lies ${east-west} squares west and ${north} south, so the shortest grid route is ${east-west+north} × ${scale} = ${(east-west+north)*scale} km.`);
    },
    pattern(l,p) {
      const a=p(2,12+l), gap=p(2,4+l), rise=l<3?0:p(1,l-1);
      const seq=[a]; for(let i=0;i<4;i++)seq.push(seq[i]+gap+i*rise);
      return number("Pulse register",`A controller starts at ${seq[0]}. Each increase is ${rise===0?"the same size":rise+" larger than the previous increase"}. Four readings are ${seq.slice(0,4).join(", ")}. What comes next?`,
        seq[4],[seq[3]+gap,seq[3]+gap+2*rise,seq[4]+gap,seq[4]-1],"",
        `The first three increases are ${gap}, ${gap+rise}, ${gap+2*rise}. The next increase is ${gap+3*rise}, so ${seq[3]} + ${gap+3*rise} = ${seq[4]}.`);
    },
    dock(l,p) {
      const names=shuffle(["Ash","Echo","Nova","Zen"],p);
      const [a,b,c,d]=names;
      if(l<4) return words("Docking order",`${a}, ${b} and ${c} dock once each. ${a} docks before ${b}. ${c} cannot be first and ${b} cannot be last. Who docks last?`,c,[a,b,"The clues allow two answers."],
        `${a} must be first: ${c} cannot be first, and ${b} needs ${a} before it. ${b} must be second since it cannot be last. That leaves ${c} last.`);
      return words("Docking order",`Four ships arrive. ${b} is immediately after ${a}. ${c} is before ${a}. ${d} is after ${b}. Which ship is THIRD?`,b,[a,c,d],
        `${a} and ${b} form a pair. With ${c} before that pair and ${d} after it, the order is ${c}, ${a}, ${b}, ${d}.`);
    },
    ratio(l,p) {
      const a=p(2,3+l), b=p(1,a-1), per=p(3,5+2*l);
      return number("Thruster mix",`A palette uses blue and gold lights in a ${a} to ${b} ratio. It has ${(a+b)*per} lights altogether. How many are gold?`,
        b*per,[a*per,(a+b)*per-b,b*(a+b),per],"lights",
        `One group has ${a+b} lights. There are ${(a+b)*per} ÷ ${a+b} = ${per} groups. Each has ${b} gold, giving ${b*per} gold lights.`);
    }
  };

  const experiments = [
    ["wheel tread", "stopping distance", "starting speed", "the same rover on the same surface"],
    ["panel angle", "electrical output", "lamp brightness", "the same panel at the same distance from the lamp"],
    ["fin shape", "glide distance", "launch speed", "identical gliders with equal total mass"],
    ["insulation thickness", "cooling rate", "starting temperature", "identical cups in the same room"],
    ["parachute area", "fall time", "payload mass", "the same release height and air conditions"]
  ];
  const science = {
    controls(l,p) {
      const [factor,outcome,confound,setup]=word(experiments,p), trials=p(3,5+l);
      if(l<3) return words("Fair-test protocol",`A team wants to test how ${factor} affects ${outcome}. They use ${setup} for ${trials} trials per setting. Which plan best isolates the effect?`,
        `Change ${factor}; keep ${confound} the same.`,[`Change ${factor} and ${confound} together.`,`Change only ${confound}.`,`Keep ${factor} unchanged for every test.`],
        `A fair comparison deliberately changes ${factor}, measures ${outcome} and holds other influences, including ${confound}, steady. Repeats reveal how much results vary.`);
      return words("Confounded trial",`One team changes both ${factor} and ${confound}. It measures a change in ${outcome} in ${trials} trials. Which follow-up could test whether ${factor} caused the difference?`,
        `Compare settings of ${factor} at the same ${confound}.`,[`Repeat with both variables changing together.`,`Keep both variables fixed at one setting.`,`Measure only ${confound} and stop measuring ${outcome}.`],
        `The first trials cannot separate two changes. Use ${setup}, hold ${confound} steady, change only ${factor} and repeat at each setting.`);
    },
    heat(l,p) {
      const hot=p(56,77), a=p(5,8+l), b=a+p(3,5+l), mins=p(3,9);
      if (l<3) return words("Thermal evidence",`Identical cups of water start at ${hot}°C in the same room. After ${mins} minutes, insulated A reads ${hot-a}°C and bare B reads ${hot-b}°C. Which conclusion fits these readings?`,
        "A lost heat more slowly over this interval.",["A gained heat from its insulation.","B lost less heat than A.","A will never reach room temperature."],
        `A cooled by ${a}°C and B by ${b}°C in the same time. A smaller drop supports slower cooling here. These readings do not predict an exact final temperature.`);
      return number("Thermal comparison",`Two equal water samples start at ${hot}°C. After ${mins} minutes A reads ${hot-a}°C and B reads ${hot-b}°C. How many degrees MORE did B cool than A?`,
        b-a,[a,b,a+b,hot-b],"°C",`A fell ${a}°C, and B fell ${b}°C. Compare their drops: ${b} − ${a} = ${b-a}°C.`);
    },
    density(l,p) {
      const va=p(2,4+l), vb=p(3,7+l), lower=p(2,3+l), higher=lower+p(1,3);
      const [da,db]=shuffle([lower,higher],p);
      if(l<4) return words("Sample scanner",`Sample A has mass ${va*da} g and volume ${va} cm³. B has mass ${vb*db} g and volume ${vb} cm³. Density is mass divided by volume. Which sample has more mass per cm³?`,
        da>db?"Sample A":"Sample B",[da>db?"Sample B":"Sample A","Both have the same density.","The volumes must be equal to compare."],
        `A has ${va*da} ÷ ${va} = ${da} g per cm³. B has ${vb*db} ÷ ${vb} = ${db} g per cm³, so ${da>db?"A":"B"} is denser.`);
      return number("Sample scanner",`A solid has mass ${va*da} g and volume ${va} cm³. A second, larger piece of the SAME uniform material has volume ${vb+va} cm³. What is its mass?`,
        da*(vb+va),[da*vb,va*da+vb,va+vb,da*(va+vb+1)],"g",
        `The material contains ${va*da} ÷ ${va} = ${da} g per cm³. The larger piece has ${da} × ${va+vb} = ${da*(va+vb)} g.`);
    },
    circuits(l,p) {
      const [a,b]=shuffle(["amber","teal","violet","white"],p);
      if(l<3) return words("Circuit trace",`A battery, a switch and the ${a} lamp form one complete loop. The ${b} lamp is drawn nearby with neither terminal connected. The switch closes. Which lamps light if all parts work?`,
        `Only the ${a} lamp.`,[`Only the ${b} lamp.`,"Both lamps.","Neither lamp."],
        `Current needs a complete path through the battery and lamp. Only the ${a} lamp belongs to the closed loop.`);
      const parallel=p(0,1)===1, target=parallel?`Only the ${b} lamp stays lit.`:"Both lamps go out.";
      return words("Circuit trace",`The ${a} and ${b} lamps are lit from one working battery. ${parallel?"Each has its own separate branch across the battery.":"They sit one after the other in a single loop."} The ${a} lamp is removed, leaving a gap. What happens?`,
        target,[parallel?"Both lamps go out.":`Only the ${b} lamp stays lit.`,`Only the ${a} lamp stays lit.`,"Both lamps stay lit."],
        parallel?`The gap opens only the ${a} branch. The ${b} lamp still has a complete path through the battery.`:"A gap anywhere in a single series loop breaks the path for every lamp.");
    },
    lever(l,p) {
      const left=p(2,4+l), arm=p(2,3+l), blocks=left*arm;
      if(l>=5) {
        const outer=p(2,5), inner=p(1,4), other=blocks+inner*outer;
        return number("Balance rig",`A beam is pivoted at its centre. On the left are ${other} equal weights, 1 mark from the pivot. On the right are ${inner} weights at ${outer} marks. How many MORE weights must go on the right at ${arm} marks to balance it? Ignore beam weight.`,
          left,[other,other-inner,Math.floor(other/arm),blocks],"weights",
          `Left turning effect is ${other}. The first right group supplies ${inner} × ${outer} = ${inner*outer}. The gap is ${blocks}; divide by arm length ${arm} to find ${left} more weights.`);
      }
      return number("Balance rig",`A level beam turns on its centre. ${blocks} identical weights sit 1 mark to the left. How many identical weights placed ${arm} marks to the right would balance it? Ignore the beam's own weight.`,
        left,[blocks,blocks*arm,blocks-arm,left+arm],"weights",
        `Turning effect is weight × distance. The left side gives ${blocks} × 1 = ${blocks}. On the right, ${left} × ${arm} gives the same turning effect.`);
    },
    motion(l,p) {
      const speed=p(2,4+l), go=p(3,6+l), stop=p(1,4), more=p(1,4+l);
      return number("Rover telemetry",`A rover moves at ${speed} m/s for ${go} s, parks for ${stop} s, then moves at ${l>=4?2*speed:speed} m/s for ${more} s. How FAR does it travel altogether?`,
        speed*go+(l>=4?2:1)*speed*more,[speed*(go+stop+more),speed*go,speed*(go+more+stop+1),go+stop+more],"m",
        `First leg: ${speed} × ${go} = ${speed*go} m. No distance is covered while parked. The second leg adds ${(l>=4?2:1)*speed*more} m, for ${speed*go+(l>=4?2:1)*speed*more} m total.`);
    },
    echoes(l,p) {
      const speed=p(2,4+l)*100, sec=p(1,2+l), distance=speed*sec/2;
      if(l>=5) {
        const ms=sec*100, oneWay=speed*ms/2000;
        return number("Echo ranging",`An echo returns after ${ms} milliseconds. Sound travels at ${speed} metres per second here. A second equals 1,000 milliseconds. The sensor and wall stay still. How far apart are they?`,
          oneWay,[2*oneWay,oneWay*10,oneWay+speed,oneWay*20],"m",
          `${ms} milliseconds is ${ms/1000} seconds. The round trip covers ${speed} × ${ms/1000} = ${2*oneWay} m. One direction is half of that: ${oneWay} m.`);
      }
      return number("Echo ranging",`A sensor sends one sound pulse straight to a wall and receives its echo ${sec} s later. Sound travels ${speed} m each second here. How far away is the wall?`,
        distance,[speed*sec,2*speed*sec,speed+sec,distance+speed],"m",
        `In ${sec} s the sound covers ${speed*sec} m for the round trip. The outward and return paths are equal, so the wall is ${speed*sec} ÷ 2 = ${distance} m away.`);
    },
    repeat(l,p) {
      const centre=p(14,31)+l, d=2*p(1,4), bad=centre+p(15,23), series=[centre-d,centre,centre+d,bad];
      if(l<4) return words("Sensor check",`Under the same steady conditions, one sensor reads ${shuffle(series,p).join(", ")} units. One reading is far from the others. What is the most useful next step?`,
        "Inspect the setup and take several more readings.",["Erase the odd result without recording it.","Treat the highest value as certain.","Change the setup for every repeat."],
        `Three readings cluster near ${centre}. The unusual ${bad} might reflect measurement error or a real change. Checking the setup and repeating can help distinguish them.`);
      return number("Sensor check",`A sensor reads ${shuffle(series,p).join(", ")} units. To reduce the influence of an extreme reading, the crew uses the median. What is the median? For four values, average the middle two.`,
        centre+d/2,[centre,2*centre,centre+d,centre-d],"units",
        `Sorted: ${series.join(", ")}. The median is (${centre} + ${centre+d}) ÷ 2 = ${centre+d/2} units.`);
    }
  };

  const BANK = { math, science };
  const families = subject => Object.keys(BANK[subject]);
  const validFamily = (subject,family) => subjectOK(subject) && Object.hasOwn(BANK[subject],family);
  const origins = ["practice","rescue","hatch","upgrade"];
  function generate(descriptor) {
    const { subject, family, seed, level } = descriptor;
    if (!validFamily(subject,family)) throw new Error("Unknown signal family");
    const p = random(seed);
    const q = BANK[subject][family](bounded(level,1,6,2),p);
    const choices = shuffle([q.answer,...q.alternatives],p);
    return { title:q.title, prompt:q.prompt, choices, answerIndex:choices.indexOf(q.answer), explanation:q.explanation };
  }
  function senderView(pending) {
    if (!pending) return null;
    const {id,subject,level,family,origin} = pending;
    const {title,prompt,choices} = generate(pending);
    return { id,subject,level,family,origin,title,prompt,choices };
  }
  function newTrack() { return { attempted:0, correct:0, adjustment:0, streak:0, recent:[] }; }
  function create(now) {
    const seed = hash("orbit signals "+now);
    return { opened:now, sequence:0, seed, next:1+seed%2, lastSubject:null, pending:null,
      math:newTrack(), science:newTrack() };
  }
  function restore(raw,now) {
    const s = create(now);
    if (!raw || typeof raw !== "object") return s;
    s.opened = bounded(raw.opened,0,MAX_DATE,now);
    s.sequence = bounded(raw.sequence,0,LIMIT);
    s.seed = bounded(raw.seed,0,0xffffffff,s.seed);
    s.next = bounded(raw.next,1,5,s.next);
    s.lastSubject = subjectOK(raw.lastSubject) ? raw.lastSubject : null;
    for (const subject of SUBJECTS) {
      const old = raw[subject], track=s[subject];
      if (!old || typeof old !== "object") continue;
      track.attempted=bounded(old.attempted,0,LIMIT);
      track.correct=bounded(old.correct,0,track.attempted);
      track.streak=bounded(old.streak,-1,2,0);
      track.adjustment=bounded(old.adjustment,-5,4,0);
      if (Array.isArray(old.recent)) {
        track.recent=old.recent.slice(-16).filter(q=>q && validFamily(subject,q.family)
          && Number.isInteger(q.hash) && q.hash>=0 && q.hash<=0xffffffff).map(q=>({family:q.family,hash:q.hash}));
      }
    }
    const q=raw.pending;
    if (q && validFamily(q.subject,q.family) && Number.isInteger(q.seed) && q.seed>=0 && q.seed<=0xffffffff &&
        Number.isInteger(q.level) && q.level>=1 && q.level<=6 && origins.includes(q.origin) &&
        typeof q.id==="string" && q.id===signalId(s.sequence,q.seed)) {
      s.pending={id:q.id,subject:q.subject,family:q.family,seed:q.seed,level:q.level,origin:q.origin};
    }
    return s;
  }
  function anniversaries(s,now) {
    if (now<s.opened) return 0;
    const start=new Date(s.opened), current=new Date(now);
    const m=start.getUTCMonth(), y=current.getUTCFullYear();
    const leap=y%4===0 && (y%100!==0 || y%400===0);
    // A leap-day camp's anniversary falls on February 28 in ordinary years.
    const anniversaryDay=m===1 && !leap ? Math.min(28,start.getUTCDate()) : start.getUTCDate();
    const before=current.getUTCMonth()<m || (current.getUTCMonth()===m && current.getUTCDate()<anniversaryDay);
    return Math.max(0,y-start.getUTCFullYear()-Number(before));
  }
  function level(s,subject,now) {
    return bounded(2+Math.min(4,anniversaries(s,now))+s[subject].adjustment,1,6);
  }
  function profile(s,now) {
    const summary={years:anniversaries(s,now)};
    for(const subject of SUBJECTS) {
      const t=s[subject];
      summary[subject]={level:level(s,subject,now),attempted:t.attempted,correct:t.correct};
    }
    return summary;
  }
  function roll(s) {
    s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;
    return s.seed;
  }
  const signalId=(n,seed)=>"signal-"+n+"-"+seed.toString(36);
  function issue(s,subject,origin,now) {
    const track=s[subject], all=families(subject);
    const recentFamilies=track.recent.slice(-(all.length-1)).map(q=>q.family);
    const available=all.filter(f=>!recentFamilies.includes(f));
    const family=available[roll(s)%available.length];
    const difficulty=level(s,subject,now);
    let q, signature;
    for(let attempt=0;attempt<12;attempt++) {
      const seed=roll(s);
      q={id:signalId(s.sequence+1,seed),subject,family,level:difficulty,seed,origin};
      signature=hash(generate(q).prompt);
      if (!track.recent.some(entry=>entry.hash===signature)) break;
    }
    s.sequence = s.sequence===LIMIT ? 1 : s.sequence+1;
    q.id=signalId(s.sequence,q.seed);
    s.pending=q;
    track.recent.push({family,hash:signature});
    if(track.recent.length>16)track.recent.shift();
    s.lastSubject=subject;
    s.next=3+roll(s)%3;
    return senderView(q);
  }
  function practice(s,subject,now) {
    if (!subjectOK(subject)) return {ok:false,message:"Choose math or science."};
    const signal=s.pending?.subject===subject ? senderView(s.pending) : issue(s,subject,"practice",now);
    return {ok:true,signal,message:"Signal ready."};
  }
  function opportunity(s,origin,now) {
    if (s.pending || !["rescue","hatch","upgrade"].includes(origin)) return;
    if (--s.next>0) return;
    const subject=s.lastSubject==="math"?"science":s.lastSubject==="science"?"math":SUBJECTS[roll(s)%2];
    issue(s,subject,origin,now);
  }
  function skip(s,id) {
    if(!s.pending || s.pending.id!==id)return {ok:false,message:"This signal has closed."};
    s.pending=null;
    return {ok:true,message:"Signal skipped."};
  }
  function answer(s,id,index,now) {
    const q=s.pending;
    if(!q || q.id!==id)return {ok:false,message:"This signal has closed."};
    if(!Number.isInteger(index) || index<0 || index>3)return {ok:false,message:"Choose one response."};
    const key=generate(q), correct=index===key.answerIndex, track=s[q.subject];
    track.attempted=Math.min(LIMIT,track.attempted+1);
    if(correct)track.correct=Math.min(track.attempted,track.correct+1);
    track.streak=correct?Math.max(0,track.streak)+1:Math.min(0,track.streak)-1;
    if(track.streak>=3 || track.streak<=-2) {
      const current=level(s,q.subject,now);
      if (track.streak>=3 && current<6)track.adjustment++;
      if (track.streak<=-2 && current>1)track.adjustment--;
      track.streak=0;
    }
    s.pending=null;
    return {ok:true,correct,answer:key.choices[key.answerIndex],explanation:key.explanation,
      rewardText:"",message:correct?"Signal decoded.":"Signal analysis received."};
  }
  return Object.freeze({create,restore,generate,senderView,profile,practice,opportunity,answer,skip,
    families:subject=>subjectOK(subject)?families(subject):[]});
});
