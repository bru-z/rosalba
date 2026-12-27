/* Lista de componentes do site. Textos em {{português|inglês}}.
   The site's component list. Copy is written as {{Portuguese|English}}. */
const CATALOG = [
{ id: 'base', pt: 'Base', en: 'Foundations', about: ['As cores, letras e medidas que todas as peças usam. Mudou aqui, mudou em tudo.', 'The colours, type and measures every piece uses. Change them here and everything follows.'], items: [
  { id: 'cores', pt: 'Cores', en: 'Colours', d: ['Cada cor tem uma versão para o tema escuro e outra para o claro. Use a variável, nunca o código da cor: assim, quando você troca a cor do kit, todas as peças mudam juntas.', 'Each colour has a dark and a light version. Use the variable, never the raw colour code: that way, when you change the kit\'s colour, every piece changes with it.'], colours: true, lang: 'css', html: `
:root {
  --ro-accent: light-dark(#b83464, #f9a1a9);
  --ro-on-accent: light-dark(#ffffff, #2a1628);
}` },
  { id: 'tipografia', pt: 'Tipografia', en: 'Typography', d: ['Bodoni em itálico para títulos, Instrument Sans para ler e JetBrains Mono para código.', 'Bodoni italic for titles, Instrument Sans for reading and JetBrains Mono for code.'], html: `
<div class="ro-stack">
  <h1 class="ro-display">{{Feito à mão|Made by hand}}</h1>
  <h2 class="ro-title">{{Título de seção|Section title}}</h2>
  <h3 class="ro-heading">{{Título de cartão|Card title}}</h3>
  <p class="ro-lead">{{Um parágrafo de abertura, maior e mais claro, para apresentar a página.|An opening paragraph, larger and softer, to introduce the page.}}</p>
  <p class="ro-text">{{Texto comum, com um|Body text, with a}} <a class="ro-link" href="#tipografia">link</a>, {{um|some}} <code class="ro-mark">npm run dev</code> {{e uma tecla|and a key}} <kbd class="ro-kbd">Ctrl</kbd> <kbd class="ro-kbd">K</kbd>.</p>
</div>` },
  { id: 'icones', pt: 'Ícones', en: 'Icons', d: ['Desenhados para o kit. Seguem o tamanho e a cor do texto. Clique em um para copiar.', 'Drawn for this kit. They follow the text size and colour. Click one to copy it.'], icons: true, html: `
<i class="ro-i ro-i-heart" aria-hidden="true"></i>` },
  { id: 'layout', pt: 'Espaços', en: 'Layout', d: ['Quatro classes para alinhar qualquer coisa. O espaço muda com a variável --gap.', 'Four classes to line anything up. Set the spacing with --gap.'], html: `
<div class="ro-grid" style="--min: 9rem">
  <div class="ro-card">ro-grid</div>
  <div class="ro-card">ro-grid</div>
  <div class="ro-card">ro-grid</div>
</div>
<div class="ro-row ro-row-between" style="margin-top: 1rem">
  <span class="ro-badge">ro-row</span>
  <span class="ro-badge">ro-row-between</span>
</div>` },
] },

{ id: 'acoes', pt: 'Ações', en: 'Actions', about: ['Tudo o que a pessoa aperta. Ao passar o mouse, a linha dupla aparece: é a assinatura do kit.', 'Everything people press. On hover a second line appears: that is the signature of this kit.'], items: [
  { id: 'botao', pt: 'Botão', en: 'Button', d: ['Um principal por tela. Os outros ficam mais discretos.', 'One primary per screen. The others stay quieter.'], html: `
<div class="ro-row">
  <button class="ro-btn ro-btn-primary">{{Criar projeto|Create project}}</button>
  <button class="ro-btn">{{Ver exemplo|See example}}</button>
  <button class="ro-btn ro-btn-soft">{{Salvar rascunho|Save draft}}</button>
  <button class="ro-btn ro-btn-ghost">{{Cancelar|Cancel}}</button>
  <button class="ro-btn ro-btn-danger">{{Excluir|Delete}}</button>
</div>` },
  { id: 'botao-tamanhos', pt: 'Tamanhos e estados', en: 'Sizes and states', d: ['Três tamanhos, com ícone, desligado e carregando.', 'Three sizes, with an icon, disabled and loading.'], html: `
<div class="ro-row">
  <button class="ro-btn ro-btn-primary ro-btn-sm">{{Pequeno|Small}}</button>
  <button class="ro-btn ro-btn-primary">{{Médio|Medium}}</button>
  <button class="ro-btn ro-btn-primary ro-btn-lg">{{Grande|Large}}</button>
</div>
<div class="ro-row" style="margin-top: 1rem">
  <button class="ro-btn"><i class="ro-i ro-i-download" aria-hidden="true"></i> {{Baixar|Download}}</button>
  <button class="ro-btn" disabled>{{Desligado|Disabled}}</button>
  <button class="ro-btn ro-btn-primary" aria-busy="true">{{Salvando|Saving}}</button>
</div>` },
  { id: 'botao-icone', pt: 'Botão de ícone', en: 'Icon button', d: ['Sempre com aria-label, para quem usa leitor de tela saber o que ele faz.', 'Always with an aria-label, so screen reader users know what it does.'], html: `
<div class="ro-row">
  <button class="ro-btn ro-btn-icon ro-btn-primary" aria-label="{{Novo|New}}" data-ro-tip="{{Novo|New}}"><i class="ro-i ro-i-plus"></i></button>
  <button class="ro-btn ro-btn-icon" aria-label="{{Editar|Edit}}" data-ro-tip="{{Editar|Edit}}"><i class="ro-i ro-i-edit"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="{{Avisos|Notifications}}" data-ro-tip="{{Avisos|Notifications}}"><i class="ro-i ro-i-bell"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="{{Trocar o tema|Switch theme}}" data-ro-tip="{{Trocar o tema|Switch theme}}" data-ro-theme><i class="ro-i ro-i-moon"></i></button>
</div>` },
  { id: 'botao-grupo', pt: 'Grupo de botões', en: 'Button group', d: ['Para ações irmãs, que mexem na mesma coisa.', 'For sibling actions that work on the same thing.'], html: `
<div class="ro-btn-group" role="group" aria-label="{{Editar o item|Edit the item}}">
  <button class="ro-btn"><i class="ro-i ro-i-edit" aria-hidden="true"></i> {{Editar|Edit}}</button>
  <button class="ro-btn"><i class="ro-i ro-i-copy" aria-hidden="true"></i> {{Duplicar|Duplicate}}</button>
  <button class="ro-btn"><i class="ro-i ro-i-trash" aria-hidden="true"></i> {{Excluir|Delete}}</button>
</div>` },
  { id: 'curtir', pt: 'Curtir', en: 'Like', d: ['O coração enche ao clicar e o número acompanha.', 'The heart fills on click and the count follows.'], html: `
<button class="ro-like" aria-pressed="false" data-ro-toggle>
  <i class="ro-i ro-i-heart" aria-hidden="true"></i>
  <span class="ro-sr">{{Curtir|Like}}</span> <span data-count>128</span>
</button>` },
  { id: 'copiar', pt: 'Copiar', en: 'Copy', d: ['Copia um texto fixo ou o que estiver em outro elemento, com data-ro-copy="#id".', 'Copies fixed text or whatever is in another element, with data-ro-copy="#id".'], html: `
<div class="ro-input-group" style="max-width: 24rem">
  <input class="ro-input" id="link-copia" value="https://github.com/bru-z" readonly aria-label="{{Endereço|Address}}">
  <button class="ro-btn ro-btn-icon ro-btn-sm" data-ro-copy="#link-copia" aria-label="{{Copiar endereço|Copy address}}"><i class="ro-i ro-i-copy"></i></button>
</div>` },
] },

{ id: 'formularios', pt: 'Formulários', en: 'Forms', about: ['Campos de verdade do navegador, só mais bonitos. Funcionam com o teclado e no celular.', 'Real browser fields, just prettier. They work with a keyboard and on phones.'], items: [
  { id: 'campo', pt: 'Campo de texto', en: 'Text field', d: ['Com nome, ajuda e ícone. O nome fica sempre visível.', 'With a label, help text and an icon. The label is always visible.'], html: `
<div class="ro-stack" style="max-width: 24rem">
  <div class="ro-field">
    <label for="nome">{{Nome|Name}}</label>
    <input class="ro-input" id="nome" autocomplete="name">
  </div>
  <div class="ro-field">
    <label for="email">E-mail</label>
    <div class="ro-input-group">
      <i class="ro-i ro-i-mail" aria-hidden="true"></i>
      <input class="ro-input" id="email" type="email" placeholder="{{voce@exemplo.com|you@example.com}}" aria-describedby="email-ajuda">
    </div>
    <p class="ro-help" id="email-ajuda">{{Só para enviar o recibo.|Only used to send your receipt.}}</p>
  </div>
</div>` },
  { id: 'validacao', pt: 'Validação', en: 'Validation', d: ['Coloque data-ro-validate no formulário. O erro aparece ao enviar e some quando a pessoa corrige.', 'Add data-ro-validate to the form. Errors show on submit and clear as people fix them.'], html: `
<form class="ro-stack" data-ro-validate novalidate style="max-width: 24rem">
  <div class="ro-field">
    <label for="v-email">E-mail</label>
    <input class="ro-input" id="v-email" type="email" required>
    <p class="ro-error">{{Escreva um e-mail completo, como nome@site.com.|Enter a full email address, like name@site.com.}}</p>
  </div>
  <div class="ro-field">
    <label for="v-site">{{Endereço do site|Website address}}</label>
    <input class="ro-input" id="v-site" type="url" required>
    <p class="ro-error">{{O endereço precisa começar com https://.|The address must start with https://.}}</p>
  </div>
  <button class="ro-btn ro-btn-primary">{{Enviar|Send}}</button>
</form>`, noSubmit: true },
  { id: 'texto-longo', pt: 'Texto longo', en: 'Text area', d: ['Cresce enquanto a pessoa escreve e conta as letras.', 'Grows as people type and counts the characters.'], html: `
<div class="ro-field" style="max-width: 28rem">
  <label for="recado">{{Recado|Message}}</label>
  <textarea class="ro-input" id="recado" maxlength="240">{{Oi! Queria um site para o meu ateliê de flores.|Hi! I would like a website for my flower studio.}}</textarea>
  <span class="ro-counter" aria-hidden="true"></span>
</div>` },
  { id: 'selecao', pt: 'Seleção', en: 'Select', d: ['A lista do próprio navegador, que abre do jeito certo no celular.', "The browser's own list, so it opens the right way on phones."], html: `
<div class="ro-field" style="max-width: 20rem">
  <label for="tipo">{{Tipo de projeto|Project type}}</label>
  <div class="ro-select">
    <select class="ro-input" id="tipo">
      <option>Site</option>
      <option>{{Sistema|Web app}}</option>
      <option>{{Agente de IA|AI agent}}</option>
      <option>{{Painel de dados|Data dashboard}}</option>
    </select>
  </div>
</div>` },
  { id: 'caixa', pt: 'Caixa de seleção', en: 'Checkbox', d: ['Para marcar quantas quiser. A do meio está em “algumas”.', 'Tick as many as you like. The middle one shows the “some” state.'], html: `
<fieldset class="ro-field">
  <legend>{{O que incluir|What to include}}</legend>
  <label class="ro-check"><input type="checkbox" checked> {{Versão para celular|Mobile version}}</label>
  <label class="ro-check"><input type="checkbox" data-ro-indeterminate> {{Páginas internas|Inner pages}}</label>
  <label class="ro-check"><input type="checkbox"> {{Versão em inglês|English version}}</label>
  <label class="ro-check"><input type="checkbox" disabled> {{Loja, em breve|Shop, coming soon}}</label>
</fieldset>` },
  { id: 'opcao', pt: 'Opção única', en: 'Radio', d: ['Só uma por vez, marcada com um coração pequeno.', 'One at a time, marked with a small heart.'], html: `
<fieldset class="ro-field">
  <legend>{{Prazo|Timeline}}</legend>
  <label class="ro-check"><input type="radio" name="prazo" checked> {{Este mês|This month}}</label>
  <label class="ro-check"><input type="radio" name="prazo"> {{Nos próximos três meses|In the next three months}}</label>
  <label class="ro-check"><input type="radio" name="prazo"> {{Sem pressa|No rush}}</label>
</fieldset>` },
  { id: 'chave', pt: 'Chave', en: 'Switch', d: ['Liga e desliga na hora, sem botão de salvar.', 'Turns on and off right away, with no save button.'], html: `
<div style="max-width: 24rem">
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch" checked> {{Avisar por e-mail|Email me}}</label>
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch"> {{Modo silencioso|Quiet mode}}</label>
</div>` },
  { id: 'escolha', pt: 'Cartões de escolha', en: 'Choice cards', d: ['Quando cada opção precisa de uma explicação curta.', 'When each option needs a short explanation.'], html: `
<div class="ro-choices" role="radiogroup" aria-label="{{Modo de resposta|Answer mode}}">
  <label class="ro-choice"><input type="radio" name="modo" checked><strong>{{Rápido|Fast}}</strong><span>{{Respostas curtas para o dia a dia.|Short answers for everyday use.}}</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>{{Equilibrado|Balanced}}</strong><span>{{Pensa um pouco antes de responder.|Thinks a little before answering.}}</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>{{Profundo|Deep}}</strong><span>{{Para problemas longos e difíceis.|For long, hard problems.}}</span></label>
</div>` },
  { id: 'segmentado', pt: 'Controle segmentado', en: 'Segmented control', d: ['Troca a visão de uma tela, entre duas e quatro opções.', 'Switches the view of a screen, between two and four options.'], html: `
<div class="ro-segmented" role="radiogroup" aria-label="{{Período|Period}}">
  <label><input type="radio" name="periodo"> {{Semana|Week}}</label>
  <label><input type="radio" name="periodo" checked> {{Mês|Month}}</label>
  <label><input type="radio" name="periodo"> {{Ano|Year}}</label>
</div>` },
  { id: 'deslizante', pt: 'Controle deslizante', en: 'Slider', d: ['Para valores aproximados. O número acompanha.', 'For approximate values. The number follows along.'], html: `
<div class="ro-field" style="max-width: 24rem">
  <div class="ro-row ro-row-between">
    <label class="ro-label" for="criatividade">{{Criatividade|Creativity}}</label>
    <output for="criatividade" data-suffix="%">70%</output>
  </div>
  <input class="ro-slider" id="criatividade" type="range" value="70">
</div>` },
  { id: 'quantidade', pt: 'Quantidade', en: 'Number stepper', d: ['Respeita o mínimo e o máximo do campo.', "Respects the field's minimum and maximum."], html: `
<div class="ro-stepper">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="{{Diminuir|Decrease}}"><i class="ro-i ro-i-minus"></i></button>
  <input type="number" value="3" min="1" max="12" aria-label="{{Quantidade|Quantity}}">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="{{Aumentar|Increase}}"><i class="ro-i ro-i-plus"></i></button>
</div>` },
  { id: 'busca', pt: 'Busca', en: 'Search', d: ['Com a dica do atalho no canto.', 'With the shortcut hinted in the corner.'], html: `
<form class="ro-input-group" role="search" style="max-width: 24rem">
  <i class="ro-i ro-i-search" aria-hidden="true"></i>
  <input class="ro-input" type="search" placeholder="{{Buscar projetos|Search projects}}" aria-label="{{Buscar projetos|Search projects}}">
  <kbd class="ro-kbd" aria-hidden="true">/</kbd>
</form>`, noSubmit: true },
  { id: 'senha', pt: 'Senha', en: 'Password', d: ['O olho mostra e esconde o que foi digitado.', 'The eye shows and hides what was typed.'], html: `
<div class="ro-field" style="max-width: 24rem">
  <label for="senha-1">{{Senha|Password}}</label>
  <div class="ro-input-group">
    <input class="ro-input" id="senha-1" type="password" autocomplete="new-password">
    <button class="ro-btn ro-btn-icon ro-btn-sm" type="button" data-ro-password aria-pressed="false" aria-label="{{Mostrar a senha|Show password}}"><i class="ro-i ro-i-eye"></i></button>
  </div>
  <p class="ro-help">{{Pelo menos 12 letras, números ou sinais.|At least 12 letters, numbers or symbols.}}</p>
</div>` },
  { id: 'codigo-acesso', pt: 'Código de acesso', en: 'One-time code', d: ['Um campo só, desenhado como seis. Aceita colar e o preenchimento automático do celular.', 'One single field drawn as six. It accepts paste and phone autofill.'], html: `
<div class="ro-field">
  <label for="codigo">{{Código de 6 números|6-digit code}}</label>
  <input class="ro-otp" id="codigo" inputmode="numeric" maxlength="6" autocomplete="one-time-code">
</div>` },
  { id: 'calendario', pt: 'Calendário', en: 'Calendar', d: ['As setas andam pelos dias e Page Up e Page Down trocam o mês. data-min e data-max limitam as datas, e data-min="today" tira os dias que já passaram.', 'Arrow keys walk through the days, Page Up and Page Down change the month. data-min and data-max limit the dates, and data-min="today" removes days gone by.'], html: `
<div class="ro-calendar" data-ro-calendar data-name="visita" data-value="2027-03-14" data-min="2027-03-02"></div>` },
  { id: 'data', pt: 'Campo de data', en: 'Date field', d: ['O calendário dentro de um balão. A data escolhida vai para o campo e para o formulário. Com data-required, o dia vira obrigatório.', 'The calendar inside a popover. The chosen date goes to the field and to the form. With data-required, a day has to be picked.'], html: `
<div class="ro-field" style="max-width: 20rem">
  <span class="ro-label" id="data-nome">{{Dia da visita|Visit date}}</span>
  <button class="ro-input ro-date" type="button" popovertarget="data-1" aria-labelledby="data-nome data-valor">
    <span id="data-valor" data-empty>{{Escolha um dia|Pick a day}}</span> <i class="ro-i ro-i-calendar" aria-hidden="true"></i>
  </button>
  <div class="ro-popover" id="data-1" popover>
    <div class="ro-calendar" data-ro-calendar data-name="visita"></div>
  </div>
</div>` },
  { id: 'sugestoes-campo', pt: 'Campo com sugestões', en: 'Autocomplete', d: ['Filtra enquanto a pessoa escreve, mesmo sem acento. Usa o datalist do próprio HTML.', 'Filters as people type, accents or not. It builds on the native datalist.'], html: `
<div class="ro-field" style="max-width: 20rem">
  <label for="cidade">{{Cidade|City}}</label>
  <div class="ro-combo" data-ro-combo>
    <input class="ro-input" id="cidade" list="cidades" placeholder="{{Escreva ou escolha|Type or choose}}">
    <datalist id="cidades">
      <option value="{{Atenas|Athens}}"></option>
      <option value="{{Florença|Florence}}"></option>
      <option value="Lisboa"></option>
      <option value="{{Roma|Rome}}"></option>
      <option value="São Paulo"></option>
      <option value="{{Veneza|Venice}}"></option>
    </datalist>
  </div>
</div>` },
  { id: 'amostras', pt: 'Escolha de cor', en: 'Colour picker', d: ['Diga o nome de cada cor em aria-label, para quem não vê a cor.', 'Name each colour in aria-label, for people who cannot see it.'], html: `
<fieldset class="ro-swatches">
  <legend>{{Acabamento|Finish}}</legend>
  <label style="--c: #f2a3b0"><input type="radio" name="cor" aria-label="{{Rosa|Pink}}" checked></label>
  <label style="--c: #f3efec"><input type="radio" name="cor" aria-label="{{Gesso|Plaster}}"></label>
  <label style="--c: #4a2b46"><input type="radio" name="cor" aria-label="{{Ameixa|Plum}}"></label>
  <label style="--c: #b58a4c"><input type="radio" name="cor" aria-label="{{Bronze|Bronze}}"></label>
</fieldset>` },
  { id: 'nota', pt: 'Nota em corações', en: 'Heart rating', d: ['De um a cinco. Funciona com as setas do teclado.', 'From one to five. Works with the arrow keys.'], html: `
<fieldset class="ro-rating">
  <legend>{{O que achou?|How was it?}}</legend>
  <label><input type="radio" name="nota" value="1" aria-label="{{1 coração|1 heart}}"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="2" aria-label="{{2 corações|2 hearts}}"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="3" aria-label="{{3 corações|3 hearts}}"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="4" aria-label="{{4 corações|4 hearts}}" checked><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="5" aria-label="{{5 corações|5 hearts}}"><i class="ro-i ro-i-heart"></i></label>
</fieldset>` },
  { id: 'arquivo', pt: 'Enviar arquivo', en: 'File drop', d: ['Clique ou arraste. O nome do arquivo aparece embaixo.', 'Click or drag. The file name shows up below.'], html: `
<label class="ro-drop">
  <input type="file" multiple>
  <i class="ro-i ro-i-upload" aria-hidden="true"></i>
  <strong>{{Solte os arquivos aqui|Drop your files here}}</strong>
  <span>{{ou clique para escolher, até 10 MB cada|or click to choose, up to 10 MB each}}</span>
</label>` },
  { id: 'palavras', pt: 'Campo de etiquetas', en: 'Tag input', d: ['Enter ou vírgula cria uma etiqueta. Apagar no campo vazio remove a última.', 'Enter or comma adds a tag. Backspace in the empty field removes the last one.'], html: `
<div class="ro-field" style="max-width: 28rem">
  <label for="assuntos">{{Assuntos|Topics}}</label>
  <div class="ro-tags" data-ro-tags="assuntos">
    <input id="assuntos" value="{{arte, história, código|art, history, code}}" placeholder="{{Escreva e aperte Enter|Type and press Enter}}">
  </div>
</div>` },
] },

{ id: 'exibicao', pt: 'Exibição', en: 'Display', about: ['Peças para mostrar conteúdo: cartões, listas, código, textos que abrem e fecham.', 'Pieces that present content: cards, lists, code, text that opens and closes.'], items: [
  { id: 'cartao', pt: 'Cartão', en: 'Card', d: ['Com ro-card-link, o cartão inteiro vira clicável sem perder a acessibilidade.', 'With ro-card-link the whole card becomes clickable and stays accessible.'], html: `
<div class="ro-grid">
  <article class="ro-card ro-card-link">
    <h3 class="ro-heading"><a href="#cartao">{{Jornal pessoal|Personal newspaper}}</a></h3>
    <p>{{Uma edição por dia, escrita por IA com as fontes que você escolhe.|One edition a day, written by AI from the sources you choose.}}</p>
    <div class="ro-card-foot"><span class="ro-badge">Python</span><span class="ro-badge">{{IA|AI}}</span></div>
  </article>
  <article class="ro-card ro-card-framed">
    <h3 class="ro-heading">{{Em destaque|Featured}}</h3>
    <p>{{A moldura de linha dupla marca o que importa mais. Use em um só.|The double-line frame marks what matters most. Use it on one only.}}</p>
    <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">{{Abrir|Open}}</button></div>
  </article>
</div>` },
  { id: 'cartao-imagem', pt: 'Cartão com imagem', en: 'Media card', d: ['A primeira imagem encosta nas bordas sozinha.', 'The first image reaches the edges by itself.'], html: `
<article class="ro-card" style="max-width: 20rem">
  <img class="ro-card-media" src="site/davi.webp" alt="{{Busto do Davi de Michelangelo em tons de rosa|Bust of Michelangelo's David in pink tones}}" style="object-position: 50% 28%">
  <h3 class="ro-heading">{{Guia de arte|Art guide}}</h3>
  <p class="ro-muted">{{Aponte a câmera para uma obra e ouça a história dela.|Point your camera at an artwork and hear its story.}}</p>
</article>` },
  { id: 'preco', pt: 'Cartão de preço', en: 'Pricing card', d: ['A lista usa corações: cheio para o que vem incluído, vazio para o que não vem.', 'The list uses hearts: full for what is included, empty for what is not.'], html: `
<div class="ro-card ro-card-framed" style="max-width: 20rem; margin: 6px">
  <h3 class="ro-heading">{{Estúdio|Studio}}</h3>
  <p class="ro-price"><strong>{{R$ 49|$9}}</strong><span>{{por mês|per month}}</span></p>
  <ul class="ro-ticks">
    <li>{{Projetos sem limite|Unlimited projects}}</li>
    <li>{{Três pessoas na equipe|Three team members}}</li>
    <li data-off>{{Domínio próprio|Custom domain}}</li>
  </ul>
  <button class="ro-btn ro-btn-primary ro-btn-block">{{Assinar o Estúdio|Get Studio}}</button>
</div>` },
  { id: 'perfil', pt: 'Cartão de perfil', en: 'Profile card', d: ['Foto em arco, como uma escultura no nicho.', 'An arched portrait, like a sculpture in its niche.'], html: `
<div class="ro-card ro-profile" style="max-width: 19rem">
  <span class="ro-avatar ro-avatar-arch"><img src="site/davi-rosto.webp" alt=""></span>
  <h3 class="ro-heading">{{Davi, o modelo|David, the model}}</h3>
  <p class="ro-muted">{{Mármore, 1504. Trabalha parado e nunca se atrasa.|Marble, 1504. Works standing still and is never late.}}</p>
  <div class="ro-row"><button class="ro-btn ro-btn-primary ro-btn-sm">{{Seguir|Follow}}</button><button class="ro-btn ro-btn-sm">{{Mensagem|Message}}</button></div>
</div>` },
  { id: 'selo', pt: 'Selo', en: 'Badge', d: ['Um estado ou um número, em uma ou duas palavras.', 'A state or a number, in a word or two.'], html: `
<div class="ro-row">
  <span class="ro-badge">{{Rascunho|Draft}}</span>
  <span class="ro-badge ro-badge-solid">{{Novo|New}}</span>
  <span class="ro-badge ro-badge-line">v0.1</span>
  <span class="ro-badge ro-badge-ok ro-badge-dot">{{No ar|Live}}</span>
  <span class="ro-badge ro-badge-warn ro-badge-dot">{{Em revisão|In review}}</span>
  <span class="ro-badge ro-badge-bad ro-badge-dot">{{Com erro|Failed}}</span>
  <span class="ro-badge ro-badge-info ro-badge-dot">{{Na fila|Queued}}</span>
</div>` },
  { id: 'etiqueta', pt: 'Etiqueta', en: 'Chip', d: ['Para filtrar, com aria-pressed, ou para remover, com o botão de fechar.', 'For filtering, with aria-pressed, or removing, with a close button.'], html: `
<div class="ro-chips">
  <button class="ro-chip" aria-pressed="true" data-ro-toggle>{{Tudo|All}}</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>Sites</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>{{Agentes|Agents}}</button>
  <span class="ro-chip">{{Dados|Data}} <button data-ro-dismiss aria-label="{{Remover Dados|Remove Data}}"><i class="ro-i ro-i-x"></i></button></span>
</div>` },
  { id: 'avatar', pt: 'Avatar', en: 'Avatar', d: ['Com foto, iniciais, estado ou em grupo.', 'With a photo, initials, a status or as a group.'], html: `
<div class="ro-row" style="--gap: 1.25rem">
  <span class="ro-avatar ro-avatar-lg"><img src="site/davi-rosto.webp" alt="{{Davi|David}}"></span>
  <span class="ro-avatar" data-status="online" role="img" aria-label="{{Lia, disponível|Lia, online}}">L</span>
  <span class="ro-avatar" data-status="away" role="img" aria-label="{{Theo, ausente|Theo, away}}">T</span>
  <span class="ro-avatars" role="img" aria-label="{{Lia, Nina e mais 4|Lia, Nina and 4 more}}">
    <span class="ro-avatar">L</span><span class="ro-avatar">N</span><span class="ro-avatar">+4</span>
  </span>
</div>` },
  { id: 'lista', pt: 'Lista', en: 'List', d: ['Imagem ou ícone, texto e uma ação no fim da linha.', 'An image or icon, text and an action at the end of the row.'], html: `
<ul class="ro-list">
  <li><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>{{Design e pesquisa|Design and research}}</small></div><button class="ro-btn ro-btn-sm">{{Convidar|Invite}}</button></li>
  <li><span class="ro-avatar">T</span><div><strong>Theo Ramos</strong><small>{{Dados e automação|Data and automation}}</small></div><button class="ro-btn ro-btn-sm">{{Convidar|Invite}}</button></li>
  <li><span class="ro-avatar">N</span><div><strong>Nina Prado</strong><small>{{Conteúdo|Content}}</small></div><span class="ro-badge">{{Convidada|Invited}}</span></li>
</ul>` },
  { id: 'sanfona', pt: 'Sanfona', en: 'Accordion', d: ['Feita com details, do próprio HTML. Abrir uma fecha a outra.', 'Built with the native details element. Opening one closes the other.'],
    /* No guia para IA: algumas trocam details e summary por outra coisa · In the AI guide: some AIs rewrite details and summary */
    ai: { d: ['Escreva cada pergunta em h3 e a resposta logo abaixo. O rosalba.js transforma em perguntas que abrem e fecham.', 'Write each question in an h3 with its answer right below. rosalba.js turns them into questions that open and close.'], html: `
<div class="ro-accordion">
  <h3>{{Preciso instalar alguma coisa?|Do I need to install anything?}}</h3>
  <p>{{Não. São dois arquivos: um de estilo e um de comportamento.|No. There are two files: one for styles and one for behaviour.}}</p>
  <h3>{{Funciona com React ou Vue?|Does it work with React or Vue?}}</h3>
  <p>{{Sim. As peças são classes de CSS.|Yes. The pieces are CSS classes.}}</p>
</div>` },
    html: `
<div class="ro-accordion">
  <details name="duvidas" open>
    <summary>{{Preciso instalar alguma coisa?|Do I need to install anything?}}</summary>
    <p>{{Não. São dois arquivos: um de estilo e um de comportamento.|No. There are two files: one for styles and one for behaviour.}}</p>
  </details>
  <details name="duvidas">
    <summary>{{Funciona com React ou Vue?|Does it work with React or Vue?}}</summary>
    <p>{{Sim. As peças são classes de CSS. Depois de criar algo novo na tela, chame Rosalba.init().|Yes. The pieces are CSS classes. After adding something new to the page, call Rosalba.init().}}</p>
  </details>
  <details name="duvidas">
    <summary>{{Posso trocar o rosa por outra cor?|Can I swap the pink for another colour?}}</summary>
    <p>{{Pode. Mude --ro-accent e --ro-on-accent e tudo acompanha.|You can. Change --ro-accent and --ro-on-accent and everything follows.}}</p>
  </details>
</div>` },
  { id: 'abas', pt: 'Abas', en: 'Tabs', d: ['As setas do teclado trocam de aba.', 'Arrow keys move between tabs.'], html: `
<div data-ro-tabs>
  <div class="ro-tabs-list" role="tablist" aria-label="{{Detalhes do projeto|Project details}}">
    <button role="tab" aria-selected="true">{{Resumo|Overview}}</button>
    <button role="tab">{{Arquivos|Files}} <span class="ro-badge">12</span></button>
    <button role="tab">{{Histórico|History}}</button>
  </div>
  <div class="ro-tabs-panel" role="tabpanel"><p>{{Site do ateliê, com loja e agenda. Entrega em março.|Studio website with a shop and a calendar. Due in March.}}</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>{{Doze arquivos, o último enviado ontem.|Twelve files, the last one uploaded yesterday.}}</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>{{A capa foi aprovada na terça.|The home page was approved on Tuesday.}}</p></div>
</div>` },
  { id: 'dica', pt: 'Dica', en: 'Tooltip', d: ['Aparece com o mouse ou com o teclado. Esc esconde. Nunca coloque só ali algo essencial.', 'Shows on hover or keyboard focus. Esc hides it. Never keep something essential only there.'], html: `
<button class="ro-btn" data-ro-tip="{{Publicado há 2 horas|Published 2 hours ago}}">{{Passe o mouse aqui|Hover over me}}</button>` },
  { id: 'balao', pt: 'Balão', en: 'Popover', d: ['Abre perto do botão, com um conteúdo pequeno. Clicar fora fecha.', 'Opens next to the button with a bit of content. Clicking outside closes it.'], html: `
<button class="ro-btn" popovertarget="balao-1">{{Como calculamos?|How is this worked out?}}</button>
<div class="ro-popover" id="balao-1" popover>
  <p><strong>{{Média dos últimos 30 dias|Average of the last 30 days}}</strong></p>
  <p class="ro-muted">{{Somamos as visitas e dividimos pelos dias com o site no ar.|We add up the visits and divide by the days the site was live.}}</p>
</div>` },
  { id: 'linha-tempo', pt: 'Linha do tempo', en: 'Timeline', d: ['Cada momento é uma pérola no fio.', 'Each moment is a pearl on the string.'], html: `
<ol class="ro-timeline">
  <li><time datetime="1501">1501</time><strong>{{O bloco é entregue|The block is handed over}}</strong><p>{{Michelangelo recebe um mármore que outros dois escultores haviam deixado de lado.|Michelangelo receives a marble block that two other sculptors had given up on.}}</p></li>
  <li><time datetime="1504">1504</time><strong>{{Davi fica pronto|David is finished}}</strong><p>{{A estátua é colocada na praça, em frente ao palácio de Florença.|The statue is placed in the square, in front of the palace in Florence.}}</p></li>
  <li><time datetime="1873">1873</time><strong>{{Vai para a Academia|It moves to the Accademia}}</strong><p>{{A estátua passa para um museu coberto, onde está até hoje.|The statue moves indoors, to the museum where it still stands.}}</p></li>
</ol>` },
  { id: 'janela-codigo', pt: 'Janela de código', en: 'Code window', d: ['Colore HTML, CSS, JavaScript e Python. Diga qual em data-lang: html, css ou code.', 'Highlights HTML, CSS, JavaScript and Python. Say which in data-lang: html, css or code.'], html: `
<figure class="ro-code">
  <figcaption>bru.js <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy aria-label="{{Copiar código|Copy code}}"><i class="ro-i ro-i-copy"></i></button></figcaption>
  <pre><code data-lang="code">// {{um pouco sobre mim|a little about me}}
const bru = {
  {{faz|does}}: ['sites', '{{sistemas|systems}}', '{{agentes de IA|AI agents}}'],
  {{gosta|likes}}: ['{{arte clássica|classical art}}', '{{xadrez|chess}}'],
};

{{criar|create}}(bru.{{faz|does}}[0]);</code></pre>
</figure>` },
  { id: 'terminal', pt: 'Terminal', en: 'Terminal', d: ['Os comandos levam data-cmd e ganham o coração no começo da linha.', 'Commands take data-cmd and get a heart at the start of the line.'], html: `
<figure class="ro-code ro-term">
  <figcaption>terminal</figcaption>
  <pre><p data-cmd>git clone https://github.com/bru-z/aurora-gazette</p><p>Cloning into 'aurora-gazette'...</p><p data-cmd>cd aurora-gazette</p></pre>
</figure>` },
  { id: 'citacao', pt: 'Citação', en: 'Quote', d: ['Uma frase curta em destaque. Diga sempre de quem é.', 'One short line set large. Always say whose it is.'], html: `
<figure class="ro-quote">
  <blockquote>{{Conhece-te a ti mesmo.|Know thyself.}}</blockquote>
  <figcaption>{{Inscrição no templo de Apolo, em Delfos|Inscription at the temple of Apollo, Delphi}}</figcaption>
</figure>` },
  { id: 'progresso', pt: 'Progresso', en: 'Progress', d: ['Em barra ou em anel. Sem valor, a barra fica em movimento.', 'As a bar or a ring. With no value, the bar keeps moving.'], html: `
<div class="ro-row" style="--gap: 2rem">
  <div class="ro-ring" style="--v: 72" role="progressbar" aria-valuenow="72" aria-label="{{Curso|Course}}">72%</div>
  <div class="ro-stack" style="flex: 1; min-width: 12rem">
    <progress class="ro-progress" value="40" max="100" aria-label="{{Enviando fotos|Uploading photos}}">40%</progress>
    <progress class="ro-progress" aria-label="{{Preparando|Preparing}}"></progress>
  </div>
</div>` },
  { id: 'carregando', pt: 'Carregando', en: 'Loading', d: ['O giro, o coração batendo ou o esqueleto no lugar do conteúdo.', 'A spinner, a beating heart or a skeleton where content will be.'], html: `
<div class="ro-row" style="--gap: 2rem">
  <span class="ro-spinner" role="status" aria-label="{{Carregando|Loading}}"></span>
  <span class="ro-spinner ro-spinner-heart" role="status" aria-label="{{Carregando|Loading}}"></span>
  <div class="ro-stack" style="flex: 1; min-width: 12rem; --gap: .6rem" aria-hidden="true">
    <span class="ro-skeleton" style="width: 45%"></span><span class="ro-skeleton"></span><span class="ro-skeleton" style="width: 80%"></span>
  </div>
</div>` },
  { id: 'vazio', pt: 'Tela vazia', en: 'Empty state', d: ['Diz o que vai aparecer ali e como começar.', 'Says what will show up there and how to begin.'], html: `
<div class="ro-empty">
  <span class="ro-empty-arch"><i class="ro-i ro-i-heart" aria-hidden="true"></i></span>
  <h3 class="ro-heading">{{Nenhum favorito ainda|No favourites yet}}</h3>
  <p>{{Toque no coração de um projeto para guardar aqui.|Tap the heart on a project to keep it here.}}</p>
  <button class="ro-btn ro-btn-primary">{{Ver projetos|Browse projects}}</button>
</div>` },
  { id: 'divisoria', pt: 'Divisória de pérolas', en: 'Pearl divider', d: ['Separa partes de uma página. Com ro-divider-line, vira uma linha simples.', 'Separates parts of a page. With ro-divider-line it becomes a plain line.'], html: `
<div class="ro-stack" style="--gap: 2rem">
  <div class="ro-divider" role="separator"><i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></div>
  <div class="ro-divider ro-divider-line">{{ou entre com e-mail|or continue with email}}</div>
</div>` },
  { id: 'arco', pt: 'Moldura em arco', en: 'Arch frame', d: ['Para retratos e esculturas. Fica melhor com fundo transparente.', 'For portraits and sculpture. Best with a transparent background.'], html: `
<figure class="ro-arch" style="max-width: 14rem">
  <img src="site/davi.webp" alt="{{Busto do Davi de Michelangelo em tons de rosa|Bust of Michelangelo's David in pink tones}}">
</figure>` },
  { id: 'carrossel', pt: 'Carrossel', en: 'Carousel', d: ['Desliza com o dedo, com a roda do mouse ou com os botões.', 'Swipe it, scroll it or use the buttons.'], html: `
<div class="ro-carousel">
  <div class="ro-carousel-track">
    <div class="ro-card"><h3 class="ro-heading">Sites</h3><p class="ro-muted">{{Páginas que explicam bem o que você faz.|Pages that explain what you do.}}</p></div>
    <div class="ro-card"><h3 class="ro-heading">{{Sistemas|Web apps}}</h3><p class="ro-muted">{{Cadastros, agendas e rotinas em um só lugar.|Records, calendars and routines in one place.}}</p></div>
    <div class="ro-card"><h3 class="ro-heading">{{Agentes|Agents}}</h3><p class="ro-muted">{{Tarefas repetidas feitas enquanto você descansa.|Repeated tasks done while you rest.}}</p></div>
    <div class="ro-card"><h3 class="ro-heading">{{Painéis|Dashboards}}</h3><p class="ro-muted">{{Os números do mês em uma tela.|The month's numbers on one screen.}}</p></div>
  </div>
  <div class="ro-carousel-nav">
    <button class="ro-btn ro-btn-icon" data-ro-slide="-1" aria-label="{{Anterior|Previous}}"><i class="ro-i ro-i-left"></i></button>
    <button class="ro-btn ro-btn-icon" data-ro-slide="1" aria-label="{{Próximo|Next}}"><i class="ro-i ro-i-right"></i></button>
  </div>
</div>` },
  { id: 'galeria', pt: 'Galeria com zoom', en: 'Gallery with zoom', d: ['Clique em uma foto para ampliar. As setas passam para a próxima.', 'Click a picture to enlarge it. Arrow keys go to the next one.'], html: `
<ul class="ro-gallery" data-ro-gallery>
  <li><a href="site/arte/frente.webp"><img src="site/arte/frente.webp" alt="{{O busto do Davi visto de frente|David's bust from the front}}"></a></li>
  <li><a href="site/arte/olhar.webp"><img src="site/arte/olhar.webp" alt="{{Detalhe dos olhos|Detail of the eyes}}"></a></li>
  <li><a href="site/arte/cachos.webp"><img src="site/arte/cachos.webp" alt="{{Detalhe dos cachos|Detail of the curls}}"></a></li>
  <li><a href="site/arte/perfil.webp"><img src="site/arte/perfil.webp" alt="{{O busto de perfil|The bust in profile}}"></a></li>
</ul>` },
  { id: 'comparar', pt: 'Antes e depois', en: 'Before and after', d: ['Arraste para comparar duas imagens do mesmo tamanho. Também funciona com as setas.', 'Drag to compare two images of the same size. Arrow keys work too.'], html: `
<figure class="ro-compare" style="max-width: 18rem">
  <img src="site/arte/davi-gesso.webp" alt="{{O busto em gesso branco|The bust in white plaster}}">
  <img src="site/davi.webp" alt="{{O mesmo busto em rosa|The same bust in pink}}">
  <input type="range" value="50" aria-label="{{Comparar as duas imagens|Compare the two images}}">
</figure>` },
  { id: 'quadro', pt: 'Quadro de tarefas', en: 'Task board', d: ['Arraste com o mouse ou use as setinhas, que também servem para o celular e o teclado.', 'Drag with the mouse or use the small arrows, which also work on phones and keyboards.'], html: `
<div class="ro-board">
  <section class="ro-board-col">
    <h3>{{Para fazer|To do}} <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>{{Escolher as fotos da capa|Choose the cover photos}}</p><footer><span class="ro-badge ro-badge-info">Design</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="{{Mover para a coluna anterior|Move to the previous column}}"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="{{Mover para a próxima coluna|Move to the next column}}"><i class="ro-i ro-i-right"></i></button></div></footer></article>
    <article class="ro-task"><p>{{Traduzir os textos|Translate the copy}}</p><footer><span class="ro-badge ro-badge-warn">{{Conteúdo|Content}}</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="{{Mover para a coluna anterior|Move to the previous column}}"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="{{Mover para a próxima coluna|Move to the next column}}"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>{{Fazendo|Doing}} <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>{{Montar a página da loja|Build the shop page}}</p><footer><span class="ro-badge ro-badge-ok">{{Código|Code}}</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="{{Mover para a coluna anterior|Move to the previous column}}"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="{{Mover para a próxima coluna|Move to the next column}}"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>{{Pronto|Done}} <span class="ro-badge" data-count></span></h3>
  </section>
</div>` },
  { id: 'arvore', pt: 'Árvore de arquivos', en: 'File tree', d: ['Mostra pastas e arquivos de um projeto. Clique na pasta para abrir.', 'Shows the folders and files of a project. Click a folder to open it.'], html: `
<ul class="ro-tree">
  <li><details open><summary>{{meu-site|my-site}}</summary>
    <ul>
      <li><details><summary>fonts</summary><ul><li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> bodoni-moda.woff2</span></li></ul></details></li>
      <li><span aria-current="true"><i class="ro-i ro-i-file" aria-hidden="true"></i> index.html</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.css</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.js</span></li>
    </ul>
  </details></li>
</ul>` },
] },

{ id: 'navegacao', pt: 'Navegação', en: 'Navigation', about: ['Para a pessoa saber onde está e como chegar no resto.', 'So people know where they are and how to reach the rest.'], items: [
  { id: 'barra-topo', pt: 'Barra do topo', en: 'Navbar', d: ['Quando falta espaço, os links vão para o menu.', 'When space runs out, the links move into the menu.'], flush: true, html: `
<header class="ro-navbar">
  <div class="ro-navbar-in">
    <a class="ro-brand" href="#barra-topo">Flora <i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></a>
    <button class="ro-btn ro-btn-icon ro-btn-ghost ro-navbar-toggle" aria-expanded="false" aria-label="Menu"><i class="ro-i ro-i-menu"></i></button>
    <nav class="ro-navbar-links" aria-label="{{Principal|Main}}">
      <a href="#barra-topo" aria-current="page">{{Início|Home}}</a>
      <a href="#barra-topo">{{Trabalhos|Work}}</a>
      <a href="#barra-topo">{{Sobre|About}}</a>
      <a class="ro-btn ro-btn-primary ro-btn-sm" href="#barra-topo">{{Pedir orçamento|Get a quote}}</a>
    </nav>
  </div>
</header>` },
  { id: 'barra-lado', pt: 'Barra lateral', en: 'Sidebar', d: ['Para sistemas, com grupos, ícones e contagem.', 'For web apps, with groups, icons and counts.'], html: `
<nav class="ro-sidebar" aria-label="{{Sistema|App}}">
  <a class="ro-brand" href="#barra-lado">Flora</a>
  <a href="#barra-lado" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> {{Início|Home}}</a>
  <a href="#barra-lado"><i class="ro-i ro-i-message" aria-hidden="true"></i> {{Conversas|Chats}} <span class="ro-badge">3</span></a>
  <a href="#barra-lado"><i class="ro-i ro-i-chart" aria-hidden="true"></i> {{Números|Numbers}}</a>
  <p class="ro-sidebar-label">{{Conta|Account}}</p>
  <a href="#barra-lado"><i class="ro-i ro-i-user" aria-hidden="true"></i> {{Perfil|Profile}}</a>
  <a href="#barra-lado"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> {{Ajustes|Settings}}</a>
</nav>` },
  { id: 'caminho', pt: 'Caminho', en: 'Breadcrumbs', d: ['Mostra em que parte do site a página está.', 'Shows where in the site this page lives.'], html: `
<nav aria-label="{{Caminho|Breadcrumbs}}">
  <ol class="ro-crumbs">
    <li><a href="#caminho">{{Projetos|Projects}}</a></li>
    <li><a href="#caminho">Sites</a></li>
    <li aria-current="page">{{Ateliê de flores|Flower studio}}</li>
  </ol>
</nav>` },
  { id: 'paginacao', pt: 'Paginação', en: 'Pagination', d: ['Para listas longas, divididas em páginas.', 'For long lists split into pages.'], html: `
<nav aria-label="{{Páginas|Pages}}">
  <ul class="ro-pages">
    <li><a href="#paginacao" aria-label="{{Página anterior|Previous page}}"><i class="ro-i ro-i-left"></i></a></li>
    <li><a href="#paginacao">1</a></li>
    <li><a href="#paginacao" aria-current="page">2</a></li>
    <li><a href="#paginacao">3</a></li>
    <li><span>…</span></li>
    <li><a href="#paginacao">9</a></li>
    <li><a href="#paginacao" aria-label="{{Próxima página|Next page}}"><i class="ro-i ro-i-right"></i></a></li>
  </ul>
</nav>` },
  { id: 'etapas', pt: 'Etapas', en: 'Steps', d: ['Para processos com ordem certa. data-done marca o que já passou.', 'For processes with a fixed order. data-done marks what is behind you.'], html: `
<ol class="ro-steps">
  <li data-done>{{Conversa|Chat}}</li>
  <li data-done>{{Desenho|Design}}</li>
  <li aria-current="step">{{Construção|Build}}</li>
  <li>{{No ar|Launch}}</li>
</ol>` },
  { id: 'menu', pt: 'Menu', en: 'Dropdown menu', d: ['Abre onde houver espaço. As setas andam pelos itens.', 'Opens wherever there is room. Arrow keys walk through the items.'], html: `
<button class="ro-btn" popovertarget="menu-1">{{Opções|Options}} <i class="ro-i ro-i-down" aria-hidden="true"></i></button>
<div class="ro-menu" id="menu-1" popover>
  <button><i class="ro-i ro-i-edit" aria-hidden="true"></i> {{Renomear|Rename}}</button>
  <button><i class="ro-i ro-i-copy" aria-hidden="true"></i> {{Duplicar|Duplicate}}</button>
  <button><i class="ro-i ro-i-link" aria-hidden="true"></i> {{Copiar link|Copy link}}</button>
  <hr>
  <button data-danger><i class="ro-i ro-i-trash" aria-hidden="true"></i> {{Excluir|Delete}}</button>
</div>` },
  { id: 'comandos', pt: 'Busca rápida', en: 'Command palette', d: ['Uma busca para ir a qualquer lugar. Com data-ro-hotkey="k", abre com Ctrl+K. A deste site é ela.', 'One search to go anywhere. With data-ro-hotkey="k" it opens on Ctrl+K. This site uses it too.'], html: `
<button class="ro-btn" data-ro-open="#comandos-1"><i class="ro-i ro-i-search" aria-hidden="true"></i> {{Abrir a busca|Open search}}</button>
<dialog class="ro-command" id="comandos-1" aria-label="{{Busca rápida|Command palette}}">
  <div class="ro-command-search"><i class="ro-i ro-i-search" aria-hidden="true"></i><input placeholder="{{O que você procura?|What are you looking for?}}" aria-label="{{Buscar|Search}}"></div>
  <div class="ro-command-list">
    <p>{{Criar|Create}}</p>
    <button><i class="ro-i ro-i-plus" aria-hidden="true"></i> {{Novo projeto|New project}}</button>
    <button><i class="ro-i ro-i-message" aria-hidden="true"></i> {{Nova conversa|New chat}}</button>
    <p>{{Ir para|Go to}}</p>
    <a href="#comandos"><i class="ro-i ro-i-chart" aria-hidden="true"></i> {{Números|Numbers}}</a>
    <a href="#comandos"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> {{Ajustes|Settings}}</a>
    <div class="ro-command-none" hidden>{{Nada com esse nome. Tente uma palavra mais curta.|Nothing by that name. Try a shorter word.}}</div>
  </div>
</dialog>` },
  { id: 'barra-baixo', pt: 'Barra de baixo', en: 'Bottom bar', d: ['O menu principal no celular, perto do polegar. De três a cinco itens.', 'The main menu on phones, close to the thumb. Three to five items.'], html: `
<nav class="ro-tabbar" aria-label="{{Menu do celular|Phone menu}}" style="max-width: 24rem">
  <a href="#barra-baixo" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> {{Início|Home}}</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-search" aria-hidden="true"></i> {{Buscar|Search}}</a>
  <button class="ro-tabbar-main"><span><i class="ro-i ro-i-plus" aria-hidden="true"></i></span> {{Criar|Create}}</button>
  <a href="#barra-baixo"><i class="ro-i ro-i-heart" aria-hidden="true"></i> {{Favoritos|Saved}}</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-user" aria-hidden="true"></i> {{Perfil|Profile}}</a>
</nav>` },
  { id: 'rodape', pt: 'Rodapé', en: 'Footer', d: ['Uma apresentação curta e até três colunas de links.', 'A short introduction and up to three columns of links.'], flush: true, html: `
<footer class="ro-footer">
  <div class="ro-footer-in">
    <div><a class="ro-brand" href="#rodape">Flora</a><p>{{Sites e sistemas para pequenos ateliês.|Websites and apps for small studios.}}</p></div>
    <ul><li>{{Estúdio|Studio}}</li><li><a href="#rodape">{{Trabalhos|Work}}</a></li><li><a href="#rodape">{{Sobre|About}}</a></li></ul>
    <ul><li>{{Ajuda|Help}}</li><li><a href="#rodape">{{Dúvidas|FAQ}}</a></li><li><a href="#rodape">{{Contato|Contact}}</a></li></ul>
    <ul><li>Links</li><li><a href="https://github.com/bru-z">GitHub</a></li></ul>
  </div>
</footer>` },
] },

{ id: 'avisos', pt: 'Janelas e avisos', en: 'Dialogs and feedback', about: ['O que aparece por cima da tela para contar algo ou pedir uma decisão.', 'What comes over the screen to share news or ask for a decision.'], items: [
  { id: 'alerta', pt: 'Alerta', en: 'Alert', d: ['Quatro tipos, sempre com ícone e texto, nunca só com a cor.', 'Four kinds, always with an icon and words, never colour alone.'], html: `
<div class="ro-stack">
  <div class="ro-alert ro-alert-ok"><i class="ro-i ro-i-ok" aria-hidden="true"></i><div><strong>{{Site publicado|Site published}}</strong><p>{{Pode levar alguns minutos para aparecer para todo mundo.|It may take a few minutes to reach everyone.}}</p></div></div>
  <div class="ro-alert ro-alert-info"><i class="ro-i ro-i-info" aria-hidden="true"></i><div><strong>{{Nova versão disponível|New version available}}</strong></div></div>
  <div class="ro-alert ro-alert-warn"><i class="ro-i ro-i-warn" aria-hidden="true"></i><div><strong>{{O domínio vence em 5 dias|Your domain expires in 5 days}}</strong></div></div>
  <div class="ro-alert ro-alert-bad" role="alert"><i class="ro-i ro-i-error" aria-hidden="true"></i><div><strong>{{A foto não foi enviada|The photo was not uploaded}}</strong><p>{{Ela tem mais de 10 MB. Diminua e envie de novo.|It is over 10 MB. Make it smaller and try again.}}</p></div><button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-dismiss aria-label="{{Fechar|Close}}"><i class="ro-i ro-i-x"></i></button></div>
</div>` },
  { id: 'aviso-rapido', pt: 'Aviso rápido', en: 'Toast', d: ['Some em cinco segundos, mas espera se o mouse estiver em cima.', 'Leaves after five seconds, but waits while the mouse is over it.'], html: `
<div class="ro-row">
  <button class="ro-btn" data-ro-toast='{"title":"{{Rascunho salvo|Draft saved}}","type":"ok"}'>{{Salvar rascunho|Save draft}}</button>
  <button class="ro-btn" data-ro-toast='{"title":"{{Sem internet|You are offline}}","text":"{{Vamos tentar de novo sozinhos.|We will retry on our own.}}","type":"bad"}'>{{Mostrar um erro|Show an error}}</button>
</div>`, js: `
Rosalba.toast({
  title: '{{Projeto arquivado|Project archived}}',
  type: 'ok',
  action: { label: '{{Desfazer|Undo}}', run: () => {{desfazer|undo}}() },
});` },
  { id: 'janela', pt: 'Janela', en: 'Modal', d: ['Usa dialog, do próprio HTML: prende o foco, fecha com Esc ou clicando fora.', 'Uses the native dialog: it keeps focus inside and closes with Esc or a click outside.'], html: `
<button class="ro-btn ro-btn-primary" data-ro-open="#janela-1">{{Convidar alguém|Invite someone}}</button>
<dialog class="ro-modal" id="janela-1" aria-labelledby="janela-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="janela-1-titulo">{{Convidar para o projeto|Invite to the project}}</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="{{Fechar|Close}}"><i class="ro-i ro-i-x"></i></button>
  </div>
  <p>{{A pessoa recebe um link por e-mail e pode comentar, mas não editar.|They get a link by email and can comment, but not edit.}}</p>
  <div class="ro-field"><label for="convite">E-mail</label><input class="ro-input" id="convite" type="email"></div>
  <div class="ro-modal-foot">
    <button class="ro-btn" data-ro-close>{{Cancelar|Cancel}}</button>
    <button class="ro-btn ro-btn-primary" data-ro-close data-ro-toast='{"title":"{{Convite enviado|Invite sent}}","type":"ok"}'>{{Enviar convite|Send invite}}</button>
  </div>
</dialog>` },
  { id: 'confirmacao', pt: 'Confirmação', en: 'Confirm', d: ['Uma pergunta antes de algo sem volta. O foco começa em cancelar.', 'A question before something final. Focus starts on cancel.'], html: `
<button class="ro-btn ro-btn-danger" id="excluir-1">{{Excluir projeto|Delete project}}</button>`, js: `
const {{botao|button}} = document.querySelector('#excluir-1');
{{botao|button}}.onclick = async () => {
  const {{sim|yes}} = await Rosalba.confirm({
    title: '{{Excluir este projeto?|Delete this project?}}',
    text: '{{Os 12 arquivos somem para sempre.|Its 12 files will be gone for good.}}',
    yes: '{{Excluir|Delete}}', danger: true,
  });
  if ({{sim|yes}}) Rosalba.toast({ title: '{{Projeto excluído|Project deleted}}' });
};`, run: () => { document.querySelector('#excluir-1').onclick = async () => {
    const pt = document.documentElement.lang === 'pt-BR';
    const yes = await Rosalba.confirm({ title: pt ? 'Excluir este projeto?' : 'Delete this project?', text: pt ? 'Os 12 arquivos somem para sempre.' : 'Its 12 files will be gone for good.', yes: pt ? 'Excluir' : 'Delete', danger: true });
    if (yes) Rosalba.toast({ title: pt ? 'Projeto excluído' : 'Project deleted' });
  }; } },
  { id: 'gaveta', pt: 'Gaveta', en: 'Drawer', d: ['Entra pela lateral, para detalhes e filtros. ro-drawer-left muda o lado.', 'Slides in from the side, for details and filters. ro-drawer-left switches sides.'], html: `
<button class="ro-btn" data-ro-open="#gaveta-1"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> {{Filtros|Filters}}</button>
<dialog class="ro-drawer" id="gaveta-1" aria-labelledby="gaveta-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="gaveta-1-titulo">{{Filtros|Filters}}</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="{{Fechar|Close}}"><i class="ro-i ro-i-x"></i></button>
  </div>
  <fieldset class="ro-field">
    <legend>{{Tipo|Type}}</legend>
    <label class="ro-check"><input type="checkbox" checked> Sites</label>
    <label class="ro-check"><input type="checkbox"> {{Agentes|Agents}}</label>
  </fieldset>
  <button class="ro-btn ro-btn-primary ro-btn-block" data-ro-close style="margin-top: 1.5rem">{{Aplicar filtros|Apply filters}}</button>
</dialog>` },
  { id: 'faixa', pt: 'Faixa de aviso', en: 'Banner', d: ['No topo do site, para uma novidade de cada vez.', 'At the top of the site, for one piece of news at a time.'], flush: true, html: `
<div class="ro-banner" role="region" aria-label="{{Novidade|News}}">
  <p>{{A versão 0.1 saiu.|Version 0.1 is out.}} <a href="#faixa">{{Ver o que mudou|See what changed}}</a></p>
  <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="{{Fechar|Close}}"><i class="ro-i ro-i-x"></i></button>
</div>` },
  { id: 'cookies', pt: 'Aviso de cookies', en: 'Cookie notice', d: ['As duas respostas têm o mesmo peso. Fica no canto da tela; aqui, data-static prende no lugar. A escolha chega no evento ro:consent.', 'Both answers carry the same weight. It sits in the corner of the screen; here data-static keeps it in place. The choice arrives in the ro:consent event.'], html: `
<section class="ro-consent" data-static aria-labelledby="cookies-1">
  <h2 class="ro-heading" id="cookies-1">{{Podemos contar as visitas?|May we count visits?}}</h2>
  <p>{{Usamos um cookie para saber quais páginas ajudam mais. O site funciona igual se você disser não.|We use one cookie to learn which pages help most. The site works the same if you say no.}}</p>
  <div class="ro-row">
    <button class="ro-btn" data-ro-consent="no">{{Não, obrigada|No, thanks}}</button>
    <button class="ro-btn" data-ro-consent="yes">{{Pode contar|Yes, count me}}</button>
  </div>
</section>` },
] },

{ id: 'loja', pt: 'Loja', en: 'Shop', about: ['Para vender peças, planners, arte ou serviços. O pagamento fica por conta do serviço que você escolher.', 'For selling pieces, planners, art or services. Payment is up to the service you choose.'], items: [
  { id: 'produto', pt: 'Produto', en: 'Product', d: ['Foto grande, nome e preço. O coração guarda nos favoritos.', 'A large photo, a name and a price. The heart saves it for later.'], html: `
<div class="ro-grid" style="--min: 11rem; --gap: 1.5rem">
  <article class="ro-product">
    <span class="ro-badge ro-badge-solid">{{Novo|New}}</span>
    <button class="ro-like" data-ro-toggle aria-pressed="false" aria-label="{{Guardar o busto rosa|Save the pink bust}}"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="site/arte/frente.webp" alt=""></a>
    <h3><a href="#produto">{{Busto rosa, 28 cm|Pink bust, 11 in}}</a></h3>
    <p>{{R$ 189|$38}}</p>
    <button class="ro-btn ro-btn-sm">{{Pôr no carrinho|Add to cart}}</button>
  </article>
  <article class="ro-product">
    <button class="ro-like" data-ro-toggle aria-pressed="true" aria-label="{{Guardar a impressão Cachos|Save the Curls print}}"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="site/arte/cachos.webp" alt=""></a>
    <h3><a href="#produto">{{Cachos, impressão 30 x 40|Curls, 12 x 16 print}}</a></h3>
    <p>{{R$ 59|$12}} <del>{{R$ 79|$16}}</del></p>
    <button class="ro-btn ro-btn-sm">{{Pôr no carrinho|Add to cart}}</button>
  </article>
</div>` },
  { id: 'carrinho', pt: 'Carrinho', en: 'Cart', d: ['Soma sozinho quando a quantidade muda. O total chega no evento ro:cart.', 'Adds up by itself when a quantity changes. The total arrives in the ro:cart event.'], html: `
<div class="ro-cart" data-ro-cart data-currency="{{BRL|USD}}" style="max-width: 28rem">
  <ul>
    <li data-price="{{189|38}}">
      <img src="site/arte/frente.webp" alt="">
      <div><strong>{{Busto rosa|Pink bust}}</strong><small>28 cm</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="{{Diminuir|Decrease}}"><i class="ro-i ro-i-minus"></i></button><input type="number" value="1" min="1" max="9" aria-label="{{Quantidade do busto rosa|Pink bust quantity}}"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="{{Aumentar|Increase}}"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>{{Tirar|Remove}}</button>
      </div>
    </li>
    <li data-price="{{59|12}}">
      <img src="site/arte/cachos.webp" alt="">
      <div><strong>{{Cachos|Curls}}</strong><small>{{Impressão 30 x 40|12 x 16 print}}</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="{{Diminuir|Decrease}}"><i class="ro-i ro-i-minus"></i></button><input type="number" value="2" min="1" max="9" aria-label="{{Quantidade de Cachos|Curls quantity}}"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="{{Aumentar|Increase}}"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>{{Tirar|Remove}}</button>
      </div>
    </li>
  </ul>
  <p class="ro-cart-total">Total <b data-total></b></p>
  <button class="ro-btn ro-btn-primary ro-btn-lg ro-btn-block">{{Ir para o pagamento|Go to payment}}</button>
  <p class="ro-cart-none ro-muted">{{Seu carrinho está vazio.|Your cart is empty.}}</p>
</div>` },
  { id: 'depoimento', pt: 'Depoimento', en: 'Testimonial', d: ['A nota em corações aceita metades, com --v. Use só palavras de clientes de verdade.', 'The heart score takes halves, through --v. Only use words from real customers.'], html: `
<figure class="ro-card ro-testimonial" style="max-width: 26rem; margin: 0">
  <span class="ro-hearts" style="--v: 4.5" role="img" aria-label="{{4,5 de 5 corações|4.5 out of 5 hearts}}"></span>
  <blockquote>{{Chegou inteiro, bem embalado, e ficou lindo na estante. Só demorou dois dias a mais.|It arrived in one piece, well packed, and looks lovely on the shelf. It just took two extra days.}}</blockquote>
  <footer><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>{{Comprou o busto rosa|Bought the pink bust}}</small></div></footer>
</figure>` },
] },

{ id: 'dados', pt: 'Dados', en: 'Data', about: ['Os gráficos leem uma tabela comum. Sem JavaScript, a tabela aparece no lugar. As cores foram testadas para daltonismo.', 'Charts read a plain table. Without JavaScript, the table shows instead. The colours were tested for colour blindness.'], items: [
  { id: 'numero', pt: 'Número do mês', en: 'Stat', d: ['O valor, a comparação e a tendência. data-down pinta a queda.', 'The value, the comparison and the trend. data-down colours a drop.'], html: `
<div class="ro-grid" style="--min: 12rem">
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">{{Visitas|Visits}}</span>
    <span class="ro-stat-value">{{8.420|8,420}}</span>
    <span class="ro-stat-delta"><b>+12%</b> {{em relação a novembro|vs. November}}</span>
    <svg class="ro-spark" data-ro-spark="4,5,4,6,5,7,6,8,7,9,10,12"></svg>
  </div>
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">{{Pedidos|Orders}}</span>
    <span class="ro-stat-value">312</span>
    <span class="ro-stat-delta" data-down><b>−4%</b> {{em relação a novembro|vs. November}}</span>
    <svg class="ro-spark" data-ro-spark="9,10,8,9,11,10,9,8,9,8,7,8"></svg>
  </div>
</div>` },
  { id: 'grafico-linha', pt: 'Gráfico de linha', en: 'Line chart', d: ['Passe o mouse, toque ou use as setas para ver cada ponto.', 'Hover, tap or use the arrow keys to read each point.'], html: `
<figure class="ro-chart" data-type="line">
  <figcaption>{{Visitas por mês|Visits per month}}</figcaption>
  <table>
    <thead><tr><th>{{Mês|Month}}</th><th>Site</th><th>{{Loja|Shop}}</th></tr></thead>
    <tbody>
      <tr><th>{{jul|Jul}}</th><td>{{5.100|5,100}}</td><td>{{2.300|2,300}}</td></tr>
      <tr><th>{{ago|Aug}}</th><td>{{5.900|5,900}}</td><td>{{2.150|2,150}}</td></tr>
      <tr><th>{{set|Sep}}</th><td>{{6.400|6,400}}</td><td>{{2.800|2,800}}</td></tr>
      <tr><th>{{out|Oct}}</th><td>{{6.200|6,200}}</td><td>{{3.400|3,400}}</td></tr>
      <tr><th>{{nov|Nov}}</th><td>{{7.500|7,500}}</td><td>{{3.900|3,900}}</td></tr>
      <tr><th>{{dez|Dec}}</th><td>{{8.420|8,420}}</td><td>{{4.700|4,700}}</td></tr>
    </tbody>
  </table>
</figure>` },
  { id: 'grafico-colunas', pt: 'Gráfico de colunas', en: 'Column chart', d: ['Para comparar períodos. A coluna mais alta mostra o valor.', 'For comparing periods. The tallest column shows its value.'], html: `
<figure class="ro-chart" data-type="columns">
  <figcaption>{{Pedidos por dia|Orders per day}}</figcaption>
  <table>
    <thead><tr><th>{{Dia|Day}}</th><th>{{Pedidos|Orders}}</th></tr></thead>
    <tbody>
      <tr><th>{{seg|Mon}}</th><td>32</td></tr>
      <tr><th>{{ter|Tue}}</th><td>41</td></tr>
      <tr><th>{{qua|Wed}}</th><td>38</td></tr>
      <tr><th>{{qui|Thu}}</th><td>47</td></tr>
      <tr><th>{{sex|Fri}}</th><td>63</td></tr>
      <tr><th>{{sáb|Sat}}</th><td>58</td></tr>
      <tr><th>{{dom|Sun}}</th><td>33</td></tr>
    </tbody>
  </table>
</figure>` },
  { id: 'grafico-barras', pt: 'Gráfico de barras', en: 'Bar chart', d: ['Para comparar nomes. Já coloque na ordem, do maior para o menor.', 'For comparing names. Put them in order, largest first.'], html: `
<figure class="ro-chart" data-type="bars">
  <figcaption>{{De onde vêm as visitas|Where visits come from}}</figcaption>
  <table>
    <thead><tr><th>{{Origem|Source}}</th><th>{{Visitas|Visits}}</th></tr></thead>
    <tbody>
      <tr><th>{{Busca|Search}}</th><td>{{3.900|3,900}}</td></tr>
      <tr><th>{{Redes sociais|Social media}}</th><td>{{2.450|2,450}}</td></tr>
      <tr><th>{{Direto|Direct}}</th><td>{{1.320|1,320}}</td></tr>
      <tr><th>E-mail</th><td>750</td></tr>
    </tbody>
  </table>
</figure>` },
  { id: 'grafico-rosca', pt: 'Gráfico de rosca', en: 'Donut chart', d: ['Partes de um todo, em até quatro fatias.', 'Parts of a whole, in up to four slices.'], html: `
<figure class="ro-chart" data-type="donut">
  <figcaption>{{Projetos por tipo|Projects by type}}</figcaption>
  <table>
    <thead><tr><th>{{Tipo|Type}}</th><th>{{Projetos|Projects}}</th></tr></thead>
    <tbody>
      <tr><th>Sites</th><td>14</td></tr>
      <tr><th>{{Sistemas|Web apps}}</th><td>9</td></tr>
      <tr><th>{{Agentes|Agents}}</th><td>7</td></tr>
      <tr><th>{{Painéis|Dashboards}}</th><td>4</td></tr>
    </tbody>
  </table>
</figure>` },
  { id: 'calor', pt: 'Mapa de calor', en: 'Heatmap', d: ['No estilo do quadradinho de contribuições. --n vai de 0 a 4.', 'In the style of a contributions grid. --n goes from 0 to 4.'], heat: true, html: `
<div class="ro-heat" role="img" aria-label="{{Atividade nas últimas semanas|Activity over the last weeks}}">
  <i style="--n: 0"></i><i style="--n: 2"></i><i style="--n: 4"></i><i style="--n: 1"></i>
  <!-- {{um <i> por dia, sete por coluna|one <i> per day, seven per column}} -->
</div>` },
  { id: 'tabela', pt: 'Tabela', en: 'Table', d: ['Clique no título da coluna para ordenar. Com data-ro-sort="number", ordena como número.', 'Click a column title to sort. With data-ro-sort="number" it sorts as numbers.'], html: `
<div class="ro-table-wrap">
  <table class="ro-table">
    <caption>{{Projetos|Projects}}</caption>
    <thead><tr><th scope="col" data-ro-sort>{{Nome|Name}}</th><th scope="col" data-ro-sort>{{Situação|Status}}</th><th scope="col" class="ro-num" data-ro-sort="number">{{Horas|Hours}}</th></tr></thead>
    <tbody>
      <tr><th scope="row">{{Ateliê de flores|Flower studio}}</th><td><span class="ro-badge ro-badge-ok ro-badge-dot">{{No ar|Live}}</span></td><td class="ro-num">42</td></tr>
      <tr><th scope="row">{{Agenda da clínica|Clinic calendar}}</th><td><span class="ro-badge ro-badge-warn ro-badge-dot">{{Em revisão|In review}}</span></td><td class="ro-num">118</td></tr>
      <tr><th scope="row">{{Leitor de notas|Receipt reader}}</th><td><span class="ro-badge ro-badge-info ro-badge-dot">{{Na fila|Queued}}</span></td><td class="ro-num">7</td></tr>
    </tbody>
  </table>
</div>` },
] },

{ id: 'ia', pt: 'Inteligência artificial', en: 'Artificial intelligence', about: ['As peças de um chat e de um agente: a conversa, o que ele está fazendo e o que ele precisa que você aprove.', 'The pieces of a chat and an agent: the conversation, what it is doing and what it needs you to approve.'], items: [
  { id: 'conversa', pt: 'Conversa', en: 'Chat', d: ['A pessoa fica no balão rosa. A IA escreve direto na página, com espaço para respostas longas.', 'People get the pink bubble. The AI writes straight on the page, with room for long answers.'], html: `
<ol class="ro-chat">
  <li class="ro-msg ro-msg-me">{{Quem fez o Davi?|Who made David?}}</li>
  <li class="ro-msg">
    <span class="ro-avatar ro-avatar-sm" aria-hidden="true">R</span>
    <div class="ro-msg-body">
      <p>{{Michelangelo, entre 1501 e 1504, em Florença. Ele tinha 26 anos quando começou.|Michelangelo, between 1501 and 1504, in Florence. He was 26 when he started.}}</p>
      <div class="ro-msg-actions">
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy="{{Michelangelo, entre 1501 e 1504, em Florença.|Michelangelo, between 1501 and 1504, in Florence.}}" aria-label="{{Copiar|Copy}}"><i class="ro-i ro-i-copy"></i></button>
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-toggle aria-pressed="false" aria-label="{{Gostei|Good answer}}"><i class="ro-i ro-i-heart"></i></button>
      </div>
    </div>
  </li>
</ol>` },
  { id: 'pensando', pt: 'Pensando', en: 'Thinking', d: ['Três pontinhos e, se der, o que está acontecendo.', 'Three dots and, when possible, what is going on.'], html: `
<span class="ro-thinking" role="status">{{Lendo o catálogo do museu|Reading the museum catalogue}}</span>` },
  { id: 'aos-poucos', pt: 'Resposta aos poucos', en: 'Streaming answer', d: ['Escreve palavra por palavra, com Rosalba.stream(). Para quem prefere menos movimento, aparece de uma vez.', 'Writes word by word with Rosalba.stream(). For people who prefer less motion, it shows all at once.'], html: `
<div class="ro-stack">
  <p class="ro-text" id="resposta-1" style="min-height: 3.2em">{{Aperte o botão para ver a resposta chegando.|Press the button to watch the answer arrive.}}</p>
  <div><button class="ro-btn" id="responder-1"><i class="ro-i ro-i-play" aria-hidden="true"></i> {{Ver a resposta|Play the answer}}</button></div>
</div>`, js: `
document.querySelector('#responder-1').onclick = () => Rosalba.stream(
  document.querySelector('#resposta-1'),
  '{{O Davi olha para o lado porque está de olho em Golias. É o instante antes da pedra.|David looks to the side because he is watching Goliath. It is the moment before the stone.}}',
);`, run: () => { document.querySelector('#responder-1').onclick = () => Rosalba.stream(document.querySelector('#resposta-1'), document.documentElement.lang === 'pt-BR' ? 'O Davi olha para o lado porque está de olho em Golias. É o instante antes da pedra.' : 'David looks to the side because he is watching Goliath. It is the moment before the stone.'); } },
  { id: 'escrever', pt: 'Caixa de mensagem', en: 'Prompt composer', d: ['Enter envia e Shift+Enter pula a linha. O texto chega no evento ro:send.', 'Enter sends and Shift+Enter adds a line. The text arrives in the ro:send event.'], html: `
<form class="ro-composer" id="escrever-1">
  <textarea rows="1" placeholder="{{Pergunte sobre uma obra|Ask about an artwork}}" aria-label="{{Mensagem|Message}}"></textarea>
  <div class="ro-composer-bar">
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="{{Anexar arquivo|Attach a file}}"><i class="ro-i ro-i-plus"></i></button>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="{{Ferramentas|Tools}}"><i class="ro-i ro-i-sliders"></i></button>
    <button class="ro-btn ro-btn-primary ro-btn-icon" aria-label="{{Enviar|Send}}"><i class="ro-i ro-i-send"></i></button>
  </div>
</form>`, js: `
document.querySelector('#escrever-1')
  .addEventListener('ro:send', e => Rosalba.toast({ title: e.detail }));`, run: () => { document.querySelector('#escrever-1').addEventListener('ro:send', e => Rosalba.toast({ title: e.detail })); } },
  { id: 'anexos', pt: 'Anexos', en: 'Attachments', d: ['Arquivos que vão junto com a mensagem, com o envio em andamento.', 'Files that go along with the message, with upload progress.'], html: `
<ul class="ro-files">
  <li><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>{{fachada.jpg|facade.jpg}}</strong><small>2,4 MB</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="{{Tirar fachada.jpg|Remove facade.jpg}}"><i class="ro-i ro-i-x"></i></button></li>
  <li><i class="ro-i ro-i-file" aria-hidden="true"></i><strong>{{catalogo-2027.pdf|catalogue-2027.pdf}}</strong><small>{{Enviando, 60%|Uploading, 60%}}</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="{{Cancelar catalogo-2027.pdf|Cancel catalogue-2027.pdf}}"><i class="ro-i ro-i-x"></i></button><progress class="ro-progress" value="60" max="100" aria-label="{{Envio de catalogo-2027.pdf|catalogue-2027.pdf upload}}"></progress></li>
</ul>` },
  { id: 'sugestoes', pt: 'Sugestões', en: 'Suggestions', d: ['Ajudam a começar quando a pessoa ainda não sabe o que perguntar.', 'A head start for people who do not know what to ask yet.'], html: `
<div class="ro-chips">
  <button class="ro-chip"><i class="ro-i ro-i-spark" aria-hidden="true"></i> {{Explique esta escultura|Explain this sculpture}}</button>
  <button class="ro-chip"><i class="ro-i ro-i-calendar" aria-hidden="true"></i> {{Monte um roteiro de museus|Plan a museum day}}</button>
  <button class="ro-chip"><i class="ro-i ro-i-globe" aria-hidden="true"></i> {{Compare Grécia e Roma|Compare Greece and Rome}}</button>
</div>` },
  { id: 'ferramenta', pt: 'Passo do agente', en: 'Agent step', d: ['Mostra o que o agente está fazendo. Clique para ver os detalhes.', 'Shows what the agent is doing. Click to see the details.'], html: `
<div class="ro-tools">
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-search" aria-hidden="true"></i> {{Buscou no acervo|Searched the collection}} <span class="ro-badge ro-badge-ok">{{Pronto|Done}}</span></summary>
    <div>{{Encontrou 3 obras com “Davi” no título.|Found 3 works with “David” in the title.}}</div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-database" aria-hidden="true"></i> {{Salvando no banco|Saving to the database}} <span class="ro-spinner" role="status" aria-label="{{Em andamento|In progress}}"></span></summary>
    <div><code class="ro-mark">INSERT INTO works …</code></div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-mail" aria-hidden="true"></i> {{Enviar o resumo|Send the summary}} <span class="ro-badge ro-badge-bad">{{Falhou|Failed}}</span></summary>
    <div>{{O endereço de e-mail não existe. Corrija e tente de novo.|That email address does not exist. Fix it and try again.}}</div>
  </details>
</div>` },
  { id: 'mapa-agentes', pt: 'Mapa de agentes', en: 'Agent map', d: ['Quem passa o trabalho para quem, em data-to. O caminho até quem está trabalhando fica em movimento.', 'Who hands work to whom, in data-to. The path to whoever is working keeps moving.'], html: `
<div class="ro-flow" data-ro-flow>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pedido" data-to="no-pesquisa no-imagens"><i class="ro-i ro-i-message" aria-hidden="true"></i><strong>{{Recepção|Front desk}}</strong><small>{{Entendeu o pedido|Understood the request}}</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pesquisa" data-state="running" data-to="no-revisao"><i class="ro-i ro-i-search" aria-hidden="true"></i><strong>{{Pesquisa|Research}}</strong><small>{{Lendo 6 fontes|Reading 6 sources}}</small></li>
    <li class="ro-node" id="no-imagens" data-to="no-revisao"><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>{{Imagens|Images}}</strong><small>{{Pronto|Done}}</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-revisao" data-state="waiting"><i class="ro-i ro-i-ok" aria-hidden="true"></i><strong>{{Revisão|Review}}</strong><small>{{Esperando a pesquisa|Waiting for research}}</small></li>
  </ul>
</div>` },
  { id: 'mudancas', pt: 'Mudanças no código', en: 'Code changes', d: ['O que o agente quer tirar e colocar. Cada linha é um span, com data-del ou data-add.', 'What the agent wants to remove and add. Each line is a span with data-del or data-add.'], html: `
<figure class="ro-code ro-diff">
  <figcaption>rosalba.css</figcaption>
  <pre><code data-lang="css">
    <span>.ro-btn {</span>
    <span data-del>  border-radius: 4px;</span>
    <span data-add>  border-radius: var(--ro-r);</span>
    <span>}</span>
  </code></pre>
</figure>` },
  { id: 'aprovacao', pt: 'Pedido de aprovação', en: 'Approval request', d: ['Para o agente parar e perguntar antes de algo importante.', 'So the agent stops and asks before anything important.'], html: `
<section class="ro-card ro-approval" aria-labelledby="aprovacao-1">
  <header id="aprovacao-1"><i class="ro-i ro-i-lock" aria-hidden="true"></i> {{O agente quer enviar um e-mail|The agent wants to send an email}}</header>
  <p>{{Para 48 pessoas da lista “Novidades”, com o assunto “Loja aberta”.|To 48 people on the “News” list, with the subject “Shop open”.}}</p>
  <div class="ro-row">
    <button class="ro-btn ro-btn-primary">{{Enviar agora|Send now}}</button>
    <button class="ro-btn">{{Ver o e-mail|Read the email}}</button>
    <button class="ro-btn ro-btn-ghost">{{Não enviar|Don't send}}</button>
  </div>
</section>` },
  { id: 'agente', pt: 'Cartão de agente', en: 'Agent card', d: ['Quem é, o que sabe usar e se está trabalhando.', 'Who it is, what it can use and whether it is working.'], html: `
<article class="ro-card ro-agent" style="max-width: 26rem">
  <span class="ro-avatar ro-avatar-lg" data-status="online" aria-hidden="true"><i class="ro-i ro-i-spark"></i></span>
  <h3 class="ro-heading">{{Bibliotecária|Librarian}}</h3>
  <p class="ro-muted">{{Lê, resume e organiza documentos.|Reads, sums up and files documents.}}</p>
  <div class="ro-chips"><span class="ro-badge">{{Busca|Search}}</span><span class="ro-badge">{{Arquivos|Files}}</span><span class="ro-badge">{{Banco de dados|Database}}</span></div>
  <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">{{Conversar|Chat}}</button><button class="ro-btn ro-btn-sm">{{Ajustar|Set up}}</button></div>
</article>` },
  { id: 'fontes', pt: 'Fontes', en: 'Sources', d: ['De onde veio a resposta, na ordem em que foi citada.', 'Where the answer came from, in the order it was cited.'], html: `
<ul class="ro-sources">
  <li><a href="#fontes">{{Galeria da Academia|Accademia Gallery}}</a></li>
  <li><a href="#fontes">{{Enciclopédia de arte|Art encyclopedia}}</a></li>
</ul>` },
  { id: 'medidor', pt: 'Medidor de uso', en: 'Usage meter', d: ['Quanto da conversa ou do plano já foi usado.', 'How much of the conversation or plan has been used.'], html: `
<div class="ro-meter" style="max-width: 22rem">
  <div><span id="medidor-1">{{Memória da conversa|Conversation memory}}</span> <b>62%</b></div>
  <progress class="ro-progress" value="62" max="100" aria-labelledby="medidor-1">62%</progress>
</div>` },
] },
];

