// A one-way local copy. No user data in URLs, network calls, or writes to
// browser storage. Read only the keys owned by these specific games.
(() => {
  'use strict';
  const slots = [
    ['Egg Empire 2D', 'egg-empire-irl.v1', 'egg-empire-irl.v1.backup', 'egg-empire-irl.v1.before-v4', 'bran-mini-BasecampEggAdventure-complete'],
    ['Tycoon Titans', 'bran-tycoon-titans-v1', 'bran-mini-TycoonTitans-complete'],
    ['Starbound Math', 'bran-starbound-v1', 'bran-starbound-badges-v1', 'bran-starbound-settings-v1', 'bran-mini-StarboundMath-complete'],
    ['Block Lab', 'bran-mini-BlockLab-complete', 'bran-blocklab-calm'],
    ['Wonder Trail', 'bran-mini-WonderTrail-complete', 'wonderTrailCalm'],
    ['Kart Lab', 'bran-kartlab-best', 'bran-mini-KartLab-complete', 'bran-kartlab-calm'],
    ['Cloud Munch', 'bran-mini-CloudMunch-complete', 'bran-cloudmunch-calm'],
    ['Bounce Trials', 'bran-mini-BounceTrials-complete', 'bounceTrialsCalm'],
    ['SuperRun', 'super-run-rescue-save', 'bran-mini-SuperRun-complete'],
    ['GeoDash', 'bran-blaster-academy-save', 'bran-mini-GeoDash-complete'],
    ['Maze Explorers', 'branlab-learning-pacman', 'bran-mini-PacMan-complete'],
    ['Arcade settings', 'bran-mode', 'bran-color', 'bran-motion'],
  ];
  const by = id => document.getElementById(id);
  const choices = [];
  function load() {
    by('games').replaceChildren();
    by('pack').hidden = true;
    choices.length = 0;
    try {
      for (const [label, ...keys] of slots) {
        if (!keys.some(key => localStorage.getItem(key) !== null)) continue;
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = true;
        const row = document.createElement('label');
        row.append(box, document.createTextNode(label));
        by('games').append(row);
        choices.push({box, keys});
        box.addEventListener('change', () => {
          by('pack').disabled = !choices.some(c => c.box.checked);
        });
      }
      by('intro').textContent = choices.length
        ? 'Choose the saves and settings to copy.'
        : 'No saves found here. Try the original device and browser. If you played from a Home Screen icon, check that copy too.';
      by('pack').hidden = !choices.length;
      by('pack').disabled = false;
    } catch {
      by('intro').textContent = 'This browser has blocked storage. Reopen this page in the browser where your game is saved.';
    }
  }
  by('pack').addEventListener('click', () => {
    try {
      const values = {};
      for (const {box, keys} of choices) {
        if (!box.checked) continue;
        for (const key of keys) {
          const raw = localStorage.getItem(key);
          if (raw !== null) values[key] = raw;
        }
      }
      if (!Object.keys(values).length) {
        by('hint').textContent = 'Choose at least one save to pack.';
        return;
      }
      const data = JSON.stringify({format:'branlab-backpack', version:1, values});
      const url = URL.createObjectURL(new Blob([data], {type:'application/json'}));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'BRAN-LAB-backpack.json';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      by('hint').textContent = 'Look for BRAN-LAB-backpack.json in Downloads. On iPad, use Save to Files if the file opens.';
    } catch {
      by('hint').textContent = 'The browser could not make a copy. Your saves are unchanged.';
    }
  });
  load();
  window.addEventListener('pageshow', event => { if (event.persisted) load(); });
})();
