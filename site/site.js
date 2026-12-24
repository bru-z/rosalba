/* O site de demonstração: monta a lista, a busca e troca de idioma.
   The demo site: builds the list, the search and switches language. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const asked = keep('ro-lang') || (/^pt/i.test(navigator.language) ? 'pt-BR' : 'en');
  let lang = asked === 'en' ? 'en' : 'pt-BR';
  const pick = (p, e) => (lang === 'en' ? e : p);
  const T = s => s.replace(/\{\{([^|{}]*)\|([^{}]*)\}\}/g, (_, p, e) => pick(p, e));
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const items = CATALOG.flatMap(g => g.items);

  const COLOURS = [['--ro-bg', 'fundo', 'background'], ['--ro-surface', 'cartões', 'cards'], ['--ro-surface-2', 'destaque suave', 'soft highlight'], ['--ro-text', 'texto', 'text'], ['--ro-muted', 'texto de apoio', 'supporting text'], ['--ro-accent', 'rosa principal', 'main pink'], ['--ro-on-accent', 'texto no rosa', 'text on pink'], ['--ro-line', 'linhas', 'lines'], ['--ro-line-strong', 'bordas de campo', 'field borders'], ['--ro-ok', 'deu certo', 'success'], ['--ro-warn', 'atenção', 'warning'], ['--ro-bad', 'erro', 'error'], ['--ro-info', 'informação', 'information'], ['--ro-c1', 'gráfico 1', 'chart 1'], ['--ro-c2', 'gráfico 2', 'chart 2'], ['--ro-c3', 'gráfico 3', 'chart 3'], ['--ro-c4', 'gráfico 4', 'chart 4']];

  const preview = it => {
    if (it.colours) return `<div class="s-swatches">${COLOURS.map(([v, p, e]) => `<button data-ro-copy="var(${v})" style="--c:var(${v})"><span><span class="ro-sr">${pick('Copiar', 'Copy')} </span>${pick(p, e)}</span><code>${v}</code></button>`).join('')}</div>`;
    if (it.icons) return `<div class="s-icons">${ICONS.map(n => `<button data-ro-copy='<i class="ro-i ro-i-${n}" aria-hidden="true"></i>'><i class="ro-i ro-i-${n}" aria-hidden="true"></i><span><span class="ro-sr">${pick('Copiar ícone', 'Copy icon')} </span>${n}</span></button>`).join('')}</div>`;
    if (it.heat) { let x = 7; const days = Array.from({ length: 182 }, (_, i) => { x = (x * 1103515245 + 12345) % 2147483648; const r = x / 2147483648; return i % 7 === 0 || i % 7 === 6 ? (r > .8 ? 1 : 0) : Math.floor(r * 3.2 + i / 110); }); return `<div class="ro-heat" role="img" aria-label="${pick('Atividade em 26 semanas', 'Activity over 26 weeks')}">${days.map(n => `<i style="--n:${Math.min(n, 4)}"></i>`).join('')}</div>`; }
    return T(it.html);
  };
  const codeBox = (code, name, kind, id) => `<figure class="ro-code"><figcaption>${name} <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy="#${id}" aria-label="${pick('Copiar', 'Copy')} ${name}"><i class="ro-i ro-i-copy"></i></button></figcaption><pre><code id="${id}" data-lang="${kind}">${esc(code)}</code></pre></figure>`;

  const renderCatalog = () => {
    $('#catalog').innerHTML = CATALOG.map(g => `
      <section class="s-group" aria-labelledby="g-${g.id}">
        <header><h2 class="ro-title" id="g-${g.id}">${pick(g.pt, g.en)}</h2><p class="ro-lead">${pick(...g.about)}</p></header>
        ${g.items.map(it => `
        <article class="s-item" id="${it.id}">
          <h3>${pick(it.pt, it.en)}</h3>
          <p>${esc(pick(...it.d))}</p>
          <div class="s-demo">
            <div class="s-view"${it.flush ? ' data-flush' : ''}>${preview(it)}</div>
            <div class="s-code">
              <div class="s-code-bar">
                <button class="ro-btn ro-btn-ghost ro-btn-sm" data-code="${it.id}" aria-expanded="false" aria-controls="code-${it.id}"><i class="ro-i ro-i-down" aria-hidden="true"></i> <span>${pick('Ver o código', 'See the code')}</span></button>
                <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-copy="${esc(T(it.html).trim())}"><i class="ro-i ro-i-copy" aria-hidden="true"></i> ${pick('Copiar', 'Copy')} ${it.lang === 'css' ? 'CSS' : 'HTML'}<span class="ro-sr"> ${pick('de', 'for')} ${pick(it.pt, it.en)}</span></button>
              </div>
              <div id="code-${it.id}" hidden></div>
            </div>
          </div>
        </article>`).join('')}
      </section>`).join('');
    items.forEach(it => it.run?.());
    Rosalba.init($('#catalog'));
  };

  const renderNav = () => {
    const open = $('#nav details[open]')?.dataset.g || CATALOG[0].id;
    $('#nav').innerHTML = CATALOG.map(g => `<details name="nav" data-g="${g.id}"${g.id === open ? ' open' : ''}><summary>${pick(g.pt, g.en)}</summary>${g.items.map(it => `<a href="#${it.id}">${pick(it.pt, it.en)}</a>`).join('')}</details>`).join('');
    $('#busca-lista').innerHTML = CATALOG.map(g => `<p>${pick(g.pt, g.en)}</p>${g.items.map(it => `<a href="#${it.id}" data-keywords="${esc(`${it.pt} ${it.en} ${it.id}`)}">${pick(it.pt, it.en)}</a>`).join('')}`).join('') + `<div class="ro-command-none" hidden>${pick('Nenhuma peça com esse nome.', 'No piece by that name.')}</div>`;
    $$('#busca-lista a').forEach(a => { a.setAttribute('role', 'option'); a.tabIndex = -1; });
  };

  /* Exemplos · Examples */
  let ex = EXAMPLES[0];
  const exUrl = () => ex.file.replace('examples/', `examples/${pick('pt', 'en')}/`);
  const showExample = () => {
    const url = `${exUrl()}#${Rosalba.theme.get()}`;
    $('#ex-frame').src = url;
    $('#ex-open').href = `${url}-open`;
    $('#ex-note').textContent = pick(...ex.d);
  };
  const renderExamples = () => {
    $('#ex-pages').innerHTML = EXAMPLES.map((e, i) => `<button class="ro-chip" type="button" data-i="${i}" aria-pressed="${e === ex}">${pick(e.pt, e.en)}</button>`).join('');
    showExample();
  };
  $('#ex-pages').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ex = EXAMPLES[b.dataset.i]; $$('#ex-pages button').forEach(x => x.setAttribute('aria-pressed', x === b)); showExample(); });
  $('#ex-size').addEventListener('change', e => { $('#stage').dataset.size = e.target.value; });

  /* Idioma · Language */
  const ATTRS = { 'data-en-label': 'aria-label', 'data-en-alt': 'alt', 'data-en-placeholder': 'placeholder', 'data-en-title': 'title' };
  const original = new WeakMap();
  const translate = () => {
    root.lang = lang;
    document.title = pick('Rosalba: componentes prontos, na sua cor', 'Rosalba: ready-made components, in your colour');
    $$('[data-en]').forEach(n => { if (!original.has(n)) original.set(n, n.textContent); n.textContent = pick(original.get(n), n.dataset.en).replace('{c}', items.length - CATALOG[0].items.length).replace('{i}', ICONS.length); });
    for (const [from, to] of Object.entries(ATTRS)) $$(`[${from}]`).forEach(n => { const k = `pt-${to}`; if (!n.dataset[`pt${to.replace(/\W/g, '')}`]) n.dataset[`pt${to.replace(/\W/g, '')}`] = n.getAttribute(to); n.setAttribute(to, pick(n.dataset[`pt${to.replace(/\W/g, '')}`], n.getAttribute(from))); });
    $$('[name="lang"]').forEach(r => { r.checked = r.value === lang; });
    renderNav(); renderCatalog(); renderExamples(); renderTheme(); spy();
  };
  $$('[name="lang"]').forEach(r => r.addEventListener('change', () => {
    const at = $$('.s-item').find(i => i.getBoundingClientRect().bottom > 90), top = at?.getBoundingClientRect().top, id = at?.id;
    lang = r.value; keep('ro-lang', lang); translate();
    if (id && scrollY > $('#componentes').offsetTop) scrollBy({ top: document.getElementById(id).getBoundingClientRect().top - top, behavior: 'instant' });
  }));

  /* Tema · Theme */
  const night = $('#noite'), sync = () => { night.checked = Rosalba.theme.get() === 'dark'; };
  night.addEventListener('change', () => Rosalba.theme.set(night.checked ? 'dark' : 'light'));
  new MutationObserver(() => { sync(); tellExample(); $('#ex-open').href = `${exUrl()}#${Rosalba.theme.get()}-open`; }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  sync();

  /* Editor de tema · Theme editor */
  const HUES = [['#f9a1a9', 'Rosa', 'Pink'], ['#d12b5b', 'Cereja', 'Cherry'], ['#f29a6b', 'Pêssego', 'Peach'], ['#d3a13f', 'Dourado', 'Gold'], ['#3fb394', 'Menta', 'Mint'], ['#5aa2e6', 'Céu', 'Sky'], ['#9b8cf0', 'Lavanda', 'Lavender']];
  const START = { hex: HUES[0][0], tint: true, radius: 12, font: 'bodoni' };
  let look = { ...START }, vars = {};
  try { look = { ...START, ...JSON.parse(keep('ro-look') || '{}') }; } catch { /* começa do original / start from the original */ }
  const tellExample = () => $('#ex-frame').contentWindow?.postMessage({ theme: Rosalba.theme.get(), vars }, '*');
  const wear = () => {
    for (const k of Object.keys(vars)) root.style.removeProperty(k);
    vars = ThemeMaker.make(look);
    const css = ThemeMaker.css(vars), code = $('#t-css');
    vars['--s-turn'] = `${ThemeMaker.turn(look.hex)}deg`;
    vars['--s-sat'] = /^#(..)\1\1$/.test(look.hex) ? 0 : 1;
    root.toggleAttribute('data-tinted', look.hex !== START.hex);
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    code.textContent = css || pick('/* Este é o tema original. Escolha uma cor para começar. */', '/* This is the original theme. Pick a colour to begin. */');
    Rosalba.highlight(code);
    $('#t-copiar').disabled = !css;
    $('#t-voltar').disabled = !css;
    keep('ro-look', JSON.stringify(look));
    keep('ro-vars', JSON.stringify(css ? vars : {}));
    tellExample();
  };
  /* A paleta aparece na abertura e no editor; as duas andam juntas · The palette shows in the opening and in the editor; both move together */
  const PALETTES = ['h-cores', 't-cores'];
  const markHue = () => PALETTES.forEach(id => {
    const box = document.getElementById(id);
    $$('[type="radio"]', box).forEach(r => { r.checked = r.value === look.hex; });
    $('[type="color"]', box).value = look.hex;
    $('.s-swatch-own', box).toggleAttribute('data-on', !HUES.some(h => h[0] === look.hex));
  });
  const renderTheme = () => {
    const other = pick('Escolher outra cor', 'Choose another colour');
    PALETTES.forEach(id => {
      const box = document.getElementById(id);
      $$('label', box).forEach(l => l.remove());
      box.insertAdjacentHTML('beforeend', HUES.map(([h, p, e]) => `<label style="--c: ${h}" data-ro-tip="${pick(p, e)}"><input type="radio" name="${id}" value="${h}" aria-label="${pick(p, e)}"></label>`).join('') + `<label class="s-swatch-own" data-ro-tip="${other}"><input type="color" value="${look.hex}" aria-label="${other}"></label>`);
    });
    markHue();
    $('#t-fundo').checked = look.tint;
    $('#t-cantos').value = look.radius;
    $('#t-cantos').dispatchEvent(new Event('input', { bubbles: true }));
    $('#t-letra').value = look.font;
    wear();
  };
  $('#tema').addEventListener('input', e => {
    const t = e.target;
    if (t.closest('#t-cores')) { look.hex = t.value; markHue(); }
    else if (t.id === 't-fundo') look.tint = t.checked;
    else if (t.id === 't-cantos') look.radius = +t.value;
    else if (t.id === 't-letra') look.font = t.value;
    wear();
  });
  $('#h-cores').addEventListener('input', e => { look.hex = e.target.value; markHue(); wear(); });
  $('#t-voltar').addEventListener('click', () => { look = { ...START }; renderTheme(); $('#t-cores input').focus(); });
  $('#t-copiar').addEventListener('click', async () => { const ok = await Rosalba.copy(ThemeMaker.css(ThemeMaker.make(look))); Rosalba.toast(ok ? { title: pick('Tema copiado', 'Theme copied'), text: pick('Cole no fim do rosalba.css.', 'Paste it at the end of rosalba.css.'), type: 'ok' } : { title: pick('O tema não foi copiado', 'The theme was not copied'), text: pick('Selecione o texto da caixa e copie à mão.', 'Select the text in the box and copy it by hand.'), type: 'bad' }); });

  /* Guia para IA: carrega só quando a pessoa chega perto · AI guide: loads only when people get near it */
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const guide = () => (guide.ready ||= load('site/guide.js').catch(() => { guide.ready = null; }));
  new IntersectionObserver((list, o) => { if (list.some(x => x.isIntersecting)) { o.disconnect(); guide(); } }, { rootMargin: '300px' }).observe($('#ia-guia'));
  $('#guia').addEventListener('click', async e => {
    const b = e.currentTarget;
    b.setAttribute('aria-busy', 'true');
    let ok = false;
    try { if (typeof GUIDE === 'undefined') await guide(); ok = await Rosalba.copy(GUIDE[pick('pt', 'en')]); } catch { /* sem o arquivo / file missing */ }
    b.removeAttribute('aria-busy');
    Rosalba.toast(ok ? { title: pick('Guia copiado', 'Guide copied'), text: pick('Cole em uma conversa com o Claude e diga que página você quer.', 'Paste it into a chat with Claude and say which page you want.'), type: 'ok' } : { title: pick('O guia não foi copiado', 'The guide was not copied'), text: pick('Pegue o texto na pasta ai/pt do projeto.', "Take the text from the project's ai/en folder."), type: 'bad' });
  });

  /* Ver o código, com as cores calculadas só quando abre · See the code, coloured only when opened */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-code]');
    if (b) {
      const it = items.find(i => i.id === b.dataset.code), box = document.getElementById(`code-${it.id}`), open = box.hidden;
      if (open && !box.childElementCount) {
        const css = it.lang === 'css';
        box.innerHTML = codeBox(T(it.html).trim(), css ? 'CSS' : 'HTML', css ? 'css' : 'html', `src-${it.id}`) + (it.js ? codeBox(T(it.js).trim(), 'JavaScript', 'code', `js-${it.id}`) : '');
        Rosalba.init(box);
      }
      box.hidden = !open;
      b.setAttribute('aria-expanded', open);
      $('span', b).textContent = open ? pick('Esconder o código', 'Hide the code') : pick('Ver o código', 'See the code');
    }
    /* Links de mentira dos exemplos não mexem na página · Sample links don't move the page */
    if (e.target.closest('.s-view a[href^="#"]')) e.preventDefault();
  });
  document.addEventListener('submit', e => { if (e.target.closest('.s-view') && !e.defaultPrevented) { e.preventDefault(); if (e.target.matches('[data-ro-validate]')) Rosalba.toast({ title: pick('Tudo certo com os campos', 'The fields look good'), type: 'ok' }); } });

  /* Marca no menu a peça que está na tela · Marks the piece on screen in the menu */
  let eye;
  const spy = () => {
    eye?.disconnect();
    eye = new IntersectionObserver(list => {
      const hit = list.filter(x => x.isIntersecting).at(-1);
      if (!hit) return;
      $$('#nav [aria-current]').forEach(a => a.removeAttribute('aria-current'));
      const a = $(`#nav a[href="#${hit.target.id}"]`);
      if (!a) return;
      a.setAttribute('aria-current', 'true');
      a.parentElement.open = true;
      const nav = $('#nav'), y = a.offsetTop;
      if (y < nav.scrollTop + 40 || y > nav.scrollTop + nav.clientHeight - 60) nav.scrollTop = y - nav.clientHeight / 2;
    }, { rootMargin: '-15% 0px -75% 0px' });
    $$('.s-item').forEach(i => eye.observe(i));
  };

  translate();
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})();