/* Nomes dos ícones, na ordem do rosalba.css · Icon names, in rosalba.css order */
const ICONS = ['check', 'x', 'plus', 'minus', 'down', 'right', 'left', 'send', 'search', 'heart', 'heart-fill', 'spark', 'eye', 'eye-off', 'copy', 'upload', 'download', 'file', 'user', 'sliders', 'menu', 'bell', 'info', 'warn', 'error', 'ok', 'terminal', 'link', 'home', 'chart', 'calendar', 'trash', 'edit', 'moon', 'sun', 'logout', 'lock', 'mail', 'dots', 'globe', 'bag', 'message', 'stop', 'database', 'cart', 'image', 'zoom', 'folder', 'code', 'play', 'clock', 'refresh', 'palette', 'share', 'book', 'music'];

const EXAMPLES = [
  { file: 'examples/portfolio.html', pt: 'Portfólio', en: 'Portfolio', d: ['Apresentação, projetos, linha do tempo e contato.', 'Introduction, projects, timeline and contact.'] },
  { file: 'examples/landing.html', pt: 'Página de estúdio', en: 'Studio page', d: ['Barra do topo, moldura em arco, preços e dúvidas.', 'Navbar, arch frame, pricing and FAQ.'] },
  { file: 'examples/shop.html', pt: 'Loja', en: 'Shop', d: ['Produtos com filtro, carrinho que soma sozinho e galeria.', 'Products with a filter, a cart that adds up and a gallery.'] },
  { file: 'examples/dashboard.html', pt: 'Painel', en: 'Dashboard', d: ['Barra lateral, números, gráficos e tabela.', 'Sidebar, stats, charts and a table.'] },
  { file: 'examples/chat.html', pt: 'Chat com agente', en: 'Agent chat', d: ['Conversa, passos do agente e pedido de aprovação.', 'Conversation, agent steps and an approval request.'] },
  { file: 'examples/article.html', pt: 'Artigo', en: 'Article', d: ['Texto longo, índice, imagem e citação.', 'Long text, contents, an image and a quote.'] },
  { file: 'examples/settings.html', pt: 'Configurações', en: 'Settings', d: ['Abas, chaves, escolha de tema e confirmação.', 'Tabs, switches, theme choice and a confirmation.'] },
  { file: 'examples/login.html', pt: 'Entrada', en: 'Sign in', d: ['Campos, validação e divisória.', 'Fields, validation and a divider.'] },
  { file: 'examples/404.html', pt: 'Erro 404', en: 'Error 404', d: ['Para quando a página não existe mais.', 'For when a page is gone.'] },
];
