import test from 'node:test';import assert from 'node:assert/strict';import{DEFAULTS,POLICY_IDS,makeQueue,simulateWorld}from'./model.mjs';
test('same seed reproduces the same hidden queue',()=>assert.deepEqual(makeQueue(DEFAULTS,17),makeQueue(DEFAULTS,17)));
test('a different seed changes the hidden queue',()=>assert.notDeepEqual(makeQueue(DEFAULTS,17),makeQueue(DEFAULTS,18)));
test('all policies receive one matched world and the same budget',()=>{const w=simulateWorld(DEFAULTS,9);assert.equal(w.queue.length,DEFAULTS.items);for(const id of POLICY_IDS){assert.equal(w.policies[id].inspected.length,DEFAULTS.budget);assert.equal(w.policies[id].totalLoss,w.policies.risk.totalLoss);assert.equal(w.policies[id].caughtLoss+w.policies[id].escapedLoss,w.policies[id].totalLoss);}});
test('no policy inspects duplicate or out-of-range items',()=>{for(let seed=1;seed<=64;seed++){const w=simulateWorld({items:23,budget:7},seed);for(const id of POLICY_IDS){const picks=w.policies[id].inspected;assert.equal(new Set(picks).size,7);assert.ok(picks.every(x=>x>=0&&x<23));}}});
test('one surprise slot keeps all but one risk-list inspection',()=>{const w=simulateWorld(DEFAULTS,31),risk=new Set(w.policies.risk.inspected),mixed=w.policies.mixed.inspected;assert.equal(mixed.filter(x=>risk.has(x)).length,DEFAULTS.budget-1);});
test('input bounds reject impossible worlds',()=>{assert.throws(()=>simulateWorld({items:3},1),RangeError);assert.throws(()=>simulateWorld({items:4,budget:5},1),RangeError);assert.throws(()=>simulateWorld(DEFAULTS,-1),RangeError);});

