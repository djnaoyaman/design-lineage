/* Only the two interactive reading aids on the Nakajima page.
   The works, links, and explanations are in the HTML without JavaScript. */
(() => {
  'use strict';
  const book = document.querySelector('[data-book]');
  const next = book.querySelector('button');
  const step = book.querySelector('[role="status"]');
  const steps = [
    ['ページを切り抜く', '1 / 4　『アイデア』320号に小冊子のページが印刷されています。'],
    ['切り抜いた束を綴じる', '2 / 4　雑誌から切り離したページを重ねます。'],
    ['表紙にはめる', '3 / 4　綴じると、小さな作品集『CLEAR in the FOG 2』になります。'],
    ['最初に戻す', '4 / 4　別々の出版社から出た二冊が、ここで一つに収まります。']
  ];
  let position = 0;
  function showStep() {
    book.dataset.book = String(position);
    next.textContent = steps[position][0];
    step.textContent = steps[position][1];
  }
  next.addEventListener('click', () => {
    position = (position + 1) % steps.length;
    showStep();
  });
  showStep();
  next.hidden = false;

  const dialog = document.getElementById('hn-compare');
  if (typeof dialog.showModal !== 'function') return;
  const plates = new Map(Array.from(document.querySelectorAll('[data-plate]'), p => [p.dataset.plate, p]));
  const selects = Array.from(dialog.querySelectorAll('select'));
  const outputs = Array.from(dialog.querySelectorAll('[data-output]'));
  const modes = Array.from(dialog.querySelectorAll('[data-mode]'));
  const description = dialog.querySelector('[role="status"]');
  const title = (p) => p.querySelector('.hn-name').textContent;
  let opener;
  let mode = 'both';
  function render() {
    const pair = selects.map(s => plates.get(s.value));
    outputs.forEach((slot, i) => {
      const plate = pair[i];
      const key = selects[i].value;
      if (slot.dataset.output !== key) {
        const original = plate.querySelector('img');
        const copy = original.cloneNode(false);
        copy.loading = 'eager';
        copy.removeAttribute('fetchpriority');
        copy.removeAttribute('hidden');
        const link = plate.querySelector('.hn-origin').cloneNode(true);
        link.textContent = title(plate) + ' ↗';
        copy.addEventListener('error', () => { copy.hidden = true; });
        slot.replaceChildren(copy, link);
        slot.dataset.output = key;
      }
      slot.hidden = mode !== 'both' && mode !== String(i);
    });
    modes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    const active = mode === 'both' ? pair : [pair[Number(mode)]];
    description.textContent = active.map(p => title(p) + '　' + p.querySelector('.hn-observe').textContent).join('　／　');
  }
  selects.forEach((s, i) => {
    for (const [key, p] of plates) s.add(new Option(title(p), key));
    s.addEventListener('change', () => {
      const other = selects[1 - i];
      if (other.value === s.value) other.value = outputs[i].dataset.output;
      if (mode !== 'both') mode = String(i);
      render();
    });
  });
  modes.forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; render(); }));
  for (const b of document.querySelectorAll('[data-pair]')) {
    b.hidden = false;
    b.addEventListener('click', () => {
      opener = b;
      b.dataset.pair.split(',').forEach((key, i) => { selects[i].value = key; });
      mode = 'both';
      render();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
})();
