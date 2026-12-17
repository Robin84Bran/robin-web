const url = 'https://iamrobin.ai/intelligence/council/four-empty-chairs/';

export function prepareReply(answers, question, roles = []) {
  const lines = ['Four Empty Chairs · Open Council', url];
  if (roles.length) lines.push('', 'Colleagues I would lend: ' + roles.join(', '));
  for (const { number, title, choice } of answers) {
    if (choice) lines.push('', number + '. ' + title, choice);
  }
  if (question.trim()) lines.push('', 'My question or motion: ' + question.trim());
  return lines.join('\n');
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('four-chairs');
  if (root) {
    const chairs = [...root.querySelectorAll('input[name="chair"]')];
    const motions = [...root.querySelectorAll('[data-motion]')];
    const question = root.querySelector('#council-question');
    const reply = root.querySelector('#council-reply');
    const status = root.querySelector('#council-status');
    const tally = root.querySelector('#chair-count');
    const chosen = () => chairs.filter(c => c.checked);
    const clearDraft = () => {
      if (reply.value) {
        reply.value = '';
        status.textContent = 'Your choices changed. Prepare a fresh reply when ready.';
      }
    };
    function updateChairs() {
      const count = chosen().length;
      for (const c of chairs) c.disabled = count >= 4 && !c.checked;
      tally.textContent = count + ' of 4 selected' + (count === 4 ? ' · Clear a choice to make a swap.' : '');
    }
    function reset() {
      for (const c of root.querySelectorAll('input')) c.checked = false;
      question.value = '';
      reply.value = '';
      updateChairs();
      status.textContent = 'Your reply stays in this tab.';
    }
    root.addEventListener('change', () => { clearDraft(); updateChairs(); });
    question.addEventListener('input', clearDraft);
    root.querySelector('#reset-chairs').addEventListener('click', () => {
      for (const c of chairs) c.checked = false;
      clearDraft();
      updateChairs();
    });
    root.querySelector('#reset-council').addEventListener('click', reset);
    root.querySelector('#prepare-council').addEventListener('click', () => {
      const answers = motions.map((group,i) => ({
        number: i + 1,
        title: group.querySelector('[data-question]').textContent.trim(),
        choice: group.querySelector('input:checked')?.value,
      }));
      const roles = chosen().map(c => c.value);
      if (!roles.length && !question.value.trim() && !answers.some(a => a.choice)) {
        reply.value = '';
        status.textContent = 'Choose a chair, answer a question or add a motion first.';
        return;
      }
      reply.value = prepareReply(answers, question.value, roles);
      reply.focus();
      reply.select();
      status.textContent = 'Ready to copy. Only you can share this reply.';
    });
    reset();
    window.addEventListener('pageshow', event => { if (event.persisted) reset(); });
    root.querySelectorAll('[data-enhancement]').forEach(el => { el.hidden = false; });
  }
}
