/* Gera, em português e em inglês, as páginas de exemplo e o guia para IA.
   Builds the example pages and the AI guide, in Portuguese and in English.

   Uso · Usage:  node tools/build.js */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), at = (...p) => path.join(root, ...p);
const read = f => fs.readFileSync(f, 'utf8');
const write = (f, text) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); console.log(path.relative(root, f), `${(text.length / 1024).toFixed(1)} KB`); };
const speak = (text, en) => text.replace(/\{\{([^|{}]*)\|([^{}]*)\}\}/g, (_, pt, e) => (en ? e : pt));

const [CATALOG, ICONS] = new Function(`${read(at('site/catalog.js'))};return [CATALOG, ICONS]`)();
const css = read(at('rosalba.css'));
const icons = [...css.matchAll(/^\.ro-i-([\w-]+) \{/gm)].map(m => m[1]);
if (icons.join() !== ICONS.join()) throw new Error('A lista ICONS de site/catalog.js não bate com o rosalba.css · ICONS in site/catalog.js does not match rosalba.css');
const guides = {};

for (const lang of ['pt', 'en']) {
  const en = lang === 'en', say = (pt, e) => (en ? e : pt);

  for (const page of fs.readdirSync(at('tools/examples')).filter(f => f.endsWith('.html'))) write(at('examples', lang, page), speak(read(at('tools/examples', page)), en));

  const count = CATALOG.slice(1).reduce((n, g) => n + g.items.length, 0);
  const pieces = CATALOG.flatMap(g => [
    `## ${say(g.pt, g.en)}\n\n${say(...g.about)}\n`,
    ...g.items.map(item => {
      const i = { ...item, ...item.ai };
      const code = speak(i.html, en).trim().replace(/(src|href)="site\/[^"]+"/g, `$1="${say('sua-imagem.webp', 'your-image.webp')}"`);
      return `### ${say(i.pt, i.en)}\n\n${say(...i.d)}\n\n\`\`\`${i.lang || 'html'}\n${code}\n\`\`\`\n${i.js ? `\n\`\`\`js\n${speak(i.js, en).trim()}\n\`\`\`\n` : ''}`;
    }),
  ]).join('\n');
  const skill = read(at('tools/ai', `${lang}.md`)).replace('%ICONS%', icons.map(i => `\`${i}\``).join(', ')).replace('%COUNT%', count);
  const list = `# ${say('Peças da Rosalba', 'Rosalba components')}\n\n${say('Copie o HTML daqui. Troque os textos, os `id` e os `name`; mantenha as classes, os `aria-` e os `data-ro-`.', 'Copy the HTML from here. Change the copy, the `id`s and the `name`s; keep the classes, the `aria-` and the `data-ro-` attributes.')}\n\n${pieces}`;
  /* A pasta precisa ter o nome da skill · The folder must be named after the skill */
  write(at('ai', lang, 'rosalba', 'SKILL.md'), skill);
  write(at('ai', lang, 'rosalba', 'components.md'), list);
  guides[lang] = `${skill.replace(/^---[\s\S]*?---\n+/, '')}\n\n${list}`;
}
write(at('site/guide.js'), `/* Gerado por tools/build.js · Built by tools/build.js */\nconst GUIDE = ${JSON.stringify(guides)};\n`);
