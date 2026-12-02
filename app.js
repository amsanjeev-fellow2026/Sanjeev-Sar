/* Draws the shelf from games.js. No need to edit this when adding games. */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const state = { cls: 'any', subject: 'any', q: '' };
  const subjectOf = id => SUBJECTS.find(s => s.id === id);
  const plural = n => n + (n === 1 ? ' game' : ' games');
  const play = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1l11 6-11 6z"/></svg>';

  /* "Every class" games stay visible when a grade is chosen */
  const inClass = (g, c) => c === 'any' || g.cls === c || g.cls === 'all';
  const matches = g => !state.q || state.q.toLowerCase().split(/\s+/).every(w =>
    [g.title, g.line, g.about, g.unit, g.mode, subjectOf(g.subject).name, ...(g.features || [])].join(' ').toLowerCase().includes(w));

  /* the address bar remembers the view, e.g. index.html#5/maths */
  function readHash() {
    const old = { maths: 'maths', science: 'science', socials: 'sst', rf: 'reading', 'class-culture': 'culture' };
    const [a = '', b = ''] = location.hash.slice(1).split('/');
    if (old[a]) { state.cls = 'any'; state.subject = old[a]; return; }
    state.cls = CLASSES.some(c => c.id === a) ? a : 'any';
    state.subject = subjectOf(b) ? b : 'any';
  }
  function writeHash() {
    const h = state.cls === 'any' && state.subject === 'any' ? '' : '#' + state.cls + (state.subject === 'any' ? '' : '/' + state.subject);
    history.replaceState(null, '', location.pathname + location.search + h);
  }

  function card(g) {
    const art = g.art || `<span class="cover">${subjectOf(g.subject).icon}</span>`;
    return `<article class="card" style="--accent:${esc(g.color)}">
      <a class="art" href="${esc(g.url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${art}</a>
      <div class="card-body">
        <span class="mode">${esc(g.mode)}</span>
        <h4>${esc(g.title)}</h4>
        <p>${esc(g.line)}</p>
        <div class="actions">
          <a class="play" href="${esc(g.url)}" target="_blank" rel="noopener" aria-label="Play ${esc(g.title)}">${play}Play</a>
          <button type="button" class="more" data-id="${esc(g.id)}" aria-label="About ${esc(g.title)}">Details</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    $('#classes').innerHTML = [{ id: 'any', name: 'All games', note: 'The whole shelf' }, ...CLASSES].map(c => {
      const n = c.id === 'any' ? GAMES.length : GAMES.filter(g => g.cls === c.id).length;
      return `<button type="button" data-cls="${c.id}" aria-pressed="${state.cls === c.id}">
        <b>${esc(c.name)}</b><span>${n ? plural(n) : 'Coming soon'}</span></button>`;
    }).join('');

    const pool = GAMES.filter(g => inClass(g, state.cls) && matches(g));
    $('#subjects').innerHTML = [{ id: 'any', name: 'All subjects', icon: '✨', color: '#12202f' }, ...SUBJECTS].map(s => {
      const n = s.id === 'any' ? pool.length : pool.filter(g => g.subject === s.id).length;
      return `<button type="button" data-subject="${s.id}" style="--c:${s.color}" aria-pressed="${state.subject === s.id}">
        <i aria-hidden="true">${s.icon}</i>${esc(s.name)}<small>${n}</small></button>`;
    }).join('');

    const shown = pool.filter(g => state.subject === 'any' || g.subject === state.subject);
    $('#count').textContent = 'Showing ' + plural(shown.length);

    let out = '';
    /* classes that have games come first */
    const has = c => GAMES.some(g => g.cls === c.id);
    [...CLASSES].sort((x, y) => has(y) - has(x)).forEach(c => {
      if (state.cls !== 'any' && c.id !== state.cls && c.id !== 'all') return;
      const mine = shown.filter(g => g.cls === c.id);
      let body = SUBJECTS.map(s => {
        const list = mine.filter(g => g.subject === s.id);
        if (!list.length) return '';
        const units = [...new Set(list.map(g => g.unit))];
        return `<section class="subject" style="--c:${s.color}">
          <h3><i aria-hidden="true">${s.icon}</i>${esc(s.name)}<small>${plural(list.length)}</small></h3>
          <div class="units">${units.map(u => {
            const set = list.filter(g => g.unit === u);
            return `<div class="unit" style="--n:${Math.min(set.length, 4)}">
              <div class="unit-name"><b>${esc(u)}</b>${UNIT_NOTES[u] ? `<span>${esc(UNIT_NOTES[u])}</span>` : ''}</div>
              <div class="grid">${set.map(card).join('')}</div></div>`;
          }).join('')}</div></section>`;
      }).join('');
      /* a class with no games yet still gets a shelf */
      if (!body) {
        if (state.q || GAMES.some(g => g.cls === c.id && (state.subject === 'any' || g.subject === state.subject))) return;
        const what = state.subject === 'any' ? '' : subjectOf(state.subject).name + ' ';
        body = `<p class="empty"><b>${esc(c.name)} ${esc(what)}games are coming soon.</b>They will appear here unit by unit.</p>`;
      }
      out += `<section class="class-block c-${c.id}"><header><h2>${esc(c.name)}</h2><p>${esc(c.note)}</p></header>${body}</section>`;
    });
    $('#shelf').innerHTML = out || '<p class="empty"><b>No games found.</b>Try another word, class or subject.</p>';
  }

  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cls]'), s = e.target.closest('[data-subject]'), m = e.target.closest('.more');
    if (c || s) {
      if (c) state.cls = c.dataset.cls; else state.subject = s.dataset.subject;
      writeHash(); render();
      document.querySelector(c ? `[data-cls="${state.cls}"]` : `[data-subject="${state.subject}"]`).focus({ preventScroll: true });
    }
    if (m) {
      const g = GAMES.find(x => x.id === m.dataset.id), d = $('#info');
      d.style.setProperty('--accent', g.color);
      d.innerHTML = `<button type="button" class="close" aria-label="Close">×</button>
        <span class="mode">${esc(g.mode)}</span><h2 id="info-title">${esc(g.title)}</h2>
        <p class="lede">${esc(g.line)}</p><p>${esc(g.about)}</p>
        <ul>${(g.features || []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <a class="play" href="${esc(g.url)}" target="_blank" rel="noopener">${play}Play ${esc(g.title)}</a>`;
      d.showModal();
    }
    if (e.target.id === 'info' || e.target.closest('.close')) $('#info').close();
  });
  $('#search').addEventListener('input', e => { state.q = e.target.value.trim(); render(); });
  addEventListener('hashchange', () => { readHash(); render(); });
  readHash(); render();
})();
