/*! Rosalba 0.3.0 · (c) 2026 Bru Z. · MIT · https://github.com/bru-z/rosalba
    Só o que o HTML e o CSS não fazem sozinhos. Sem dependências.
    Only what HTML and CSS can't do on their own. No dependencies.
    Mantenha este crédito; a licença está no rosalba.css · Keep this credit; the license is in rosalba.css */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pt = () => /^pt/i.test(document.documentElement.lang);
  const say = (p, e) => (pt() ? p : e);
  let seq = 0;
  const idOf = el => (el.id ||= `ro-${++seq}`);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  /* Cria elementos sem innerHTML, para nunca interpretar texto como código.
     Builds elements without innerHTML, so text is never read as code. */
  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    set(node, attrs);
    node.append(...kids.filter(k => k != null));
    return node;
  };
  const svg = (tag, attrs = {}, ...kids) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    set(node, attrs);
    node.append(...kids.filter(k => k != null));
    return node;
  };
  const set = (node, attrs) => {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('--')) node.style.setProperty(k, v);
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
  };
  const icon = name => el('i', { class: `ro-i ro-i-${name}`, 'aria-hidden': 'true' });

  /* ---------- Tema · Theme ---------- */
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento / no storage */ } } };
  const theme = {
    get: () => {
      const t = document.documentElement.dataset.theme;
      return t === 'auto' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : t || 'dark';
    },
    set: t => {
      document.documentElement.dataset.theme = t;
      store.set('ro-theme', t);
      document.dispatchEvent(new CustomEvent('ro:theme', { detail: t }));
    },
    toggle: () => theme.set(theme.get() === 'dark' ? 'light' : 'dark'),
  };

  /* ---------- Copiar · Copy ---------- */
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* tenta do jeito antigo / try the old way */ }
    const box = el('textarea', { style: 'position:fixed;opacity:0', 'aria-hidden': 'true' });
    box.value = text;
    ($('dialog[open]') || document.body).append(box);
    box.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* bloqueado / blocked */ }
    box.remove();
    return ok;
  };
  const copyFrom = async btn => {
    const from = btn.getAttribute('data-ro-copy');
    const target = from ? (from[0] === '#' ? $(from) : null) : $('code', btn.closest('.ro-code') || document);
    const ok = await copy(target ? target.value ?? target.textContent.trim() : from);
    const ic = $('.ro-i', btn);
    if (ic) { const old = ic.className; ic.className = `ro-i ro-i-${ok ? 'check' : 'x'}`; setTimeout(() => { ic.className = old; }, 1600); }
    announce(ok ? say('Copiado', 'Copied') : say('Não foi possível copiar', "Couldn't copy"));
    if (!ic) { const old = btn.textContent; btn.textContent = ok ? say('Copiado', 'Copied') : say('Não copiou', 'Not copied'); setTimeout(() => { btn.textContent = old; }, 1600); }
  };

  /* Avisa leitores de tela · Tells screen readers */
  let live;
  const announce = text => {
    live ||= document.body.appendChild(el('div', { class: 'ro-sr', 'aria-live': 'polite' }));
    live.textContent = '';
    setTimeout(() => { live.textContent = text; }, 60);
  };

  /* ---------- Avisos · Toasts ---------- */
  let tray;
  const ICONS = { ok: 'ok', warn: 'warn', bad: 'error', info: 'info' };
  const toast = ({ title = '', text = '', type = '', time = 5000, action = null } = {}) => {
    tray ||= document.body.appendChild(el('div', { class: 'ro-toasts', popover: 'manual', role: 'region', 'aria-label': say('Avisos', 'Notifications') }));
    const close = () => { clearTimeout(timer); box.remove(); if (!tray.childElementCount && tray.matches(':popover-open')) tray.hidePopover(); };
    const box = el('div', { class: `ro-toast${type ? ` ro-toast-${type}` : ''}`, role: type === 'bad' ? 'alert' : 'status' },
      icon(ICONS[type] || 'heart-fill'),
      el('div', {}, el('strong', {}, title), text || null),
      action ? el('button', { class: 'ro-btn ro-btn-ghost ro-btn-sm', type: 'button', onclick: () => { close(); action.run?.(); } }, action.label) : null,
      el('button', { class: 'ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon', type: 'button', 'aria-label': say('Fechar', 'Close'), onclick: close }, icon('x')));
    let timer;
    const wait = () => { clearTimeout(timer); if (time) timer = setTimeout(close, time); };
    box.addEventListener('pointerenter', () => clearTimeout(timer));
    box.addEventListener('pointerleave', wait);
    box.addEventListener('focusin', () => clearTimeout(timer));
    box.addEventListener('focusout', wait);
    /* Reabre para ficar por cima de qualquer janela · Reopens to sit above any dialog */
    if (tray.matches(':popover-open')) tray.hidePopover();
    tray.append(box);
    tray.showPopover();
    wait();
    return close;
  };

  /* ---------- Confirmação · Confirm ---------- */
  const confirm = ({ title, text = '', yes = say('Confirmar', 'Confirm'), no = say('Cancelar', 'Cancel'), danger = false } = {}) => new Promise(done => {
    const h = el('h2', { class: 'ro-heading' }, title);
    const box = el('dialog', { class: 'ro-modal', role: 'alertdialog', 'aria-labelledby': idOf(h) }, h, text ? el('p', { style: 'margin-top:.5rem' }, text) : null,
      el('form', { class: 'ro-modal-foot', method: 'dialog' },
        el('button', { class: 'ro-btn', value: 'no', autofocus: true }, no),
        el('button', { class: `ro-btn ${danger ? 'ro-btn-danger' : 'ro-btn-primary'}`, value: 'yes' }, yes)));
    box.addEventListener('close', () => { done(box.returnValue === 'yes'); box.remove(); });
    document.body.append(box);
    box.showModal();
  });

  /* ---------- Posição de menus e dicas · Placing menus and tips ---------- */
  const place = (box, anchor, { above = false, center = false, gap = 8 } = {}) => {
    const a = anchor.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight;
    let x = center ? a.left + a.width / 2 - w / 2 : (a.left + w > W - 8 ? a.right - w : a.left);
    const up = a.top - h - gap, down = a.bottom + gap;
    let y = above ? (up < 8 ? down : up) : (down + h > H - 8 && up > 8 ? up : down);
    box.style.left = `${clamp(x, 8, Math.max(8, W - w - 8))}px`;
    box.style.top = `${clamp(y, 8, Math.max(8, H - h - 8))}px`;
  };
  const invoker = box => $(`[popovertarget="${CSS.escape(box.id)}"]`);
  const floats = '.ro-popover[popover], .ro-menu[popover]';
  document.addEventListener('toggle', e => {
    if (!e.target.matches?.(floats)) return;
    const box = e.target, by = invoker(box), open = e.newState === 'open';
    by?.setAttribute('aria-expanded', open);
    if (!open || !by) return;
    place(box, by);
    if (box.matches('.ro-menu')) $('a, button', box)?.focus();
  }, true);
  const replace = () => $$(floats).forEach(box => { const by = box.matches(':popover-open') && invoker(box); if (by) place(box, by); });
  addEventListener('scroll', replace, { passive: true, capture: true });
  addEventListener('resize', replace);

  /* ---------- Dica · Tooltip ---------- */
  let tip, tipFor;
  const showTip = target => {
    tip ||= document.body.appendChild(el('div', { class: 'ro-tooltip', role: 'tooltip', id: 'ro-tooltip', popover: 'manual' }));
    if (tipFor === target) return;
    hideTip();
    tipFor = target;
    tip.textContent = target.getAttribute('data-ro-tip');
    target.setAttribute('aria-describedby', 'ro-tooltip');
    tip.showPopover();
    place(tip, target, { above: true, center: true });
  };
  const hideTip = () => {
    if (!tipFor) return;
    tipFor.removeAttribute('aria-describedby');
    tipFor = null;
    if (tip.matches(':popover-open')) tip.hidePopover();
  };
  document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const t = e.target.closest?.('[data-ro-tip]'); t ? showTip(t) : hideTip(); });
  document.addEventListener('focusin', e => { const t = e.target.closest?.('[data-ro-tip]'); if (t && t.matches(':focus-visible')) showTip(t); });
  document.addEventListener('focusout', hideTip);
  addEventListener('scroll', hideTip, { passive: true, capture: true });

  /* ---------- Cliques · Clicks ---------- */
  document.addEventListener('click', e => {
    if (!(e.target instanceof Element)) return;
    const hit = s => e.target.closest(s);
    let b;
    if ((b = hit('[data-ro-open]'))) { const d = $(b.getAttribute('data-ro-open')); if (d && !d.open) d.showModal(); }
    if ((b = hit('[data-ro-close]'))) b.closest('dialog')?.close();
    if ((b = hit('[data-ro-copy]'))) copyFrom(b);
    if (hit('[data-ro-theme]')) theme.toggle();
    if ((b = hit('[data-ro-dismiss]'))) b.closest('.ro-alert, .ro-banner, .ro-chip, .ro-files > li, .ro-card')?.remove();
    if ((b = hit('[data-ro-toast]'))) { try { toast(JSON.parse(b.getAttribute('data-ro-toast'))); } catch { toast({ title: b.getAttribute('data-ro-toast') }); } }
    if ((b = hit('button[data-ro-toggle]'))) {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      const n = $('[data-count]', b);
      if (n) n.textContent = +n.textContent + (on ? 1 : -1);
    }
    if ((b = hit('.ro-navbar-toggle'))) b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
    if ((b = hit('[data-ro-password]'))) {
      const input = $('input', b.parentElement), show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      b.setAttribute('aria-pressed', show);
      $('.ro-i', b).className = `ro-i ro-i-${show ? 'eye-off' : 'eye'}`;
    }
    if ((b = hit('[data-ro-step]'))) {
      const input = $('input', b.parentElement);
      b.getAttribute('data-ro-step') > 0 ? input.stepUp() : input.stepDown();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if ((b = hit('[data-ro-slide]'))) {
      const t = $('.ro-carousel-track', b.closest('.ro-carousel')), item = t.firstElementChild;
      t.scrollBy({ left: b.getAttribute('data-ro-slide') * (item.offsetWidth + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    if ((b = hit('[data-ro-consent]'))) {
      const box = b.closest('.ro-consent'), choice = b.getAttribute('data-ro-consent');
      if (box?.id) store.set(`ro-consent-${box.id}`, choice);
      if (box) box.hidden = true;
      (box || b).dispatchEvent(new CustomEvent('ro:consent', { bubbles: true, detail: choice }));
    }
    if ((b = hit('.ro-board .ro-task [data-ro-move]'))) {
      const task = b.closest('.ro-task'), cols = $$('.ro-board-col', b.closest('.ro-board'));
      moveTask(task, cols[cols.indexOf(task.closest('.ro-board-col')) + Number(b.getAttribute('data-ro-move'))]);
      (b.checkVisibility?.({ visibilityProperty: true }) === false ? $(`[data-ro-move="${-b.getAttribute('data-ro-move')}"]`, task) : b)?.focus();
    }
    if ((b = hit('[data-ro-remove]'))) { const c = b.closest('[data-ro-cart]'); b.closest('li')?.remove(); if (c) total(c); }
    if ((b = hit('[data-ro-gallery] a'))) { e.preventDefault(); zoom(b); }
    if ((b = hit('.ro-menu > :is(a, button)'))) { const m = b.parentElement; if (m.matches(':popover-open')) { m.hidePopover(); invoker(m)?.focus(); } }
    /* Clique fora fecha · Clicking outside closes */
    if (e.target.matches('dialog.ro-modal, dialog.ro-drawer, dialog.ro-command, dialog.ro-lightbox')) {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });

  /* ---------- Teclado · Keyboard ---------- */
  const move = (list, now, key, [prev, next]) => {
    const i = list.indexOf(now);
    if (key === prev) return list[(i - 1 + list.length) % list.length];
    if (key === next) return list[(i + 1) % list.length];
    if (key === 'Home') return list[0];
    if (key === 'End') return list.at(-1);
  };
  document.addEventListener('keydown', e => {
    if (!(e.target instanceof Element)) return;
    if (e.key === 'Escape') hideTip();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.length === 1) {
      const d = $(`dialog[data-ro-hotkey="${CSS.escape(e.key.toLowerCase())}"]`);
      if (d) { e.preventDefault(); d.open ? d.close() : $('dialog[open]') || d.showModal(); return; }
    }
    const tab = e.target.closest('[role="tablist"] > [role="tab"]');
    if (tab) {
      const to = move($$('[role="tab"]', tab.parentElement), tab, e.key, ['ArrowLeft', 'ArrowRight']);
      if (to) { e.preventDefault(); to.focus(); to.click(); }
      return;
    }
    const menu = e.target.closest('.ro-menu');
    if (menu) {
      const to = move($$(':scope > :is(a, button)', menu), e.target, e.key, ['ArrowUp', 'ArrowDown']);
      if (to) { e.preventDefault(); to.focus(); }
      return;
    }
    const form = e.target.closest('textarea') && e.target.closest('.ro-composer');
    if (form && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });

  /* ---------- Digitação · Typing ---------- */
  const fill = r => r.style.setProperty('--v', `${((r.value - (r.min || 0)) / ((r.max || 100) - (r.min || 0))) * 100}%`);
  const count = t => {
    const out = $('.ro-counter', t.closest('.ro-field') || t.parentElement);
    if (!out || !(t.maxLength > 0)) return;
    out.textContent = `${t.value.length}/${t.maxLength}`;
    out.toggleAttribute('data-full', t.value.length >= t.maxLength);
  };
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('.ro-slider')) { fill(t); const o = t.form || t.closest('.ro-field') || document; const out = t.id && $(`output[for="${CSS.escape(t.id)}"]`, o); if (out) out.textContent = (out.dataset.prefix || '') + (+t.value).toLocaleString(document.documentElement.lang || undefined) + (out.dataset.suffix || ''); }
    if (t.closest('.ro-compare')) t.closest('.ro-compare').style.setProperty('--v', `${t.value}%`);
    if (t.closest('[data-ro-cart]')) total(t.closest('[data-ro-cart]'));
    if (t.matches('textarea, input[maxlength]')) count(t);
    if (t.matches('.ro-otp')) t.value = t.value.replace(/\D/g, '');
    if (t.closest('.ro-field[data-invalid]') && t.checkValidity?.()) valid(t, true);
  });
  document.addEventListener('change', e => {
    const drop = e.target.closest('.ro-drop');
    if (!drop) return;
    const files = [...e.target.files], out = $('[data-files]', drop) || drop.appendChild(el('span', { 'data-files': true }));
    out.textContent = files.map(f => f.name).join(', ');
  });
  for (const [type, on] of [['dragenter', 1], ['dragover', 1], ['dragleave', 0], ['drop', 0]]) {
    document.addEventListener(type, e => { const d = e.target.closest?.('.ro-drop'); if (d) d.toggleAttribute('data-over', !!on); });
  }

  /* ---------- Validação · Validation  <form data-ro-validate> ---------- */
  const valid = (t, ok) => {
    const f = t.closest('.ro-field');
    if (!f) return;
    f.toggleAttribute('data-invalid', !ok);
    ok ? t.removeAttribute('aria-invalid') : t.setAttribute('aria-invalid', 'true');
    const msg = $('.ro-error', f);
    if (msg && !ok) t.setAttribute('aria-errormessage', idOf(msg));
  };
  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.matches('.ro-composer')) {
      e.preventDefault();
      const t = $('textarea', f), text = t.value.trim();
      if (text && f.dispatchEvent(new CustomEvent('ro:send', { bubbles: true, cancelable: true, detail: text }))) t.value = '';
      return;
    }
    if (!f.matches('[data-ro-validate]')) return;
    const bad = [...f.elements].filter(t => t.willValidate && (valid(t, t.checkValidity()), !t.checkValidity()));
    /* Calendário com data-required · Calendar with data-required */
    for (const c of $$('.ro-calendar[data-required]', f)) {
      const t = (c.closest('[popover]') && invoker(c.closest('[popover]'))) || $('td > button[tabindex="0"]', c);
      if (t) valid(t, !!c.dataset.value);
      if (t && !c.dataset.value) bad.push(t);
    }
    bad.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
    if (bad.length) { e.preventDefault(); e.stopImmediatePropagation(); bad[0].focus(); }
  }, true);
  /* Depois de limpar o formulário · After the form is cleared */
  document.addEventListener('reset', e => setTimeout(() => {
    if (e.defaultPrevented) return;
    for (const t of e.target.elements) { count(t); if (t.matches('.ro-slider')) t.dispatchEvent(new Event('input', { bubbles: true })); if (t.closest('.ro-field[data-invalid]')) valid(t, true); }
  }));

  /* ---------- Quadro de tarefas · Task board ---------- */
  const tally = board => $$('.ro-board-col', board).forEach(c => { const n = $('h3 [data-count]', c); if (n) n.textContent = $$('.ro-task', c).length; });
  const moveTask = (task, col, before = null) => {
    if (!col) return;
    const board = col.closest('.ro-board'), from = task.closest('.ro-board-col');
    col.insertBefore(task, before);
    tally(board);
    if (from !== col) {
      const name = $('h3', col).firstChild.textContent.trim();
      announce(`${$('p', task).textContent}: ${name}`);
      board.dispatchEvent(new CustomEvent('ro:move', { bubbles: true, detail: { task, column: col } }));
    }
  };
  let dragged;
  document.addEventListener('dragstart', e => { const t = e.target.closest?.('.ro-task'); if (t) { dragged = t; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); setTimeout(() => t.setAttribute('data-moving', '')); } });
  document.addEventListener('dragend', () => { dragged?.removeAttribute('data-moving'); $$('.ro-board-col[data-over]').forEach(c => c.removeAttribute('data-over')); dragged = null; });
  document.addEventListener('dragover', e => {
    const col = dragged && e.target.closest?.('.ro-board-col');
    if (!col || col.closest('.ro-board') !== dragged.closest('.ro-board')) return;
    e.preventDefault();
    $$('.ro-board-col[data-over]').forEach(c => { if (c !== col) c.removeAttribute('data-over'); });
    col.setAttribute('data-over', '');
  });
  document.addEventListener('drop', e => {
    const col = dragged && e.target.closest?.('.ro-board-col');
    if (!col) return;
    e.preventDefault();
    moveTask(dragged, col, $$('.ro-task', col).find(t => t !== dragged && e.clientY < t.getBoundingClientRect().top + t.offsetHeight / 2) || null);
  });

  /* ---------- Carrinho · Cart ---------- */
  const money = (v, currency) => v.toLocaleString(document.documentElement.lang || undefined, { style: 'currency', currency });
  const total = cart => {
    let sum = 0, items = 0;
    $$(':scope > ul > li', cart).forEach(li => {
      const n = Math.max(0, Number($('input[type="number"]', li)?.value ?? 1)), line = n * Number(li.dataset.price);
      sum += line; items += n;
      const out = $(':scope > b', li);
      if (out) out.textContent = money(line, cart.dataset.currency || 'BRL');
    });
    const out = $('[data-total]', cart);
    if (out) out.textContent = money(sum, cart.dataset.currency || 'BRL');
    cart.dispatchEvent(new CustomEvent('ro:cart', { bubbles: true, detail: { total: sum, items } }));
  };

  /* ---------- Galeria · Gallery ---------- */
  const zoom = link => {
    const all = $$('a', link.closest('[data-ro-gallery]')), img = el('img', {}), text = el('p', { 'aria-live': 'polite' });
    let at = all.indexOf(link);
    const show = i => { at = (i + all.length) % all.length; const from = $('img', all[at]); img.src = all[at].getAttribute('href'); img.alt = from.alt; text.textContent = `${all[at].dataset.caption || from.alt} (${at + 1}/${all.length})`; };
    const btn = (name, label, run) => el('button', { class: 'ro-btn ro-btn-ghost ro-btn-icon', type: 'button', 'aria-label': label, onclick: run }, icon(name));
    const box = el('dialog', { class: 'ro-lightbox', 'aria-label': say('Imagem ampliada', 'Enlarged image') }, img,
      el('div', { class: 'ro-lightbox-bar' }, text, all.length > 1 ? btn('left', say('Anterior', 'Previous'), () => show(at - 1)) : null, all.length > 1 ? btn('right', say('Próxima', 'Next'), () => show(at + 1)) : null, btn('x', say('Fechar', 'Close'), () => box.close())));
    box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at + d); } });
    box.addEventListener('close', () => { box.remove(); all[at].focus(); });
    show(at);
    document.body.append(box);
    box.showModal();
  };

  /* ---------- Resposta aos poucos · Streaming ---------- */
  const stream = async (node, text, { speed = 28 } = {}) => {
    const run = (stream.runs.get(node) || 0) + 1;
    stream.runs.set(node, run);
    node.setAttribute('aria-busy', 'true');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) node.textContent = text;
    else {
      node.textContent = '';
      node.classList.add('ro-streaming');
      for (const word of text.match(/\s*\S+/g) || []) {
        if (stream.runs.get(node) !== run) return false;
        node.append(word);
        await new Promise(ok => setTimeout(ok, speed + word.length * 4));
      }
      if (stream.runs.get(node) !== run) return false;
      node.classList.remove('ro-streaming');
    }
    node.removeAttribute('aria-busy');
    return true;
  };
  stream.runs = new WeakMap();

  /* ---------- Calendário · Calendar ---------- */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const calendar = box => {
    const lang = document.documentElement.lang || undefined, first = Number(box.dataset.first || 0);
    const today = s => (s === 'today' ? iso(new Date()) : s), min = today(box.dataset.min), max = today(box.dataset.max), field = box.dataset.name ? el('input', { type: 'hidden', name: box.dataset.name }) : null;
    const start = box.dataset.value || '', empty = box.closest('[popover]') && $('span', invoker(box.closest('[popover]')) || box)?.textContent;
    let value = start, focus = value ? day(value) : new Date();
    if (!value && min && iso(focus) < min) focus = day(min);
    const off = s => (min && s < min) || (max && s > max);
    const long = d => d.toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const draw = grab => {
      const y = focus.getFullYear(), m = focus.getMonth(), start = new Date(y, m, 1), lead = (start.getDay() - first + 7) % 7, days = new Date(y, m + 1, 0).getDate(), now = iso(new Date());
      const title = start.toLocaleDateString(lang, { month: 'long', year: 'numeric' });
      const step = (name, label, n) => el('button', { class: 'ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon', type: 'button', 'aria-label': label, 'data-step': n, onclick: () => { const last = new Date(y, m + n + 1, 0).getDate(); focus = new Date(y, m + n, Math.min(focus.getDate(), last)); draw(); $(`[data-step="${n}"]`, box).focus(); } }, icon(name));
      const body = el('tbody');
      for (let i = 0; i < lead + days; i += 7) {
        const row = el('tr');
        for (let j = 0; j < 7; j++) {
          const n = i + j - lead + 1, cell = el('td');
          if (n > 0 && n <= days) {
            const d = new Date(y, m, n), s = iso(d);
            cell.append(el('button', { type: 'button', 'data-day': s, 'data-today': s === now, 'aria-label': long(d), 'aria-pressed': String(s === value), disabled: off(s), tabindex: n === focus.getDate() ? 0 : -1 }, String(n)));
          }
          row.append(cell);
        }
        body.append(row);
      }
      const names = Array.from({ length: 7 }, (_, i) => { const d = new Date(2023, 0, 1 + first + i); return el('th', { scope: 'col', abbr: d.toLocaleDateString(lang, { weekday: 'long' }) }, d.toLocaleDateString(lang, { weekday: 'short' }).replace('.', '').slice(0, 3)); });
      box.replaceChildren(el('div', { class: 'ro-calendar-head' }, step('left', say('Mês anterior', 'Previous month'), -1), el('strong', { 'aria-live': 'polite' }, title[0].toUpperCase() + title.slice(1)), step('right', say('Próximo mês', 'Next month'), 1)),
        el('table', { 'aria-label': title }, el('thead', {}, el('tr', {}, ...names)), body), ...(field ? [field] : []));
      if (!$('td > button[tabindex="0"]:not(:disabled)', box)) $('td > button:not(:disabled)', box)?.setAttribute('tabindex', 0);
      if (grab) $(`[data-day="${iso(focus)}"]`, box)?.focus();
    };
    const write = tell => {
      if (field) field.value = value;
      if (value) box.dataset.value = value; else delete box.dataset.value;
      const by = box.closest('[popover]') && invoker(box.closest('[popover]')), out = by && $('span', by);
      if (out && value) { out.textContent = day(value).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' }); out.removeAttribute('data-empty'); }
      else if (out && tell === null) { out.textContent = empty; out.setAttribute('data-empty', ''); }
      if (value && box.closest('.ro-field[data-invalid]')) valid(by || box, true);
      if (tell) box.dispatchEvent(new CustomEvent('ro:date', { bubbles: true, detail: value }));
      return by;
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-day]');
      if (!b) return;
      value = b.dataset.day; focus = day(value); draw(true);
      const by = write(true);
      if (by) { box.closest('[popover]').hidePopover(); by.focus(); }
    });
    box.addEventListener('keydown', e => {
      if (!e.target.matches('[data-day]')) return;
      const go = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], d = new Date(focus);
      if (go) d.setDate(d.getDate() + go);
      else if (e.key === 'PageUp' || e.key === 'PageDown') d.setMonth(d.getMonth() + (e.key === 'PageUp' ? -1 : 1));
      else if (e.key === 'Home') d.setDate(d.getDate() - (d.getDay() - first + 7) % 7);
      else if (e.key === 'End') d.setDate(d.getDate() + 6 - (d.getDay() - first + 7) % 7);
      else return;
      e.preventDefault();
      if (!off(iso(d))) { focus = d; draw(true); }
    });
    draw();
    write(false);
    box.closest('form')?.addEventListener('reset', () => { value = start; focus = value ? day(value) : new Date(); draw(); write(null); });
  };

  /* ---------- Campo com sugestões · Field with suggestions ---------- */
  const combo = box => {
    const input = $('input', box), data = $('datalist', box), all = [...data.options].map(o => o.value);
    const list = el('ul', { class: 'ro-combo-list', role: 'listbox', popover: 'manual', 'aria-label': input.labels?.[0]?.textContent || input.getAttribute('aria-label') });
    const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const isOpen = () => list.matches(':popover-open');
    const close = () => { if (isOpen()) list.hidePopover(); input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
    const mark = li => { $$('li', list).forEach(x => x.setAttribute('aria-selected', x === li)); if (li) { input.setAttribute('aria-activedescendant', idOf(li)); li.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant'); };
    const open = every => {
      const q = every ? '' : flat(input.value.trim()), hits = all.filter(v => flat(v).includes(q));
      list.replaceChildren(...(hits.length ? hits.map(v => el('li', { role: 'option', 'aria-selected': 'false' }, v)) : [el('li', { role: 'option', 'aria-disabled': 'true', 'aria-selected': 'false' }, say('Nada parecido na lista', 'Nothing like that on the list'))]));
      if (!isOpen()) list.showPopover();
      list.style.width = `${input.offsetWidth}px`;
      place(list, input, { gap: 6 });
      input.setAttribute('aria-expanded', 'true');
    };
    const choose = li => { if (!li || li.hasAttribute('aria-disabled')) return; input.value = li.textContent; close(); input.dispatchEvent(new Event('change', { bubbles: true })); };
    input.removeAttribute('list');
    data.remove();
    box.append(list);
    set(input, { role: 'combobox', autocomplete: 'off', 'aria-expanded': 'false', 'aria-autocomplete': 'list', 'aria-controls': idOf(list) });
    input.addEventListener('input', () => open());
    input.addEventListener('click', () => { if (!isOpen()) open(true); });
    input.addEventListener('blur', close);
    input.addEventListener('keydown', e => {
      const now = $('[aria-selected="true"]', list);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen()) open(true); mark(now ? move($$('li:not([aria-disabled])', list), now, e.key, ['ArrowUp', 'ArrowDown']) : $(e.key === 'ArrowDown' ? 'li:not([aria-disabled])' : 'li:last-child:not([aria-disabled])', list)); }
      if (e.key === 'Enter' && isOpen() && now) { e.preventDefault(); choose(now); }
      if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); close(); }
    });
    list.addEventListener('pointerdown', e => e.preventDefault());
    list.addEventListener('click', e => choose(e.target.closest('li')));
    addEventListener('scroll', e => { if (isOpen() && e.target !== list) place(list, input, { gap: 6 }); }, { passive: true, capture: true });
  };

  /* ---------- Mapa de agentes · Agent map ---------- */
  const flow = box => {
    const lines = svg('svg', { 'aria-hidden': 'true' });
    box.prepend(lines);
    const draw = () => {
      const cols = $$(':scope > .ro-flow-col', box);
      box.toggleAttribute('data-vertical', box.clientWidth < cols.length * 190);
      const o = box.getBoundingClientRect(), down = box.hasAttribute('data-vertical');
      lines.replaceChildren(...$$('.ro-node[data-to]', box).flatMap(a => a.dataset.to.split(/\s+/).filter(Boolean).map(id => {
        const b = document.getElementById(id);
        if (!b) return svg('path', {});
        const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
        const [x1, y1, x2, y2] = down ? [p.left + p.width / 2, p.bottom, q.left + q.width / 2, q.top] : [p.right, p.top + p.height / 2, q.left, q.top + q.height / 2];
        const [ax, ay, bx, by] = [x1 - o.left, y1 - o.top, x2 - o.left, y2 - o.top], mid = down ? (ay + by) / 2 : (ax + bx) / 2;
        return svg('path', { d: down ? `M${ax} ${ay}C${ax} ${mid} ${bx} ${mid} ${bx} ${by}` : `M${ax} ${ay}C${mid} ${ay} ${mid} ${by} ${bx} ${by}`, 'data-on': b.dataset.state === 'running' });
      })));
    };
    new ResizeObserver(() => requestAnimationFrame(draw)).observe(box);
    new MutationObserver(draw).observe(box, { attributes: true, subtree: true, attributeFilter: ['data-state', 'data-to'] });
  };

  /* ---------- Cores do código · Code colours ---------- */
  const WORDS = 'const|let|var|function|return|if|else|for|while|of|in|new|class|extends|import|from|export|default|async|await|try|except|catch|finally|throw|raise|def|with|as|lambda|not|and|or|is|None|True|False|true|false|null|undefined|self|yield|pass|elif|this|typeof';
  const LANGS = {
    html: /(<!--[\s\S]*?-->)|(<\/?[\w-]+|\/?>)|([\w:@-]+)(?==)|("[^"]*"|'[^']*')/g,
    css: /(\/\*[\s\S]*?\*\/)|([.#]?[\w-]+(?=[^{};]*\{)|@[\w-]+)|(--[\w-]+|[\w-]+(?=\s*:))|("[^"]*"|'[^']*'|#[\da-f]{3,8}\b)|(-?\b\d[\d.]*(?:px|rem|em|%|s|ms|vw|vh)?)/gi,
    code: new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|#(?!\\w)[^\\n]*)|\\b(${WORDS})\\b|([A-Za-z_$][\\w$]*)(?=\\()|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|\\b(\\d[\\d._]*)\\b`, 'g'),
  };
  const KINDS = { html: 'ckas', css: 'ckasn', code: 'ckfsn' };
  const highlight = (code, kind = code.dataset.lang) => {
    const lang = LANGS[kind] ? kind : 'code', text = code.textContent, out = document.createDocumentFragment();
    let at = 0;
    for (const m of text.matchAll(LANGS[lang])) {
      const k = m.slice(1).findIndex(Boolean);
      if (k < 0) continue;
      out.append(text.slice(at, m.index), el('span', { class: `ro-hl-${KINDS[lang][k]}` }, m[0]));
      at = m.index + m[0].length;
    }
    out.append(text.slice(at));
    code.replaceChildren(out);
  };

  /* ---------- Gráficos · Charts  (leem a tabela / they read the table) ---------- */
  const number = s => {
    s = s.replace(/\u2212/g, '-').replace(/[^\d.,-]/g, '');
    if (/,\d{1,2}$/.test(s) || (pt() && /,/.test(s))) s = s.replace(/\./g, '').replace(',', '.');
    else if (pt() && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    else s = s.replace(/,/g, '');
    return parseFloat(s) || 0;
  };
  const fmt = (v, digits = 1) => v.toLocaleString(document.documentElement.lang || undefined, { maximumFractionDigits: digits });
  /* Escala redonda, sempre com o zero dentro · Round scale, always including zero */
  const nice = (lo, hi) => {
    if (lo === hi) return { step: 1, from: 0, to: 1 };
    const d = hi - lo, p = 10 ** Math.floor(Math.log10(d)), step = [.2, .25, .5, 1, 2, 2.5].map(k => k * p).find(k => d / k <= 4.5) || p;
    return { step, from: Math.floor(lo / step + 1e-9), to: Math.ceil(hi / step - 1e-9) };
  };
  const colour = i => `var(--ro-c${i + 1})`;
  const readTable = t => {
    const rows = [...t.rows].map(r => [...r.cells].map(c => c.textContent.trim()));
    const [head = [], ...body] = rows, names = head.slice(1), raw = body.map(r => names.map((_, i) => r[i + 1] || ''));
    return { names, labels: body.map(r => r[0]), series: names.map((_, i) => raw.map(r => number(r[i]))), raw };
  };
  const chart = fig => {
    const table = $('table', fig), type = fig.dataset.type || 'line', data = readTable(table);
    /* Sem dados: avisa, e desenha quando a tabela for preenchida e Rosalba.init() rodar · No data: says so, and draws once the table is filled and Rosalba.init() runs */
    $('.ro-chart-empty', fig)?.remove();
    table.hidden = !data.names.length || !data.labels.length;
    if (table.hidden) { table.before(el('p', { class: 'ro-chart-empty' }, say('Ainda não há dados para mostrar.', 'There is no data to show yet.'))); done.get(fig)?.delete('.ro-chart'); return; }
    const plot = el('div', { class: 'ro-chart-plot' }), tipBox = el('div', { class: 'ro-chart-tip', hidden: true });
    const share = type === 'donut', many = share ? data.labels : data.names;
    const parts = share ? data.series[0].map(v => Math.max(v, 0)) : [], total = parts.reduce((a, b) => a + b, 0), percent = i => `${total ? Math.round(parts[i] / total * 100) : 0}%`;
    if (share && data.series[0].some(v => v < 0)) console.warn('Rosalba: a rosca só aceita números positivos / donut charts only take positive numbers', fig);
    if (many.length > 4) console.warn('Rosalba: até 4 cores por gráfico / up to 4 colours per chart', fig);
    const legend = many.length > 1 ? el('ul', { class: 'ro-chart-legend', 'data-line': type === 'line' }, ...many.map((n, i) => el('li', { '--c': colour(i) }, n, share ? el('b', {}, percent(i)) : null))) : null;
    const wrap = el('div', { class: 'ro-table-wrap' });
    const more = el('details', {}, el('summary', {}, say('Ver os números', 'See the numbers')), wrap);
    table.before(...[legend, plot].filter(Boolean));
    table.classList.add('ro-table');
    fig.append(more);
    wrap.append(table);
    const cap = $('figcaption', fig)?.textContent || '';
    const show = (title, rows, x, y) => {
      tipBox.replaceChildren(el('small', {}, title), ...rows.map(([c, n, v]) => el('div', { '--c': c }, el('b', {}, v), n ? el('span', {}, n) : null)));
      tipBox.hidden = false;
      const W = plot.clientWidth, w = tipBox.offsetWidth, h = tipBox.offsetHeight;
      tipBox.style.transform = `translate(${clamp(x + 14 + w > W ? x - w - 14 : x + 14, 0, Math.max(0, W - w))}px, ${Math.max(-8, y - h - 6)}px)`;
    };
    const hide = () => { tipBox.hidden = true; };
    const mark = (node, title, rows, at) => { for (const ev of ['pointerenter', 'focus']) node.addEventListener(ev, () => show(title, rows(), ...at())); node.addEventListener('pointerleave', hide); node.addEventListener('blur', hide); set(node, { class: 'ro-chart-mark', tabindex: 0, role: 'img', 'aria-label': `${title}: ${rows().map(r => [r[1], r[2]].filter(Boolean).join(' ')).join(', ')}` }); return node; };
    const rowsAt = i => data.names.map((n, s) => [colour(s), data.names.length > 1 ? n : '', data.raw[i][s]]);

    const draw = () => {
      const W = plot.clientWidth;
      if (!W) return;
      plot.querySelector('svg')?.remove();
      hide();
      const flat = data.series.flat(), H = type === 'donut' ? 200 : type === 'bars' ? data.labels.length * 38 + 4 : 220;
      const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, height: H, role: 'group', 'aria-label': cap });
      plot.prepend(s);
      const text = (x, y, t, a = {}) => s.appendChild(svg('text', { x, y, ...a }, t));

      if (type === 'donut') {
        const R = 92, r = 66, cx = W / 2, cy = H / 2;
        const ring = `M${cx - R} ${cy}A${R} ${R} 0 1 1 ${cx + R} ${cy}A${R} ${R} 0 1 1 ${cx - R} ${cy}ZM${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`;
        let a0 = -Math.PI / 2;
        if (!total) s.append(svg('path', { d: ring, class: 'ro-chart-none' }));
        parts.forEach((v, i) => {
          if (!v) return;
          const turn = v / total * Math.PI * 2, a1 = a0 + turn, o = Math.min(1 / R, turn / 3), n = Math.min(1 / r, turn / 3), big = turn > Math.PI ? 1 : 0;
          const p = (rad, a) => `${cx + rad * Math.cos(a)} ${cy + rad * Math.sin(a)}`, mid = (a0 + a1) / 2;
          s.append(mark(svg('path', { fill: colour(i), d: v === total ? ring : `M${p(R, a0 + o)}A${R} ${R} 0 ${big} 1 ${p(R, a1 - o)}L${p(r, a1 - n)}A${r} ${r} 0 ${big} 0 ${p(r, a0 + n)}Z` }), data.labels[i], () => [[colour(i), percent(i), data.raw[i][0]]], () => [cx + 80 * Math.cos(mid), cy + 80 * Math.sin(mid)]));
          a0 = a1;
        });
        text(cx, cy + 2, fmt(total), { 'text-anchor': 'middle', class: 'ro-chart-strong', style: 'font-size:28px' });
        text(cx, cy + 24, data.names[0], { 'text-anchor': 'middle' });
        return;
      }

      const max = Math.max(...flat), lo = Math.min(0, ...flat), hi = Math.max(0, max);
      if (type === 'bars') {
        const names = data.labels.map((l, i) => text(0, i * 38 + 23, l)), left = Math.min(Math.max(...names.map(n => n.getComputedTextLength())) + 12, W * .45);
        const ends = data.raw.map(r => r[0]), right = Math.max(...ends.map(e => e.length)) * 8 + 10;
        const room = Math.max(W - left - right * (lo < 0 ? 2 : 1), 0), zero = left + (lo < 0 ? right - lo / (hi - lo) * room : 0);
        data.series[0].forEach((v, i) => {
          const w = Math.max(Math.abs(v) / (hi - lo || 1) * room, 2), y = i * 38 + 8, r = Math.min(4, w), d = v < 0 ? -1 : 1;
          s.append(mark(svg('path', { fill: colour(0), d: `M${zero} ${y}h${d * (w - r)}q${d * r} 0 ${d * r} ${r}v${20 - 2 * r}q0 ${r} ${-d * r} ${r}h${d * (r - w)}z` }), data.labels[i], () => rowsAt(i), () => [zero + d * w, y]));
          text(zero + d * (w + 7), y + 15, ends[i], { class: 'ro-chart-strong', 'text-anchor': v < 0 ? 'end' : 'start' });
        });
        s.append(svg('line', { x1: zero, x2: zero, y1: 0, y2: H, class: 'ro-chart-axis' }));
        return;
      }

      const { step, from, to } = nice(lo, hi), ticks = Array.from({ length: to - from + 1 }, (_, i) => (from + i) * step), digits = Math.max(1, 1 - Math.floor(Math.log10(step)));
      const left = Math.max(...ticks.map(t => fmt(t, digits).length)) * 7.6 + 10, base = H - 26, ceil = 12, right = type === 'line' ? 12 : 0;
      const y = v => base - (v / step - from) / (to - from) * (base - ceil), zero = y(0), n = data.labels.length;
      ticks.forEach(t => { s.append(svg('line', { x1: left, x2: W, y1: y(t), y2: y(t), class: t ? 'ro-chart-grid' : 'ro-chart-axis' })); text(left - 8, y(t) + 4, fmt(t, digits), { 'text-anchor': 'end' }); });
      const slot = (W - left - right) / (type === 'line' ? Math.max(n - 1, 1) : n), cx = i => left + (type === 'line' ? 8 + i * ((W - left - right - 8) / Math.max(n - 1, 1)) : slot * (i + .5));
      const every = Math.ceil(Math.max(...data.labels.map(l => l.length * 7.4 + 10)) / slot);
      data.labels.forEach((l, i) => { if ((n - 1 - i) % every === 0) text(cx(i), H - 6, l, { 'text-anchor': type === 'line' && i === 0 ? 'start' : type === 'line' && i === n - 1 ? 'end' : 'middle' }); });

      if (type === 'columns') {
        const k = data.names.length, w = Math.min(24, (slot * .72 - 2 * (k - 1)) / k);
        data.labels.forEach((l, i) => data.series.forEach((ser, j) => {
          const v = ser[i], x = cx(i) - (w * k + 2 * (k - 1)) / 2 + j * (w + 2), h = Math.max(Math.abs(zero - y(v)), 1), r = Math.min(4, h, w / 2), d = v < 0 ? -1 : 1;
          s.append(mark(svg('path', { fill: colour(j), d: `M${x} ${zero}v${d * (r - h)}q0 ${-d * r} ${r} ${-d * r}h${w - 2 * r}q${r} 0 ${r} ${d * r}v${d * (h - r)}z` }), l, () => [[colour(j), k > 1 ? data.names[j] : '', data.raw[i][j]]], () => [x + w, Math.min(y(v), zero)]));
        }));
        if (k === 1 && max > 0) { const i = data.series[0].indexOf(max); text(cx(i), y(max) - 6, data.raw[i][0], { 'text-anchor': 'middle', class: 'ro-chart-strong' }); }
        return;
      }

      data.series.forEach((ser, j) => {
        const pts = ser.map((v, i) => `${cx(i)} ${y(v)}`).join('L');
        if (data.series.length === 1) s.append(svg('path', { d: `M${cx(0)} ${zero}L${pts}L${cx(n - 1)} ${zero}Z`, fill: colour(j), opacity: .1 }));
        s.append(svg('path', { d: `M${pts}`, fill: 'none', stroke: colour(j), 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      });
      const dots = i => data.series.map((ser, j) => svg('circle', { cx: cx(i), cy: y(ser[i]), r: 5, fill: colour(j), stroke: 'var(--ro-surface)', 'stroke-width': 2 }));
      s.append(...dots(n - 1));
      const cross = svg('g', { visibility: 'hidden' });
      s.append(cross, svg('rect', { x: left, y: 0, width: Math.max(W - left, 0), height: base, fill: 'transparent' }));
      let at = n - 1;
      const point = i => { at = clamp(i, 0, n - 1); cross.replaceChildren(svg('line', { x1: cx(at), x2: cx(at), y1: ceil, y2: base, class: 'ro-chart-axis' }), ...dots(at)); cross.setAttribute('visibility', 'visible'); show(data.labels[at], rowsAt(at), cx(at), Math.min(...data.series.map(q => y(q[at])))); };
      const off = () => { cross.setAttribute('visibility', 'hidden'); hide(); };
      set(s, { tabindex: 0, 'aria-label': `${cap}. ${say('Use as setas para ver cada ponto.', 'Use the arrow keys to read each point.')}`, role: 'application' });
      s.addEventListener('pointermove', e => { const x = e.clientX - s.getBoundingClientRect().left; point(Math.round((x - cx(0)) / ((cx(n - 1) - cx(0)) / Math.max(n - 1, 1) || 1))); });
      s.addEventListener('pointerleave', off);
      s.addEventListener('focus', () => { if (s.matches(':focus-visible')) point(at); });
      s.addEventListener('blur', off);
      s.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); point(at + d); announce(`${data.labels[at]}: ${rowsAt(at).map(r => `${r[1]} ${r[2]}`).join(', ')}`); } });
    };
    plot.append(tipBox);
    let last = 0;
    new ResizeObserver(() => requestAnimationFrame(() => { if (plot.clientWidth !== last) { last = plot.clientWidth; draw(); } })).observe(plot);
  };
  const spark = node => {
    const v = node.dataset.roSpark.split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    if (!v.length) return;
    if (v.length < 2) v.push(v[0]);
    const lo = Math.min(...v), hi = Math.max(...v);
    const xy = v.map((n, i) => `${(i / (v.length - 1)) * 100} ${36 - ((n - lo) / (hi - lo || 1)) * 32}`);
    node.replaceChildren(
      svg('path', { d: `M${xy.join('L')}`, fill: 'none', stroke: 'var(--ro-line-strong)', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }),
      svg('path', { d: `M${xy.at(-1)}h.001`, stroke: 'var(--ro-accent)', 'stroke-width': 8, 'vector-effect': 'non-scaling-stroke', 'stroke-linecap': 'round' }));
    set(node, { viewBox: '0 0 100 40', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  };

  /* ---------- O que precisa de preparo · What needs setting up ---------- */
  const SETUP = {
    '[data-ro-tabs]': box => {
      const tabs = $$('[role="tab"]', box), panels = $$(':scope > [role="tabpanel"]', box);
      const pick = i => tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; if (panels[j]) panels[j].hidden = i !== j; });
      tabs.forEach((t, i) => { t.type = 'button'; if (panels[i]) { t.setAttribute('aria-controls', idOf(panels[i])); panels[i].setAttribute('aria-labelledby', idOf(t)); panels[i].tabIndex = 0; } t.addEventListener('click', () => pick(i)); });
      pick(Math.max(0, tabs.findIndex(t => t.getAttribute('aria-selected') === 'true')));
    },
    '.ro-table th[data-ro-sort]': th => {
      const btn = el('button', { type: 'button' }, ...th.childNodes);
      th.append(btn);
      btn.addEventListener('click', () => {
        const up = th.getAttribute('aria-sort') !== 'ascending', body = th.closest('table').tBodies[0], i = th.cellIndex, num = th.dataset.roSort === 'number';
        for (const o of th.parentElement.cells) if (o !== th) o.removeAttribute('aria-sort');
        th.setAttribute('aria-sort', up ? 'ascending' : 'descending');
        const val = r => r.cells[i].dataset.value ?? r.cells[i].textContent.trim();
        body.append(...[...body.rows].sort((a, b) => (num ? number(val(a)) - number(val(b)) : val(a).localeCompare(val(b), document.documentElement.lang || undefined, { numeric: true })) * (up ? 1 : -1)));
      });
    },
    '.ro-slider': fill,
    '.ro-field textarea[maxlength], .ro-field input[maxlength]': count,
    'input[data-ro-indeterminate]': i => { i.indeterminate = true; },
    '.ro-code code': code => { if (code.closest('.ro-diff')) $$(':scope > span', code).forEach(line => highlight(line, code.dataset.lang)); else highlight(code); const pre = code.closest('pre'); if (pre) { pre.tabIndex = 0; pre.setAttribute('role', 'region'); pre.setAttribute('aria-label', $('figcaption', pre.closest('.ro-code'))?.textContent.trim() || say('Código', 'Code')); } },
    '.ro-table-wrap': w => { w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', $('caption', w)?.textContent || say('Tabela', 'Table')); },
    '.ro-chart': chart,
    'svg[data-ro-spark]': spark,
    '.ro-carousel-track': t => { t.tabIndex = 0; },
    '[popovertarget]': b => { const box = document.getElementById(b.getAttribute('popovertarget')); if (box?.matches('.ro-menu, .ro-popover')) b.setAttribute('aria-expanded', 'false'); },
    /* O aviso do navegador só sai de cena quando este arquivo carrega · The browser's own checks only step aside once this file loads */
    'form[data-ro-validate]': f => { f.noValidate = true; },
    '[data-ro-calendar]': calendar,
    /* Pergunta em h3 e resposta logo abaixo viram uma sanfona · A question in h3 with its answer below becomes an accordion */
    '.ro-accordion': box => {
      for (const h of $$(':scope > h3', box)) {
        const d = el('details', { name: idOf(box) }, el('summary'));
        while (h.nextElementSibling && !h.nextElementSibling.matches('h3, details')) d.append(h.nextElementSibling);
        h.before(d);
        d.firstChild.append(h);
      }
    },
    '[data-ro-combo]': combo,
    '[data-ro-flow]': flow,
    '[data-ro-cart]': total,
    '.ro-board': b => { tally(b); $$('.ro-task', b).forEach(t => { t.draggable = true; }); },
    '.ro-consent[id]': b => { if (store.get(`ro-consent-${b.id}`)) b.hidden = true; },
    '[data-ro-tags]': box => {
      const input = $('input', box), name = box.dataset.roTags;
      const add = text => {
        text = text.trim().replace(/,$/, '');
        if (!text || $$('.ro-chip', box).some(c => c.dataset.tag === text)) return;
        input.before(el('span', { class: 'ro-chip', 'data-tag': text }, text, name ? el('input', { type: 'hidden', name, value: text }) : null,
          el('button', { type: 'button', 'aria-label': `${say('Remover', 'Remove')} ${text}`, onclick: e => { e.currentTarget.parentElement.remove(); input.focus(); } }, icon('x'))));
      };
      (input.value || '').split(',').forEach(add);
      input.value = '';
      input.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ',') && !e.isComposing) { e.preventDefault(); add(input.value); input.value = ''; }
        if (e.key === 'Backspace' && !input.value) $$('.ro-chip', box).at(-1)?.remove();
      });
      input.addEventListener('blur', () => { add(input.value); input.value = ''; });
      box.addEventListener('click', e => { if (e.target === box) input.focus(); });
    },
    '.ro-command': d => {
      const input = $('input', d), list = $('.ro-command-list', d), none = $('.ro-command-none', d);
      const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const items = () => $$(':scope > :is(a, button)', list), seen = () => items().filter(i => !i.hidden);
      const pick = it => { items().forEach(i => i.setAttribute('aria-selected', i === it)); if (it) { input.setAttribute('aria-activedescendant', idOf(it)); it.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant'); };
      const filter = () => {
        const words = flat(input.value).split(/\s+/).filter(Boolean);
        items().forEach(i => { const t = flat(`${i.textContent} ${i.dataset.keywords || ''}`); i.hidden = !words.every(w => t.includes(w)); });
        $$(':scope > p', list).forEach(p => { let n = p.nextElementSibling, any = false; while (n && n.tagName !== 'P') { any ||= !n.hidden && !n.matches('.ro-command-none'); n = n.nextElementSibling; } p.hidden = !any; });
        if (none) none.hidden = seen().length > 0;
        pick(seen()[0]);
      };
      set(input, { role: 'combobox', 'aria-expanded': 'true', 'aria-controls': idOf(list), autocomplete: 'off', spellcheck: 'false' });
      set(list, { role: 'listbox', 'aria-label': input.getAttribute('aria-label') || input.placeholder });
      items().forEach(i => { i.setAttribute('role', 'option'); i.tabIndex = -1; });
      input.addEventListener('input', filter);
      input.addEventListener('keydown', e => {
        const now = $('[aria-selected="true"]', list), to = move(seen(), now, e.key, ['ArrowUp', 'ArrowDown']);
        if (to && e.key !== 'Home' && e.key !== 'End') { e.preventDefault(); pick(to); }
        if (e.key === 'Enter') { e.preventDefault(); now?.click(); }
      });
      list.addEventListener('pointermove', e => { const i = e.target.closest('[role="option"]'); if (i && i.getAttribute('aria-selected') !== 'true') pick(i); });
      list.addEventListener('click', e => { if (e.target.closest('[role="option"]')) d.close(); });
      new MutationObserver(() => { if (d.open) { input.value = ''; filter(); input.focus(); } }).observe(d, { attributes: true, attributeFilter: ['open'] });
      filter();
    },
  };
  const done = new WeakMap();
  const init = (root = document) => {
    for (const [sel, fn] of Object.entries(SETUP)) {
      for (const node of [...(root.matches?.(sel) ? [root] : []), ...$$(sel, root)]) {
        const had = done.get(node) || new Set();
        if (had.has(sel)) continue;
        done.set(node, had.add(sel));
        try { fn(node); } catch (err) { console.error('Rosalba:', sel, err); }
      }
    }
  };

  const saved = store.get('ro-theme');
  if (saved && !document.documentElement.hasAttribute('data-theme-fixed')) document.documentElement.dataset.theme = saved;
  globalThis.Rosalba = { version: '0.3.0', init, toast, confirm, copy, stream, highlight, theme };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => init()) : init();
})();
