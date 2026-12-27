/* Só para a prévia do site: acompanha o tema e mostra o botão de voltar. Pode apagar.
   Only for the site's preview: follows the theme and shows the back button. Safe to delete. */
{
  const root = document.documentElement, [theme, opened] = location.hash.slice(1).split('-');
  let worn = [];
  const setTheme = t => { if (t === 'light' || t === 'dark') root.dataset.theme = t; };
  const wear = vars => {
    worn.forEach(k => root.style.removeProperty(k));
    worn = Object.keys(vars || {});
    worn.forEach(k => root.style.setProperty(k, vars[k]));
  };
  document.head.append(Object.assign(document.createElement('style'), { textContent: 'img { filter: hue-rotate(var(--s-turn, 0deg)) saturate(var(--s-sat, 1)); }' }));
  setTheme(theme);
  try { wear(JSON.parse(localStorage.getItem('ro-vars'))); } catch { /* sem armazenamento / no storage */ }
  addEventListener('message', e => { if (e.source !== parent || !e.data?.theme) return; setTheme(e.data.theme); wear(e.data.vars); });
  if (opened) {
    const back = document.createElement('a');
    back.className = 'ro-btn ro-btn-primary ro-btn-sm';
    back.href = '../../index.html#exemplos';
    back.style.cssText = 'position:fixed;left:1rem;bottom:1rem;z-index:9;box-shadow:var(--ro-shadow)';
    back.textContent = root.lang === 'en' ? 'Back to the components' : 'Voltar aos componentes';
    document.body.append(back);
  }
  document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });
}
