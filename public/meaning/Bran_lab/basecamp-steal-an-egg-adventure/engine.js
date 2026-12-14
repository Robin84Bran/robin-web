/* Shared, offline camp rules. Time is milliseconds; movement is whole metres. */
(function (root, factory) {
  const commonJS = typeof module === "object" && module.exports;
  const engine = factory(commonJS ? require("./signals.js") : root.EggSignals);
  if (typeof module === "object" && module.exports) module.exports = engine;
  if (root) root.EggEngine = engine;
})(typeof window !== "undefined" ? window : null, function (Signals) {
  "use strict";

  const VERSION = 4;
  const BELT_VERSION = 3;
  const BIOMES = ["Vector Outpost", "Helios Forge", "Eventide Rift"];
  const CAMPAIGN = [
    { id: "bramblebun", name: "Bolt Raptor", description: "Twin copper vanes hum a moment before this fleet-footed scout leaps.", ratePerMinute: 6 },
    { id: "mosskip", name: "Vector Drake", description: "A cobalt survey drake that can follow a beacon through a field of static.", ratePerMinute: 8 },
    { id: "glimmermoth", name: "Arc Mantis", description: "A glass-winged ambush scout whose forelegs crackle with violet light.", ratePerMinute: 12 },
    { id: "cinderkit", name: "Cinder Hydra", description: "Its three ember-bright heads keep watch in shifts above the cooling vents.", ratePerMinute: 9 },
    { id: "kilnback", name: "Basalt Colossus", description: "A walking basalt ridge with a tiny blue light burning behind its visor.", ratePerMinute: 13 },
    { id: "sunspoke", name: "Vermilion Phoenix", description: "A crimson solar bird that folds into a spark and unfolds in a blaze of gold.", ratePerMinute: 18 },
    { id: "dewotter", name: "Rift Stalker", description: "A silent six-legged tracker whose markings change with the tide of the rift.", ratePerMinute: 14 },
    { id: "lunalotl", name: "Ion Leviathan", description: "A ribbon-finned giant that swims through charged clouds between the towers.", ratePerMinute: 20 },
    { id: "starwhisk", name: "Aegis Dragon", description: "Known as the Invincible, this armored dragon casts a shield bright enough to eclipse a moon.", ratePerMinute: 28 }
  ].map((pet, index) => Object.freeze({ ...pet, biome: Math.floor(index / 3), rarity: index % 3 }));
  const SPECIES = [...CAMPAIGN,
    Object.freeze({ id: "tempest-manticore", name: "Tempest Manticore", biome: 1, rarity: 3, ratePerMinute: 55,
      description: "Stormlight dances down its turbine mane. With one sweep of its tail, it can turn a headwind into a tailwind." }),
    Object.freeze({ id: "singularity-wyvern", name: "Singularity Wyvern", biome: 2, rarity: 4, ratePerMinute: 100,
      description: "This long-winged glider bends starlight around its dark core. Even its shadow leaves a silver trail." })
  ];
  const BY_ID = new Map(SPECIES.map(pet => [pet.id, pet]));
  const speciesForEgg = (biome, rarity) => SPECIES.find(pet => pet.biome === biome && pet.rarity === rarity);
  const RARITIES = Object.freeze(["Common", "Uncommon", "Rare", "Epic", "Legendary"]);
  const COURSES = Object.freeze([
    ["Launch Belt", 0, 0, 100], ["Ion Switchyard", 0, 1, 106], ["Helios Pursuit", 1, 2, 112],
    ["Tempest Foundry", 1, 3, 118], ["Singularity Drive", 2, 4, 130]
  ].map(([name, biome, rarity, minSpeed], id) => Object.freeze({
    id, name, biome, rarity, minSpeed, speciesId: speciesForEgg(biome, rarity).id
  })));
  const PRICES = Object.freeze({ habitat: [25, 65, 140], training: [80, 490, 1500], trail: [40, 110],
    treadmill: [32, 145, 440, 1050, 2400] });
  const SPEED_GAIN = Object.freeze({ training: 4, treadmill: 6 });
  const COURIER_EGG_SECONDS = [45, 75, 115, 165, 230];
  const MAX_SHELLS = 99999999;
  const MAX_FLOCK = 9999;
  const MAX_COUNTER = 999999999;
  const DAY_MS = 86400000;
  const DAILY_CAP = 800;
  const HISTORY_DAYS = 14;
  const OFFLINE_MS = 8 * 3600000;
  const LAST_MS = Date.UTC(9999, 11, 31, 23, 59, 59, 999);
  const validNumber = number => typeof number === "number" && Number.isFinite(number);
  const integer = (number, fallback, max) => validNumber(number)
    ? Math.min(max, Math.max(0, Math.floor(number))) : fallback;
  const instant = now => integer(now, Date.now(), LAST_MS);
  const validIndex = i => Number.isInteger(i) && i >= 0 && i < 3;
  const validCourse = id => Number.isInteger(id) && id >= 0 && id < COURSES.length;
  const validTime = ms => Number.isInteger(ms) && ms > 0 && ms <= DAY_MS;
  const validReceipt = receipt => receipt && validCourse(receipt.course) && typeof receipt.runId === "string" &&
    /^belt-[a-z0-9-]{12,64}$/.test(receipt.runId);
  const utcDay = now => Math.floor(now / DAY_MS);
  const dayKey = day => new Date(day * DAY_MS).toISOString().slice(0, 10);
  function parseDay(key) {
    if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
    const ms = Date.parse(key + "T00:00:00Z");
    return validNumber(ms) && ms >= 0 && dayKey(utcDay(ms)) === key ? utcDay(ms) : null;
  }
  const capacity = s => 2 + s.gear.habitat;
  const trainingRank = s => Math.min(10, Math.floor(Math.sqrt(s.walkMeters / 40)));
  const movementSpeed = s => 0.1 * (1 - Math.exp(-s.walkMeters / 350)) + 0.013 * trainingRank(s);
  const gearPoints = s => SPEED_GAIN.training * s.gear.training + SPEED_GAIN.treadmill * s.gear.treadmill;
  // Gear contributes whole points. Floor only the fractional movement term so
  // binary rounding can never put an earned equipment threshold one point short.
  const speedPoints = s => 100 + gearPoints(s) + Math.floor(100 * movementSpeed(s));
  const petCount = s => s.flocks.reduce((n, f) => n + f.count, 0);
  const campaignCount = s => s.flocks.filter(f => BY_ID.get(f.speciesId).rarity < 3).length;
  const circuitCrown = s => s.belt.records.every(r => r.clears > 0 && r.medal === 3);
  const hasPet = (s, id) => s.flocks.some(f => f.speciesId === id);
  const rate = s => s.flocks.reduce((n, f) => n + BY_ID.get(f.speciesId).ratePerMinute * f.count, 0);
  const warmthPerMeter = s => 2000 + 140 * s.gear.training + 55 * trainingRank(s);
  const RESCUE_WARMTH_MS = 35000;
  const fail = message => ({ ok: false, message });

  function create(now = Date.now()) {
    return {
      version: VERSION, clock: instant(now), shells: 12, shellRemainder: 0,
      gear: { habitat: 0, training: 0, trail: 0, treadmill: 0 },
      belt: { records: COURSES.map(() => ({ bestMs: null, medal: 0, clears: 0 })), active: null, delivery: null },
      flocks: [{ speciesId: "mosskip", count: 1 }], eggs: [], nextEggId: 1,
      hunts: 0, hatches: 0, walkMeters: 0, walkDays: {}, walkOffsets: {},
      retiredWalkDay: -1, retiredWalkPeak: 0, legacyWalkCutoff: -1,
      signals: Signals.create(instant(now)), trialWon: false
    };
  }

  function tick(s, now = Date.now()) {
    const time = instant(now);
    // Small clock rollbacks hold the high-water mark, including after reopening.
    // A gross clock correction rebases the clock with no immediate reward.
    if (s.clock - time > 2 * DAY_MS) s.clock = time;
    const elapsed = Math.min(OFFLINE_MS, Math.max(0, time - s.clock));
    if (elapsed === 0) return { earned: 0, elapsed: 0 };
    s.clock = time;
    const numerator = s.shellRemainder + elapsed * rate(s);
    s.shellRemainder = numerator % 60000;
    const earned = Math.min(MAX_SHELLS - s.shells, Math.floor(numerator / 60000));
    s.shells += earned;
    for (const egg of s.eggs) egg.warmMs = Math.min(egg.needMs, egg.warmMs + elapsed);
    return { earned, elapsed };
  }

  function restore(raw, now = Date.now()) {
    const s = create(now);
    if (typeof raw === "string") {
      if (raw.length > 100000) return s;
      try { raw = JSON.parse(raw); } catch { return s; }
    }
    if (!raw || typeof raw !== "object" || !Number.isInteger(raw.version) || raw.version < 1 || raw.version > VERSION) return s;
    s.clock = integer(raw.clock, s.clock, LAST_MS);
    s.shells = integer(raw.shells, s.shells, MAX_SHELLS);
    s.shellRemainder = integer(raw.shellRemainder, 0, 59999);
    for (const key of Object.keys(PRICES)) {
      if (key !== "treadmill" || raw.version >= BELT_VERSION) s.gear[key] = integer(raw.gear?.[key], 0, PRICES[key].length);
    }
    if (Array.isArray(raw.flocks)) {
      const seen = new Set();
      const flocks = [];
      for (const flock of raw.flocks.slice(0, SPECIES.length)) {
        if (!flock || !BY_ID.has(flock.speciesId) || seen.has(flock.speciesId)) continue;
        if (raw.version < BELT_VERSION && BY_ID.get(flock.speciesId).rarity > 2) continue;
        const count = integer(flock.count, 0, MAX_FLOCK);
        if (count < 1) continue;
        seen.add(flock.speciesId);
        flocks.push({ speciesId: flock.speciesId, count });
      }
      if (!seen.has("mosskip")) flocks.unshift({ speciesId: "mosskip", count: 1 });
      s.flocks = flocks;
    }
    const seenEggIds = new Set();
    if (Array.isArray(raw.eggs)) {
      for (const egg of raw.eggs.slice(0, capacity(s))) {
        if (!egg || !speciesForEgg(egg.biome, egg.rarity) || (raw.version < BELT_VERSION && egg.rarity > 2)) continue;
        if (typeof egg.id !== "string" || !/^egg-[1-9]\d{0,8}$/.test(egg.id) || seenEggIds.has(egg.id)) continue;
        seenEggIds.add(egg.id);
        const needMs = Math.max(1000, integer(egg.needMs, 16000, 900000));
        s.eggs.push({ id: egg.id, biome: egg.biome, rarity: egg.rarity,
          needMs, warmMs: integer(egg.warmMs, 0, needMs),
          laidDay: integer(egg.laidDay, utcDay(instant(now)), utcDay(LAST_MS)) });
      }
    }
    s.nextEggId = Math.max(1, integer(raw.nextEggId, 1, MAX_COUNTER));
    s.hunts = integer(raw.hunts, 0, MAX_COUNTER);
    s.hatches = integer(raw.hatches, 0, MAX_COUNTER);
    s.walkMeters = integer(raw.walkMeters, 0, MAX_COUNTER);
    const savedDay = value => Number.isInteger(value) && value >= 0 && value <= utcDay(LAST_MS) ? value : -1;
    s.retiredWalkDay = savedDay(raw.retiredWalkDay);
    s.retiredWalkPeak = integer(raw.retiredWalkPeak, 0, DAILY_CAP);
    s.legacyWalkCutoff = savedDay(raw.legacyWalkCutoff);
    let recordedCredit = 0;
    for (const [key, value] of Object.entries(raw.walkDays || {})) {
      const meters = integer(value, 0, DAILY_CAP);
      if (parseDay(key) === null || !meters) continue;
      s.walkDays[key] = meters;
      const offset = integer(raw.walkOffsets?.[key], 0, meters);
      if (offset) s.walkOffsets[key] = offset;
      recordedCredit += meters - offset;
    }
    // Older v1 saves pruned receipts against the phone's clock, even on empty
    // syncs. Defer recovery until a valid sample establishes the actual window.
    if (raw.retiredWalkDay === undefined && s.walkMeters > recordedCredit) {
      s.legacyWalkCutoff = Math.max(-1, savedDay(raw.latestWalkDay) - HISTORY_DAYS);
    }
    s.walkMeters = Math.max(s.walkMeters, recordedCredit);
    trimWalkReceipts(s);
    s.signals = Signals.restore(raw.signals, instant(now));
    s.trialWon = raw.trialWon === true && trialUnlocked(s);
    if (raw.version >= BELT_VERSION) {
      for (const course of COURSES) {
        const rec = raw.belt?.records?.[course.id];
        if (!rec || !validTime(rec.bestMs) || !Number.isInteger(rec.clears) || rec.clears < 1 || courseLock(s, course)) continue;
        s.belt.records[course.id] = { bestMs: rec.bestMs, medal: integer(rec.medal, 0, 3),
          clears: integer(rec.clears, 0, MAX_COUNTER) };
      }
      const active = raw.belt?.active, delivery = raw.belt?.delivery;
      if (validReceipt(delivery) && s.belt.records[delivery.course].clears > 0) {
        s.belt.delivery = { course: delivery.course, runId: delivery.runId };
      } else if (validReceipt(active) && !courseLock(s, COURSES[active.course])) {
        s.belt.active = { course: active.course, runId: active.runId };
      }
    }
    tick(s, now);
    return s;
  }

  function rescue(s, biome, rarity, now = Date.now()) {
    tick(s, now);
    if (!validIndex(biome) || !validIndex(rarity)) return fail("That egg slipped out of view.");
    if (biome > s.gear.trail) return fail("Buy this sector’s permit in the Hangar first.");
    const seconds = s.hunts === 0 ? 16 + 4 * rarity : 150 + 120 * rarity + 75 * biome;
    return awardEgg(s, biome, rarity, seconds, now);
  }

  const fullBay = () => fail("All incubator bays are occupied. Hatch an egg or add a bay in the Hangar.");
  function awardCourierEgg(s, course, now) {
    const seconds = s.hunts === 0 ? 16 : COURIER_EGG_SECONDS[course.rarity];
    return awardEgg(s, course.biome, course.rarity, seconds, now);
  }

  function awardEgg(s, biome, rarity, seconds, now) {
    if (s.eggs.length >= capacity(s)) return fullBay();
    let id;
    do {
      id = "egg-" + s.nextEggId;
      s.nextEggId = s.nextEggId === MAX_COUNTER ? 1 : s.nextEggId + 1;
    } while (s.eggs.some(e => e.id === id));
    const needMs = Math.round(seconds * 1000 / (1 + 0.12 * s.gear.training));
    const warming = s.eggs.filter(egg => egg.warmMs < egg.needMs);
    for (const egg of warming) egg.warmMs = Math.min(egg.needMs, egg.warmMs + RESCUE_WARMTH_MS);
    s.eggs.push({ id, biome, rarity, needMs, warmMs: 0, laidDay: utcDay(instant(now)) });
    s.hunts = Math.min(MAX_COUNTER, s.hunts + 1);
    const reward = Math.min(MAX_SHELLS - s.shells, 9 + 3 * rarity + 3 * biome);
    s.shells += reward;
    Signals.opportunity(s.signals, "rescue", instant(now));
    return { ok: true, message: "Egg secured in the incubator!", eggId: id, reward, warmedNests: warming.length, warmthSeconds: RESCUE_WARMTH_MS / 1000 };
  }

  function hatch(s, id, now = Date.now()) {
    tick(s, now);
    const index = s.eggs.findIndex(egg => egg.id === id);
    if (index < 0) return fail("That incubator bay is empty.");
    const egg = s.eggs[index];
    if (egg.warmMs < egg.needMs) return fail("This egg is still warming in its bay.");
    const species = speciesForEgg(egg.biome, egg.rarity);
    const flock = s.flocks.find(f => f.speciesId === species.id);
    const isNew = !flock;
    const incomeGain = flock?.count === MAX_FLOCK ? 0 : species.ratePerMinute;
    if (isNew) s.flocks.push({ speciesId: species.id, count: 1 });
    else flock.count = Math.min(MAX_FLOCK, flock.count + 1);
    s.eggs.splice(index, 1);
    s.hatches = Math.min(MAX_COUNTER, s.hatches + 1);
    const wonNow = isNew && species.rarity < 3 && campaignCount(s) === CAMPAIGN.length;
    const fleetWonNow = isNew && s.flocks.length === SPECIES.length;
    const reward = Math.min(MAX_SHELLS - s.shells, (isNew ? 8 : 3) + (wonNow ? 100 : 0) + (fleetWonNow ? 500 : 0));
    s.shells = Math.min(MAX_SHELLS, s.shells + reward);
    Signals.opportunity(s.signals, "hatch", instant(now));
    return { ok: true, message: (isNew ? "Discovered " : "Hatched ") + species.name + "!",
      species, speciesId: species.id, isNew, wonNow, fleetWonNow, reward, incomeGain };
  }

  function upgradeDescription(key, level) {
    if (key === "habitat") return level < 3 ? "Expand the incubator to hold " + (3 + level) + " eggs at once." : "All five incubator bays are online.";
    if (key === "training") return level < 3 ? "Running shoes add 4 Speed, shorten new egg timers and give more heat per metre walked." : "Your running shoes are fully upgraded.";
    if (key === "treadmill") return level < 5 ? "Fit motor Mk " + (level + 1) + " for 6 more Speed on hunts and the treadmill." : "Mk 5 fitted. Your motor is at full power.";
    return level < 2 ? "Open " + BIOMES[level + 1] + " to discover three more species." : "All three sectors are open.";
  }

  function buy(s, key, now = Date.now()) {
    tick(s, now);
    if (typeof key !== "string" || !Object.prototype.hasOwnProperty.call(PRICES, key)) return fail("That upgrade is unavailable.");
    const level = s.gear[key];
    const cost = PRICES[key][level];
    if (cost === undefined) return fail("This upgrade is complete.");
    if (s.shells < cost) return fail("Save " + (cost - s.shells) + " more Shells.");
    s.shells -= cost;
    s.gear[key]++;
    const message = key === "trail" ? BIOMES[s.gear.trail] + " is open!" :
      key === "habitat" ? "Your new incubator bay is online!" :
      key === "treadmill" ? "Motor Mk " + s.gear.treadmill + " fitted!" : "Running shoes upgraded!";
    Signals.opportunity(s.signals, "upgrade", instant(now));
    return { ok: true, message, level: s.gear[key], cost };
  }

  function trimWalkReceipts(s) {
    // Keep the last fourteen observed sample dates across clock changes and
    // long absences. A reload or an empty import never evicts paid evidence.
    const keys = Object.keys(s.walkDays);
    for (const key of keys.slice(0, Math.max(0, keys.length - HISTORY_DAYS))) {
      s.retiredWalkDay = Math.max(s.retiredWalkDay, parseDay(key));
      s.retiredWalkPeak = Math.max(s.retiredWalkPeak, s.walkDays[key]);
      delete s.walkDays[key];
      delete s.walkOffsets[key];
    }
  }

  function movement(s, days, now = Date.now()) {
    tick(s, now);
    if (!Array.isArray(days) || days.length > 64) return fail("Walk data could not be read.");
    const today = utcDay(instant(now));
    const totals = new Map();
    for (const record of days) {
      if (!record || !validNumber(record.meters) || record.meters < 1) continue;
      const day = parseDay(record.date);
      if (day === null || day > today || today - day >= HISTORY_DAYS) continue;
      totals.set(day, Math.max(totals.get(day) || 0, integer(record.meters, 0, DAILY_CAP)));
    }
    if (totals.size && s.legacyWalkCutoff >= 0) {
      s.retiredWalkDay = Math.max(s.retiredWalkDay, Math.min(today, s.legacyWalkCutoff));
      s.legacyWalkCutoff = -1;
    }
    let added = 0;
    const increases = new Map();
    for (const [day, total] of totals) {
      const key = dayKey(day);
      let previous = s.walkDays[key];
      if (previous === undefined && day <= s.retiredWalkDay) {
        // The precise old receipt is gone. Establish a baseline without paying
        // again. Known evicted maxima also protect against downward corrections.
        previous = Math.max(total, s.retiredWalkPeak);
        s.walkOffsets[key] = previous;
      }
      previous = previous || 0;
      const delta = Math.max(0, total - previous);
      added += delta;
      increases.set(day, delta);
      delete s.walkDays[key];
      s.walkDays[key] = Math.max(previous, total);
    }
    trimWalkReceipts(s);
    const oldRank = trainingRank(s);
    s.walkMeters = Math.min(MAX_COUNTER, s.walkMeters + added);
    if (added) {
      const heat = warmthPerMeter(s);
      for (const egg of s.eggs) {
        let eligibleMeters = 0;
        for (const [day, meters] of increases) if (day >= egg.laidDay) eligibleMeters += meters;
        egg.warmMs = Math.min(egg.needMs, egg.warmMs + eligibleMeters * heat);
      }
    }
    return { ok: true, meters: added, rankUp: trainingRank(s) > oldRank,
      message: added ? "Distance added to rover training." : "Rover training is up to date." };
  }

  function requestSignal(s, subject, now = Date.now()) {
    tick(s, now);
    return Signals.practice(s.signals, subject, instant(now));
  }
  function skipSignal(s, id, now = Date.now()) {
    tick(s, now);
    return Signals.skip(s.signals, id);
  }
  function answerSignal(s, id, choice, now = Date.now()) {
    tick(s, now);
    const result = Signals.answer(s.signals, id, choice, instant(now));
    if (!result.ok || !result.correct) return result;
    const warming = s.eggs.filter(egg => egg.warmMs < egg.needMs);
    if (warming.length) {
      for (const egg of warming) egg.warmMs = Math.min(egg.needMs, egg.warmMs + 60000);
      result.rewardText = "Reactor boost added up to 60 seconds of heat to each warming egg.";
    } else {
      const grant = Math.min(10, MAX_SHELLS - s.shells);
      s.shells += grant;
      result.rewardText = grant ? "+" + grant + " Shells" : "Shell vault full";
    }
    return result;
  }
  function trialUnlocked(s) {
    return ["sunspoke", "starwhisk"].every(id => s.flocks.some(f => f.speciesId === id));
  }
  function completeTrial(s, now = Date.now()) {
    tick(s, now);
    if (!trialUnlocked(s)) return fail("Hatch the Vermilion Phoenix and Aegis Dragon to unlock the Godspeed Trial.");
    if (s.trialWon) return fail("Godspeed Trial bounty already claimed.");
    s.trialWon = true;
    const reward = Math.min(150, MAX_SHELLS - s.shells);
    s.shells += reward;
    return { ok: true, reward, message: "Godspeed Trial cleared!" };
  }

  function courseLock(s, course, points = speedPoints(s)) {
    const missing = [];
    if (points < course.minSpeed) missing.push("Reach " + course.minSpeed + " Speed (" + (course.minSpeed - points) + " more).");
    const previous = COURSES[course.id - 1];
    if (previous && !s.belt.records[previous.id].clears) {
      missing.push("Clear " + previous.name + " (" + RARITIES[previous.rarity] + ").");
    }
    if (course.rarity === 4 && !hasPet(s, "tempest-manticore")) missing.push("Hatch the Tempest Manticore.");
    return missing.join(" ");
  }

  function speedPlan(s, points, target) {
    if (points >= target) return [];
    const remaining = key => PRICES[key].slice(s.gear[key]).map((cost, index) => ({ key, level: s.gear[key] + index + 1, cost }));
    const shoes = remaining("training"), motors = remaining("treadmill");
    let best = [], bestCost = Infinity;
    // For each possible shoe level only the minimum number of motor upgrades
    // can be cheapest. Purchases within either track must be made in order.
    for (let n = 0; n <= shoes.length; n++) {
      const m = Math.max(0, Math.ceil((target - points - n * SPEED_GAIN.training) / SPEED_GAIN.treadmill));
      if (m > motors.length) continue;
      const steps = shoes.slice(0, n).concat(motors.slice(0, m));
      const cost = steps.reduce((sum, step) => sum + step.cost, 0);
      if (cost < bestCost || (cost === bestCost && steps.length < best.length)) {
        best = steps;
        bestCost = cost;
      }
    }
    let projected = points;
    return best.sort((a, b) => a.cost - b.cost).map(step => {
      projected += SPEED_GAIN[step.key];
      return { ...step, speed: projected };
    });
  }

  function startBelt(s, courseId, now = Date.now()) {
    tick(s, now);
    if (!validCourse(courseId)) return fail("That treadmill course is unavailable.");
    const reason = courseLock(s, COURSES[courseId]);
    if (reason) return fail(reason);
    if (s.belt.delivery) return fail("Claim your waiting treadmill egg before starting another run.");
    if (s.eggs.length >= capacity(s)) return fullBay();
    const nonce = globalThis.crypto?.randomUUID?.() ||
      Array.from({ length: 4 }, () => Math.floor(Math.random() * 4294967296).toString(16).padStart(8, "0")).join("");
    const runId = "belt-" + nonce;
    s.belt.active = { course: courseId, runId };
    return { ok: true, course: courseId, runId };
  }

  function cancelBelt(s, runId, now = Date.now()) {
    tick(s, now);
    if (!s.belt.active || runId !== s.belt.active.runId) return fail("This run is already closed.");
    s.belt.active = null;
    return { ok: true };
  }

  function finishBelt(s, courseId, runId, result, now = Date.now()) {
    tick(s, now);
    const active = s.belt.active;
    if (!active || active.course !== courseId || active.runId !== runId) return fail("This run is already closed.");
    if (!result || !validTime(result.timeMs) || !Number.isInteger(result.medal) || result.medal < 0 || result.medal > 3) {
      return fail("The finish scanner could not read this result.");
    }
    const course = COURSES[courseId];
    const rec = s.belt.records[courseId];
    const firstClear = rec.clears === 0;
    const newBest = firstClear || result.timeMs < rec.bestMs;
    const newGold = rec.medal < 3 && result.medal === 3;
    if (newBest) rec.bestMs = result.timeMs;
    rec.medal = Math.max(rec.medal, result.medal);
    rec.clears = Math.min(MAX_COUNTER, rec.clears + 1);
    s.belt.active = null;
    const crownNow = newGold && circuitCrown(s);
    const crownReward = crownNow ? Math.min(750, MAX_SHELLS - s.shells) : 0;
    s.shells += crownReward;
    const receipt = { course: courseId, runId, ...rec, firstClear, newBest, crownNow, crownReward,
      timeMs: result.timeMs, runMedal: result.medal };
    // Another window can fill the last bay while a course is running. Store the
    // won prize with the record; collecting later consumes it in one transaction.
    if (s.eggs.length >= capacity(s)) {
      s.belt.delivery = { course: courseId, runId };
      return { ...receipt, ok: true, pending: true, eggId: null, reward: 0, message: "Course cleared! Your egg is waiting for an open bay." };
    }
    return { ...receipt, ...awardCourierEgg(s, course, now), pending: false };
  }

  function claimBelt(s, now = Date.now()) {
    tick(s, now);
    if (!s.belt.delivery) return fail("Your treadmill cargo hold is empty.");
    const course = COURSES[s.belt.delivery.course];
    const result = awardCourierEgg(s, course, now);
    if (result.ok) s.belt.delivery = null;
    return result;
  }

  function view(s, now = Date.now()) {
    tick(s, now);
    const pets = s.flocks.map(flock => {
      const species = BY_ID.get(flock.speciesId);
      return { ...species, speciesId: species.id, speciesName: species.name,
        name: species.id === "mosskip" ? "Vector" : species.name, count: flock.count,
        totalRatePerMinute: species.ratePerMinute * flock.count };
    });
    const eggs = s.eggs.map(egg => ({
      id: egg.id, biome: egg.biome, rarity: egg.rarity, speciesId: speciesForEgg(egg.biome, egg.rarity).id, progress: egg.warmMs / egg.needMs,
      ready: egg.warmMs >= egg.needMs, secondsLeft: Math.ceil((egg.needMs - egg.warmMs) / 1000)
    }));
    const upgrades = {};
    const points = speedPoints(s);
    for (const key of Object.keys(PRICES)) {
      const level = s.gear[key];
      const cost = PRICES[key][level] ?? null;
      upgrades[key] = { level, max: PRICES[key].length, cost,
        canBuy: cost !== null && s.shells >= cost, description: upgradeDescription(key, level) };
      if (SPEED_GAIN[key]) {
        upgrades[key].speedGain = cost === null ? 0 : SPEED_GAIN[key];
        upgrades[key].nextSpeed = cost === null ? null : points + SPEED_GAIN[key];
      }
    }
    const rank = trainingRank(s);
    const movementSpeedBonus = movementSpeed(s);
    const gearBonus = SPEED_GAIN.treadmill * s.gear.treadmill / 100;
    const speedBonus = movementSpeedBonus + gearPoints(s) / 100;
    const courses = COURSES.map(course => {
      const reason = courseLock(s, course, points);
      return { ...course, ...s.belt.records[course.id], unlocked: !reason, reason,
        plan: speedPlan(s, points, course.minSpeed) };
    });
    const cargo = s.belt.delivery;
    const delivery = cargo ? { ...COURSES[cargo.course], ...cargo } : null;
    const originals = campaignCount(s);
    const today = dayKey(utcDay(instant(now)));
    return {
      shells: s.shells, ratePerMinute: rate(s), pets, eggs, capacity: capacity(s),
      biomeCount: 1 + s.gear.trail, trainingLevel: s.gear.training, trainingRank: rank,
      nextRankMeters: rank < 10 ? 40 * (rank + 1) ** 2 : null,
      speedBonus, movementSpeedBonus, belt: { level: s.gear.treadmill, speed: 1 + speedBonus, speedPoints: points, gearBonus, courses, delivery, crownWon: circuitCrown(s) },
      warmthPerMeterMs: warmthPerMeter(s), walkMeters: s.walkMeters,
      todayMeters: (s.walkDays[today] || 0) - (s.walkOffsets[today] || 0), dailyCap: DAILY_CAP,
      collectionCount: pets.length, petCount: petCount(s), campaignCount: originals,
      won: originals === CAMPAIGN.length, fleetWon: pets.length === SPECIES.length,
      hunts: s.hunts, hatches: s.hatches, upgrades,
      signal: Signals.senderView(s.signals.pending), learning: Signals.profile(s.signals, instant(now)),
      trialUnlocked: trialUnlocked(s), trialWon: s.trialWon
    };
  }
  return Object.freeze({ VERSION, COURSES, RARITIES, BIOMES: Object.freeze(BIOMES), SPECIES: Object.freeze(SPECIES),
    create, restore, tick, rescue, hatch, buy, movement, view, requestSignal, skipSignal, answerSignal, completeTrial,
    startBelt, finishBelt, cancelBelt, claimBelt });
});
