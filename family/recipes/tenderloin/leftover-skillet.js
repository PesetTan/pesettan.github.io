// Keep this breakfast's progress separate from the roast.
(() => {
  const section = document.getElementById('leftover-skillet');
  const get = selector => section.querySelector(selector);
  const list = [...section.querySelectorAll('.hash-list input')];
  const steps = [...section.querySelectorAll('.hash-method > li')];
  const dialog = get('dialog');
  const button = get('.hash-start');
  const next = get('.hash-next');
  const back = get('.hash-back');
  const key = 'sunday-leftover-skillet-v1';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  let metric = saved?.metric === true;
  let step = Number.isInteger(saved?.step) && steps[saved.step] ? saved.step : 0;
  list.forEach(box => { box.checked = Array.isArray(saved?.checked) && saved.checked.includes(box.value); });

  function save() {
    const checked = list.filter(box => box.checked).map(box => box.value);
    get('.hash-count').textContent = checked.length + ' of ' + list.length + ' checked';
    get('.hash-reset').disabled = !checked.length;
    get('.hash-start span').textContent = step ? 'Resume skillet' : 'Cook skillet';
    try { localStorage.setItem(key, JSON.stringify({metric, checked, step})); } catch {}
  }

  function renderUnits() {
    section.querySelectorAll('[data-hash-unit]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.hashUnit === (metric ? 'metric' : 'us')));
    });
    section.querySelectorAll('[data-us]').forEach(el => {
      el.textContent = metric ? el.dataset.metric : el.dataset.us;
    });
    save();
  }
  section.querySelectorAll('[data-hash-unit]').forEach(b => {
    b.onclick = () => { metric = b.dataset.hashUnit === 'metric'; renderUnits(); };
  });
  get('.hash-list').onchange = save;
  get('.hash-reset').onclick = () => { list.forEach(box => { box.checked = false; }); save(); };

  function renderStep() {
    const item = steps[step];
    get('.hash-position').textContent = 'Step ' + (step + 1) + ' of ' + steps.length;
    get('.hash-duration').textContent = item.querySelector('.time').textContent;
    get('#hash-step-title').textContent = item.querySelector('h4').textContent;
    get('.hash-direction').replaceChildren(item.querySelector('p').cloneNode(true));
    get('.need ul').replaceChildren(...item.dataset.needs.split(' ').map(id => {
      const li = document.createElement('li');
      if (id === 'veg' && step > 0) {
        li.textContent = step === 1 ? 'Potatoes from step 1' : 'Remaining vegetables and mashed garlic from step 1';
        return li;
      }
      li.textContent = get('input[value="' + id + '"]').closest('label').querySelector('.item').textContent;
      return li;
    }));
    get('.hash-segments').replaceChildren(...steps.map((_, n) => {
      const segment = document.createElement('span');
      if (n <= step) segment.className = 'filled';
      return segment;
    }));
    back.disabled = step === 0;
    next.textContent = step === steps.length - 1 ? 'Finish' : 'Next step';
    get('.hash-content').scrollTop = 0;
    save();
  }
  button.onclick = () => {
    renderStep();
    dialog.showModal();
    document.body.classList.add('reading');
  };
  get('.hash-close').onclick = () => dialog.close();
  dialog.onclose = () => document.body.classList.remove('reading');
  back.onclick = () => { if (step > 0) { step--; renderStep(); } };
  next.onclick = () => {
    if (step < steps.length - 1) { step++; renderStep(); return; }
    step = 0;
    save();
    dialog.close();
  };
  dialog.onkeydown = e => {
    if (e.key === 'ArrowRight') next.click();
    if (e.key === 'ArrowLeft') back.click();
  };
  get('.hash-print').onclick = () => {
    document.body.classList.add('printing-skillet');
    window.print();
  };
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-skillet'));
  renderUnits();
})();
