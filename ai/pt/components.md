# Peças da Rosalba

Copie o HTML daqui. Troque os textos, os `id` e os `name`; mantenha as classes, os `aria-` e os `data-ro-`.

## Base

As cores, letras e medidas que todas as peças usam. Mudou aqui, mudou em tudo.

### Cores

Cada cor tem uma versão para o tema escuro e outra para o claro. Use a variável, nunca o código da cor: assim, quando você troca a cor do kit, todas as peças mudam juntas.

```css
:root {
  --ro-accent: light-dark(#b83464, #f9a1a9);
  --ro-on-accent: light-dark(#ffffff, #2a1628);
}
```

### Tipografia

Bodoni em itálico para títulos, Instrument Sans para ler e JetBrains Mono para código.

```html
<div class="ro-stack">
  <h1 class="ro-display">Feito à mão</h1>
  <h2 class="ro-title">Título de seção</h2>
  <h3 class="ro-heading">Título de cartão</h3>
  <p class="ro-lead">Um parágrafo de abertura, maior e mais claro, para apresentar a página.</p>
  <p class="ro-text">Texto comum, com um <a class="ro-link" href="#tipografia">link</a>, um <code class="ro-mark">npm run dev</code> e uma tecla <kbd class="ro-kbd">Ctrl</kbd> <kbd class="ro-kbd">K</kbd>.</p>
</div>
```

### Ícones

Desenhados para o kit. Seguem o tamanho e a cor do texto. Clique em um para copiar.

```html
<i class="ro-i ro-i-heart" aria-hidden="true"></i>
```

### Espaços

Quatro classes para alinhar qualquer coisa. O espaço muda com a variável --gap.

```html
<div class="ro-grid" style="--min: 9rem">
  <div class="ro-card">ro-grid</div>
  <div class="ro-card">ro-grid</div>
  <div class="ro-card">ro-grid</div>
</div>
<div class="ro-row ro-row-between" style="margin-top: 1rem">
  <span class="ro-badge">ro-row</span>
  <span class="ro-badge">ro-row-between</span>
</div>
```

## Ações

Tudo o que a pessoa aperta. Ao passar o mouse, a linha dupla aparece: é a assinatura do kit.

### Botão

Um principal por tela. Os outros ficam mais discretos.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-primary">Criar projeto</button>
  <button class="ro-btn">Ver exemplo</button>
  <button class="ro-btn ro-btn-soft">Salvar rascunho</button>
  <button class="ro-btn ro-btn-ghost">Cancelar</button>
  <button class="ro-btn ro-btn-danger">Excluir</button>
</div>
```

### Tamanhos e estados

Três tamanhos, com ícone, desligado e carregando.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-primary ro-btn-sm">Pequeno</button>
  <button class="ro-btn ro-btn-primary">Médio</button>
  <button class="ro-btn ro-btn-primary ro-btn-lg">Grande</button>
</div>
<div class="ro-row" style="margin-top: 1rem">
  <button class="ro-btn"><i class="ro-i ro-i-download" aria-hidden="true"></i> Baixar</button>
  <button class="ro-btn" disabled>Desligado</button>
  <button class="ro-btn ro-btn-primary" aria-busy="true">Salvando</button>
</div>
```

### Botão de ícone

Sempre com aria-label, para quem usa leitor de tela saber o que ele faz.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-icon ro-btn-primary" aria-label="Novo" data-ro-tip="Novo"><i class="ro-i ro-i-plus"></i></button>
  <button class="ro-btn ro-btn-icon" aria-label="Editar" data-ro-tip="Editar"><i class="ro-i ro-i-edit"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="Avisos" data-ro-tip="Avisos"><i class="ro-i ro-i-bell"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="Trocar o tema" data-ro-tip="Trocar o tema" data-ro-theme><i class="ro-i ro-i-moon"></i></button>
</div>
```

### Grupo de botões

Para ações irmãs, que mexem na mesma coisa.

```html
<div class="ro-btn-group" role="group" aria-label="Editar o item">
  <button class="ro-btn"><i class="ro-i ro-i-edit" aria-hidden="true"></i> Editar</button>
  <button class="ro-btn"><i class="ro-i ro-i-copy" aria-hidden="true"></i> Duplicar</button>
  <button class="ro-btn"><i class="ro-i ro-i-trash" aria-hidden="true"></i> Excluir</button>
</div>
```

### Curtir

O coração enche ao clicar e o número acompanha.

```html
<button class="ro-like" aria-pressed="false" data-ro-toggle>
  <i class="ro-i ro-i-heart" aria-hidden="true"></i>
  <span class="ro-sr">Curtir</span> <span data-count>128</span>
</button>
```

### Copiar

Copia um texto fixo ou o que estiver em outro elemento, com data-ro-copy="#id".

```html
<div class="ro-input-group" style="max-width: 24rem">
  <input class="ro-input" id="link-copia" value="https://github.com/bru-z" readonly aria-label="Endereço">
  <button class="ro-btn ro-btn-icon ro-btn-sm" data-ro-copy="#link-copia" aria-label="Copiar endereço"><i class="ro-i ro-i-copy"></i></button>
</div>
```

## Formulários

Campos de verdade do navegador, só mais bonitos. Funcionam com o teclado e no celular.

### Campo de texto

Com nome, ajuda e ícone. O nome fica sempre visível.

```html
<div class="ro-stack" style="max-width: 24rem">
  <div class="ro-field">
    <label for="nome">Nome</label>
    <input class="ro-input" id="nome" autocomplete="name">
  </div>
  <div class="ro-field">
    <label for="email">E-mail</label>
    <div class="ro-input-group">
      <i class="ro-i ro-i-mail" aria-hidden="true"></i>
      <input class="ro-input" id="email" type="email" placeholder="voce@exemplo.com" aria-describedby="email-ajuda">
    </div>
    <p class="ro-help" id="email-ajuda">Só para enviar o recibo.</p>
  </div>
</div>
```

### Validação

Coloque data-ro-validate no formulário. O erro aparece ao enviar e some quando a pessoa corrige.

```html
<form class="ro-stack" data-ro-validate novalidate style="max-width: 24rem">
  <div class="ro-field">
    <label for="v-email">E-mail</label>
    <input class="ro-input" id="v-email" type="email" required>
    <p class="ro-error">Escreva um e-mail completo, como nome@site.com.</p>
  </div>
  <div class="ro-field">
    <label for="v-site">Endereço do site</label>
    <input class="ro-input" id="v-site" type="url" required>
    <p class="ro-error">O endereço precisa começar com https://.</p>
  </div>
  <button class="ro-btn ro-btn-primary">Enviar</button>
</form>
```

### Texto longo

Cresce enquanto a pessoa escreve e conta as letras.

```html
<div class="ro-field" style="max-width: 28rem">
  <label for="recado">Recado</label>
  <textarea class="ro-input" id="recado" maxlength="240">Oi! Queria um site para o meu ateliê de flores.</textarea>
  <span class="ro-counter" aria-hidden="true"></span>
</div>
```

### Seleção

A lista do próprio navegador, que abre do jeito certo no celular.

```html
<div class="ro-field" style="max-width: 20rem">
  <label for="tipo">Tipo de projeto</label>
  <div class="ro-select">
    <select class="ro-input" id="tipo">
      <option>Site</option>
      <option>Sistema</option>
      <option>Agente de IA</option>
      <option>Painel de dados</option>
    </select>
  </div>
</div>
```

### Caixa de seleção

Para marcar quantas quiser. A do meio está em “algumas”.

```html
<fieldset class="ro-field">
  <legend>O que incluir</legend>
  <label class="ro-check"><input type="checkbox" checked> Versão para celular</label>
  <label class="ro-check"><input type="checkbox" data-ro-indeterminate> Páginas internas</label>
  <label class="ro-check"><input type="checkbox"> Versão em inglês</label>
  <label class="ro-check"><input type="checkbox" disabled> Loja, em breve</label>
</fieldset>
```

### Opção única

Só uma por vez, marcada com um coração pequeno.

```html
<fieldset class="ro-field">
  <legend>Prazo</legend>
  <label class="ro-check"><input type="radio" name="prazo" checked> Este mês</label>
  <label class="ro-check"><input type="radio" name="prazo"> Nos próximos três meses</label>
  <label class="ro-check"><input type="radio" name="prazo"> Sem pressa</label>
</fieldset>
```

### Chave

Liga e desliga na hora, sem botão de salvar.

```html
<div style="max-width: 24rem">
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch" checked> Avisar por e-mail</label>
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch"> Modo silencioso</label>
</div>
```

### Cartões de escolha

Quando cada opção precisa de uma explicação curta.

```html
<div class="ro-choices" role="radiogroup" aria-label="Modo de resposta">
  <label class="ro-choice"><input type="radio" name="modo" checked><strong>Rápido</strong><span>Respostas curtas para o dia a dia.</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>Equilibrado</strong><span>Pensa um pouco antes de responder.</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>Profundo</strong><span>Para problemas longos e difíceis.</span></label>
</div>
```

### Controle segmentado

Troca a visão de uma tela, entre duas e quatro opções.

```html
<div class="ro-segmented" role="radiogroup" aria-label="Período">
  <label><input type="radio" name="periodo"> Semana</label>
  <label><input type="radio" name="periodo" checked> Mês</label>
  <label><input type="radio" name="periodo"> Ano</label>
</div>
```

### Controle deslizante

Para valores aproximados. O número acompanha.

```html
<div class="ro-field" style="max-width: 24rem">
  <div class="ro-row ro-row-between">
    <label class="ro-label" for="criatividade">Criatividade</label>
    <output for="criatividade" data-suffix="%">70%</output>
  </div>
  <input class="ro-slider" id="criatividade" type="range" value="70">
</div>
```

### Quantidade

Respeita o mínimo e o máximo do campo.

```html
<div class="ro-stepper">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Diminuir"><i class="ro-i ro-i-minus"></i></button>
  <input type="number" value="3" min="1" max="12" aria-label="Quantidade">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Aumentar"><i class="ro-i ro-i-plus"></i></button>
</div>
```

### Busca

Com a dica do atalho no canto.

```html
<form class="ro-input-group" role="search" style="max-width: 24rem">
  <i class="ro-i ro-i-search" aria-hidden="true"></i>
  <input class="ro-input" type="search" placeholder="Buscar projetos" aria-label="Buscar projetos">
  <kbd class="ro-kbd" aria-hidden="true">/</kbd>
</form>
```

### Senha

O olho mostra e esconde o que foi digitado.

```html
<div class="ro-field" style="max-width: 24rem">
  <label for="senha-1">Senha</label>
  <div class="ro-input-group">
    <input class="ro-input" id="senha-1" type="password" autocomplete="new-password">
    <button class="ro-btn ro-btn-icon ro-btn-sm" type="button" data-ro-password aria-pressed="false" aria-label="Mostrar a senha"><i class="ro-i ro-i-eye"></i></button>
  </div>
  <p class="ro-help">Pelo menos 12 letras, números ou sinais.</p>
</div>
```

### Código de acesso

Um campo só, desenhado como seis. Aceita colar e o preenchimento automático do celular.

```html
<div class="ro-field">
  <label for="codigo">Código de 6 números</label>
  <input class="ro-otp" id="codigo" inputmode="numeric" maxlength="6" autocomplete="one-time-code">
</div>
```

### Calendário

As setas andam pelos dias e Page Up e Page Down trocam o mês. data-min e data-max limitam as datas.

```html
<div class="ro-calendar" data-ro-calendar data-name="visita" data-value="2027-03-14" data-min="2027-03-02"></div>
```

### Campo de data

O calendário dentro de um balão. A data escolhida vai para o campo e para o formulário. Com data-required, o dia vira obrigatório.

```html
<div class="ro-field" style="max-width: 20rem">
  <span class="ro-label" id="data-nome">Dia da visita</span>
  <button class="ro-input ro-date" type="button" popovertarget="data-1" aria-labelledby="data-nome data-valor">
    <span id="data-valor" data-empty>Escolha um dia</span> <i class="ro-i ro-i-calendar" aria-hidden="true"></i>
  </button>
  <div class="ro-popover" id="data-1" popover>
    <div class="ro-calendar" data-ro-calendar data-name="visita"></div>
  </div>
</div>
```

### Campo com sugestões

Filtra enquanto a pessoa escreve, mesmo sem acento. Usa o datalist do próprio HTML.

```html
<div class="ro-field" style="max-width: 20rem">
  <label for="cidade">Cidade</label>
  <div class="ro-combo" data-ro-combo>
    <input class="ro-input" id="cidade" list="cidades" placeholder="Escreva ou escolha">
    <datalist id="cidades">
      <option value="Atenas"></option>
      <option value="Florença"></option>
      <option value="Lisboa"></option>
      <option value="Roma"></option>
      <option value="São Paulo"></option>
      <option value="Veneza"></option>
    </datalist>
  </div>
</div>
```

### Escolha de cor

Diga o nome de cada cor em aria-label, para quem não vê a cor.

```html
<fieldset class="ro-swatches">
  <legend>Acabamento</legend>
  <label style="--c: #f2a3b0"><input type="radio" name="cor" aria-label="Rosa" checked></label>
  <label style="--c: #f3efec"><input type="radio" name="cor" aria-label="Gesso"></label>
  <label style="--c: #4a2b46"><input type="radio" name="cor" aria-label="Ameixa"></label>
  <label style="--c: #b58a4c"><input type="radio" name="cor" aria-label="Bronze"></label>
</fieldset>
```

### Nota em corações

De um a cinco. Funciona com as setas do teclado.

```html
<fieldset class="ro-rating">
  <legend>O que achou?</legend>
  <label><input type="radio" name="nota" value="1" aria-label="1 coração"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="2" aria-label="2 corações"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="3" aria-label="3 corações"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="4" aria-label="4 corações" checked><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="5" aria-label="5 corações"><i class="ro-i ro-i-heart"></i></label>
</fieldset>
```

### Enviar arquivo

Clique ou arraste. O nome do arquivo aparece embaixo.

```html
<label class="ro-drop">
  <input type="file" multiple>
  <i class="ro-i ro-i-upload" aria-hidden="true"></i>
  <strong>Solte os arquivos aqui</strong>
  <span>ou clique para escolher, até 10 MB cada</span>
</label>
```

### Campo de etiquetas

Enter ou vírgula cria uma etiqueta. Apagar no campo vazio remove a última.

```html
<div class="ro-field" style="max-width: 28rem">
  <label for="assuntos">Assuntos</label>
  <div class="ro-tags" data-ro-tags="assuntos">
    <input id="assuntos" value="arte, história, código" placeholder="Escreva e aperte Enter">
  </div>
</div>
```

## Exibição

Peças para mostrar conteúdo: cartões, listas, código, textos que abrem e fecham.

### Cartão

Com ro-card-link, o cartão inteiro vira clicável sem perder a acessibilidade.

```html
<div class="ro-grid">
  <article class="ro-card ro-card-link">
    <h3 class="ro-heading"><a href="#cartao">Jornal pessoal</a></h3>
    <p>Uma edição por dia, escrita por IA com as fontes que você escolhe.</p>
    <div class="ro-card-foot"><span class="ro-badge">Python</span><span class="ro-badge">IA</span></div>
  </article>
  <article class="ro-card ro-card-framed">
    <h3 class="ro-heading">Em destaque</h3>
    <p>A moldura de linha dupla marca o que importa mais. Use em um só.</p>
    <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">Abrir</button></div>
  </article>
</div>
```

### Cartão com imagem

A primeira imagem encosta nas bordas sozinha.

```html
<article class="ro-card" style="max-width: 20rem">
  <img class="ro-card-media" src="sua-imagem.webp" alt="Busto do Davi de Michelangelo em tons de rosa" style="object-position: 50% 28%">
  <h3 class="ro-heading">Guia de arte</h3>
  <p class="ro-muted">Aponte a câmera para uma obra e ouça a história dela.</p>
</article>
```

### Cartão de preço

A lista usa corações: cheio para o que vem incluído, vazio para o que não vem.

```html
<div class="ro-card ro-card-framed" style="max-width: 20rem; margin: 6px">
  <h3 class="ro-heading">Estúdio</h3>
  <p class="ro-price"><strong>R$ 49</strong><span>por mês</span></p>
  <ul class="ro-ticks">
    <li>Projetos sem limite</li>
    <li>Três pessoas na equipe</li>
    <li data-off>Domínio próprio</li>
  </ul>
  <button class="ro-btn ro-btn-primary ro-btn-block">Assinar o Estúdio</button>
</div>
```

### Cartão de perfil

Foto em arco, como uma escultura no nicho.

```html
<div class="ro-card ro-profile" style="max-width: 19rem">
  <span class="ro-avatar ro-avatar-arch"><img src="sua-imagem.webp" alt=""></span>
  <h3 class="ro-heading">Davi, o modelo</h3>
  <p class="ro-muted">Mármore, 1504. Trabalha parado e nunca se atrasa.</p>
  <div class="ro-row"><button class="ro-btn ro-btn-primary ro-btn-sm">Seguir</button><button class="ro-btn ro-btn-sm">Mensagem</button></div>
</div>
```

### Selo

Um estado ou um número, em uma ou duas palavras.

```html
<div class="ro-row">
  <span class="ro-badge">Rascunho</span>
  <span class="ro-badge ro-badge-solid">Novo</span>
  <span class="ro-badge ro-badge-line">v0.1</span>
  <span class="ro-badge ro-badge-ok ro-badge-dot">No ar</span>
  <span class="ro-badge ro-badge-warn ro-badge-dot">Em revisão</span>
  <span class="ro-badge ro-badge-bad ro-badge-dot">Com erro</span>
  <span class="ro-badge ro-badge-info ro-badge-dot">Na fila</span>
</div>
```

### Etiqueta

Para filtrar, com aria-pressed, ou para remover, com o botão de fechar.

```html
<div class="ro-chips">
  <button class="ro-chip" aria-pressed="true" data-ro-toggle>Tudo</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>Sites</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>Agentes</button>
  <span class="ro-chip">Dados <button data-ro-dismiss aria-label="Remover Dados"><i class="ro-i ro-i-x"></i></button></span>
</div>
```

### Avatar

Com foto, iniciais, estado ou em grupo.

```html
<div class="ro-row" style="--gap: 1.25rem">
  <span class="ro-avatar ro-avatar-lg"><img src="sua-imagem.webp" alt="Davi"></span>
  <span class="ro-avatar" data-status="online" role="img" aria-label="Lia, disponível">L</span>
  <span class="ro-avatar" data-status="away" role="img" aria-label="Theo, ausente">T</span>
  <span class="ro-avatars" role="img" aria-label="Lia, Nina e mais 4">
    <span class="ro-avatar">L</span><span class="ro-avatar">N</span><span class="ro-avatar">+4</span>
  </span>
</div>
```

### Lista

Imagem ou ícone, texto e uma ação no fim da linha.

```html
<ul class="ro-list">
  <li><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>Design e pesquisa</small></div><button class="ro-btn ro-btn-sm">Convidar</button></li>
  <li><span class="ro-avatar">T</span><div><strong>Theo Ramos</strong><small>Dados e automação</small></div><button class="ro-btn ro-btn-sm">Convidar</button></li>
  <li><span class="ro-avatar">N</span><div><strong>Nina Prado</strong><small>Conteúdo</small></div><span class="ro-badge">Convidada</span></li>
</ul>
```

### Sanfona

Feita com details, do próprio HTML. Abrir uma fecha a outra.

```html
<div class="ro-accordion">
  <details name="duvidas" open>
    <summary>Preciso instalar alguma coisa?</summary>
    <p>Não. São dois arquivos: um de estilo e um de comportamento.</p>
  </details>
  <details name="duvidas">
    <summary>Funciona com React ou Vue?</summary>
    <p>Sim. As peças são classes de CSS. Depois de criar algo novo na tela, chame Rosalba.init().</p>
  </details>
  <details name="duvidas">
    <summary>Posso trocar o rosa por outra cor?</summary>
    <p>Pode. Mude --ro-accent e --ro-on-accent e tudo acompanha.</p>
  </details>
</div>
```

### Abas

As setas do teclado trocam de aba.

```html
<div data-ro-tabs>
  <div class="ro-tabs-list" role="tablist" aria-label="Detalhes do projeto">
    <button role="tab" aria-selected="true">Resumo</button>
    <button role="tab">Arquivos <span class="ro-badge">12</span></button>
    <button role="tab">Histórico</button>
  </div>
  <div class="ro-tabs-panel" role="tabpanel"><p>Site do ateliê, com loja e agenda. Entrega em março.</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>Doze arquivos, o último enviado ontem.</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>A capa foi aprovada na terça.</p></div>
</div>
```

### Dica

Aparece com o mouse ou com o teclado. Esc esconde. Nunca coloque só ali algo essencial.

```html
<button class="ro-btn" data-ro-tip="Publicado há 2 horas">Passe o mouse aqui</button>
```

### Balão

Abre perto do botão, com um conteúdo pequeno. Clicar fora fecha.

```html
<button class="ro-btn" popovertarget="balao-1">Como calculamos?</button>
<div class="ro-popover" id="balao-1" popover>
  <p><strong>Média dos últimos 30 dias</strong></p>
  <p class="ro-muted">Somamos as visitas e dividimos pelos dias com o site no ar.</p>
</div>
```

### Linha do tempo

Cada momento é uma pérola no fio.

```html
<ol class="ro-timeline">
  <li><time datetime="1501">1501</time><strong>O bloco é entregue</strong><p>Michelangelo recebe um mármore que outros dois escultores haviam deixado de lado.</p></li>
  <li><time datetime="1504">1504</time><strong>Davi fica pronto</strong><p>A estátua é colocada na praça, em frente ao palácio de Florença.</p></li>
  <li><time datetime="1873">1873</time><strong>Vai para a Academia</strong><p>A estátua passa para um museu coberto, onde está até hoje.</p></li>
</ol>
```

### Janela de código

Colore HTML, CSS, JavaScript e Python. Diga qual em data-lang: html, css ou code.

```html
<figure class="ro-code">
  <figcaption>bru.js <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy aria-label="Copiar código"><i class="ro-i ro-i-copy"></i></button></figcaption>
  <pre><code data-lang="code">// um pouco sobre mim
const bru = {
  faz: ['sites', 'sistemas', 'agentes de IA'],
  gosta: ['arte clássica', 'xadrez'],
};

criar(bru.faz[0]);</code></pre>
</figure>
```

### Terminal

Os comandos levam data-cmd e ganham o coração no começo da linha.

```html
<figure class="ro-code ro-term">
  <figcaption>terminal</figcaption>
  <pre><p data-cmd>git clone https://github.com/bru-z/aurora-gazette</p><p>Cloning into 'aurora-gazette'...</p><p data-cmd>cd aurora-gazette</p></pre>
</figure>
```

### Citação

Uma frase curta em destaque. Diga sempre de quem é.

```html
<figure class="ro-quote">
  <blockquote>Conhece-te a ti mesmo.</blockquote>
  <figcaption>Inscrição no templo de Apolo, em Delfos</figcaption>
</figure>
```

### Progresso

Em barra ou em anel. Sem valor, a barra fica em movimento.

```html
<div class="ro-row" style="--gap: 2rem">
  <div class="ro-ring" style="--v: 72" role="progressbar" aria-valuenow="72" aria-label="Curso">72%</div>
  <div class="ro-stack" style="flex: 1; min-width: 12rem">
    <progress class="ro-progress" value="40" max="100" aria-label="Enviando fotos">40%</progress>
    <progress class="ro-progress" aria-label="Preparando"></progress>
  </div>
</div>
```

### Carregando

O giro, o coração batendo ou o esqueleto no lugar do conteúdo.

```html
<div class="ro-row" style="--gap: 2rem">
  <span class="ro-spinner" role="status" aria-label="Carregando"></span>
  <span class="ro-spinner ro-spinner-heart" role="status" aria-label="Carregando"></span>
  <div class="ro-stack" style="flex: 1; min-width: 12rem; --gap: .6rem" aria-hidden="true">
    <span class="ro-skeleton" style="width: 45%"></span><span class="ro-skeleton"></span><span class="ro-skeleton" style="width: 80%"></span>
  </div>
</div>
```

### Tela vazia

Diz o que vai aparecer ali e como começar.

```html
<div class="ro-empty">
  <span class="ro-empty-arch"><i class="ro-i ro-i-heart" aria-hidden="true"></i></span>
  <h3 class="ro-heading">Nenhum favorito ainda</h3>
  <p>Toque no coração de um projeto para guardar aqui.</p>
  <button class="ro-btn ro-btn-primary">Ver projetos</button>
</div>
```

### Divisória de pérolas

Separa partes de uma página. Com ro-divider-line, vira uma linha simples.

```html
<div class="ro-stack" style="--gap: 2rem">
  <div class="ro-divider" role="separator"><i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></div>
  <div class="ro-divider ro-divider-line">ou entre com e-mail</div>
</div>
```

### Moldura em arco

Para retratos e esculturas. Fica melhor com fundo transparente.

```html
<figure class="ro-arch" style="max-width: 14rem">
  <img src="sua-imagem.webp" alt="Busto do Davi de Michelangelo em tons de rosa">
</figure>
```

### Carrossel

Desliza com o dedo, com a roda do mouse ou com os botões.

```html
<div class="ro-carousel">
  <div class="ro-carousel-track">
    <div class="ro-card"><h3 class="ro-heading">Sites</h3><p class="ro-muted">Páginas que explicam bem o que você faz.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Sistemas</h3><p class="ro-muted">Cadastros, agendas e rotinas em um só lugar.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Agentes</h3><p class="ro-muted">Tarefas repetidas feitas enquanto você descansa.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Painéis</h3><p class="ro-muted">Os números do mês em uma tela.</p></div>
  </div>
  <div class="ro-carousel-nav">
    <button class="ro-btn ro-btn-icon" data-ro-slide="-1" aria-label="Anterior"><i class="ro-i ro-i-left"></i></button>
    <button class="ro-btn ro-btn-icon" data-ro-slide="1" aria-label="Próximo"><i class="ro-i ro-i-right"></i></button>
  </div>
</div>
```

### Galeria com zoom

Clique em uma foto para ampliar. As setas passam para a próxima.

```html
<ul class="ro-gallery" data-ro-gallery>
  <li><a href="sua-imagem.webp"><img src="sua-imagem.webp" alt="O busto do Davi visto de frente"></a></li>
  <li><a href="sua-imagem.webp"><img src="sua-imagem.webp" alt="Detalhe dos olhos"></a></li>
  <li><a href="sua-imagem.webp"><img src="sua-imagem.webp" alt="Detalhe dos cachos"></a></li>
  <li><a href="sua-imagem.webp"><img src="sua-imagem.webp" alt="O busto de perfil"></a></li>
</ul>
```

### Antes e depois

Arraste para comparar duas imagens do mesmo tamanho. Também funciona com as setas.

```html
<figure class="ro-compare" style="max-width: 18rem">
  <img src="sua-imagem.webp" alt="O busto em gesso branco">
  <img src="sua-imagem.webp" alt="O mesmo busto em rosa">
  <input type="range" value="50" aria-label="Comparar as duas imagens">
</figure>
```

### Quadro de tarefas

Arraste com o mouse ou use as setinhas, que também servem para o celular e o teclado.

```html
<div class="ro-board">
  <section class="ro-board-col">
    <h3>Para fazer <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>Escolher as fotos da capa</p><footer><span class="ro-badge ro-badge-info">Design</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Mover para a coluna anterior"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Mover para a próxima coluna"><i class="ro-i ro-i-right"></i></button></div></footer></article>
    <article class="ro-task"><p>Traduzir os textos</p><footer><span class="ro-badge ro-badge-warn">Conteúdo</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Mover para a coluna anterior"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Mover para a próxima coluna"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>Fazendo <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>Montar a página da loja</p><footer><span class="ro-badge ro-badge-ok">Código</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Mover para a coluna anterior"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Mover para a próxima coluna"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>Pronto <span class="ro-badge" data-count></span></h3>
  </section>
</div>
```

### Árvore de arquivos

Mostra pastas e arquivos de um projeto. Clique na pasta para abrir.

```html
<ul class="ro-tree">
  <li><details open><summary>meu-site</summary>
    <ul>
      <li><details><summary>fonts</summary><ul><li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> bodoni-moda.woff2</span></li></ul></details></li>
      <li><span aria-current="true"><i class="ro-i ro-i-file" aria-hidden="true"></i> index.html</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.css</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.js</span></li>
    </ul>
  </details></li>
</ul>
```

## Navegação

Para a pessoa saber onde está e como chegar no resto.

### Barra do topo

Quando falta espaço, os links vão para o menu.

```html
<header class="ro-navbar">
  <div class="ro-navbar-in">
    <a class="ro-brand" href="#barra-topo">Flora <i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></a>
    <button class="ro-btn ro-btn-icon ro-btn-ghost ro-navbar-toggle" aria-expanded="false" aria-label="Menu"><i class="ro-i ro-i-menu"></i></button>
    <nav class="ro-navbar-links" aria-label="Principal">
      <a href="#barra-topo" aria-current="page">Início</a>
      <a href="#barra-topo">Trabalhos</a>
      <a href="#barra-topo">Sobre</a>
      <a class="ro-btn ro-btn-primary ro-btn-sm" href="#barra-topo">Pedir orçamento</a>
    </nav>
  </div>
</header>
```

### Barra lateral

Para sistemas, com grupos, ícones e contagem.

```html
<nav class="ro-sidebar" aria-label="Sistema">
  <a class="ro-brand" href="#barra-lado">Flora</a>
  <a href="#barra-lado" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> Início</a>
  <a href="#barra-lado"><i class="ro-i ro-i-message" aria-hidden="true"></i> Conversas <span class="ro-badge">3</span></a>
  <a href="#barra-lado"><i class="ro-i ro-i-chart" aria-hidden="true"></i> Números</a>
  <p class="ro-sidebar-label">Conta</p>
  <a href="#barra-lado"><i class="ro-i ro-i-user" aria-hidden="true"></i> Perfil</a>
  <a href="#barra-lado"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Ajustes</a>
</nav>
```

### Caminho

Mostra em que parte do site a página está.

```html
<nav aria-label="Caminho">
  <ol class="ro-crumbs">
    <li><a href="#caminho">Projetos</a></li>
    <li><a href="#caminho">Sites</a></li>
    <li aria-current="page">Ateliê de flores</li>
  </ol>
</nav>
```

### Paginação

Para listas longas, divididas em páginas.

```html
<nav aria-label="Páginas">
  <ul class="ro-pages">
    <li><a href="#paginacao" aria-label="Página anterior"><i class="ro-i ro-i-left"></i></a></li>
    <li><a href="#paginacao">1</a></li>
    <li><a href="#paginacao" aria-current="page">2</a></li>
    <li><a href="#paginacao">3</a></li>
    <li><span>…</span></li>
    <li><a href="#paginacao">9</a></li>
    <li><a href="#paginacao" aria-label="Próxima página"><i class="ro-i ro-i-right"></i></a></li>
  </ul>
</nav>
```

### Etapas

Para processos com ordem certa. data-done marca o que já passou.

```html
<ol class="ro-steps">
  <li data-done>Conversa</li>
  <li data-done>Desenho</li>
  <li aria-current="step">Construção</li>
  <li>No ar</li>
</ol>
```

### Menu

Abre onde houver espaço. As setas andam pelos itens.

```html
<button class="ro-btn" popovertarget="menu-1">Opções <i class="ro-i ro-i-down" aria-hidden="true"></i></button>
<div class="ro-menu" id="menu-1" popover>
  <button><i class="ro-i ro-i-edit" aria-hidden="true"></i> Renomear</button>
  <button><i class="ro-i ro-i-copy" aria-hidden="true"></i> Duplicar</button>
  <button><i class="ro-i ro-i-link" aria-hidden="true"></i> Copiar link</button>
  <hr>
  <button data-danger><i class="ro-i ro-i-trash" aria-hidden="true"></i> Excluir</button>
</div>
```

### Busca rápida

Uma busca para ir a qualquer lugar. Com data-ro-hotkey="k", abre com Ctrl+K. A deste site é ela.

```html
<button class="ro-btn" data-ro-open="#comandos-1"><i class="ro-i ro-i-search" aria-hidden="true"></i> Abrir a busca</button>
<dialog class="ro-command" id="comandos-1" aria-label="Busca rápida">
  <div class="ro-command-search"><i class="ro-i ro-i-search" aria-hidden="true"></i><input placeholder="O que você procura?" aria-label="Buscar"></div>
  <div class="ro-command-list">
    <p>Criar</p>
    <button><i class="ro-i ro-i-plus" aria-hidden="true"></i> Novo projeto</button>
    <button><i class="ro-i ro-i-message" aria-hidden="true"></i> Nova conversa</button>
    <p>Ir para</p>
    <a href="#comandos"><i class="ro-i ro-i-chart" aria-hidden="true"></i> Números</a>
    <a href="#comandos"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Ajustes</a>
    <div class="ro-command-none" hidden>Nada com esse nome. Tente uma palavra mais curta.</div>
  </div>
</dialog>
```

### Barra de baixo

O menu principal no celular, perto do polegar. De três a cinco itens.

```html
<nav class="ro-tabbar" aria-label="Menu do celular" style="max-width: 24rem">
  <a href="#barra-baixo" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> Início</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-search" aria-hidden="true"></i> Buscar</a>
  <button class="ro-tabbar-main"><span><i class="ro-i ro-i-plus" aria-hidden="true"></i></span> Criar</button>
  <a href="#barra-baixo"><i class="ro-i ro-i-heart" aria-hidden="true"></i> Favoritos</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-user" aria-hidden="true"></i> Perfil</a>
</nav>
```

### Rodapé

Uma apresentação curta e até três colunas de links.

```html
<footer class="ro-footer">
  <div class="ro-footer-in">
    <div><a class="ro-brand" href="#rodape">Flora</a><p>Sites e sistemas para pequenos ateliês.</p></div>
    <ul><li>Estúdio</li><li><a href="#rodape">Trabalhos</a></li><li><a href="#rodape">Sobre</a></li></ul>
    <ul><li>Ajuda</li><li><a href="#rodape">Dúvidas</a></li><li><a href="#rodape">Contato</a></li></ul>
    <ul><li>Links</li><li><a href="https://github.com/bru-z">GitHub</a></li></ul>
  </div>
</footer>
```

## Janelas e avisos

O que aparece por cima da tela para contar algo ou pedir uma decisão.

### Alerta

Quatro tipos, sempre com ícone e texto, nunca só com a cor.

```html
<div class="ro-stack">
  <div class="ro-alert ro-alert-ok"><i class="ro-i ro-i-ok" aria-hidden="true"></i><div><strong>Site publicado</strong><p>Pode levar alguns minutos para aparecer para todo mundo.</p></div></div>
  <div class="ro-alert ro-alert-info"><i class="ro-i ro-i-info" aria-hidden="true"></i><div><strong>Nova versão disponível</strong></div></div>
  <div class="ro-alert ro-alert-warn"><i class="ro-i ro-i-warn" aria-hidden="true"></i><div><strong>O domínio vence em 5 dias</strong></div></div>
  <div class="ro-alert ro-alert-bad" role="alert"><i class="ro-i ro-i-error" aria-hidden="true"></i><div><strong>A foto não foi enviada</strong><p>Ela tem mais de 10 MB. Diminua e envie de novo.</p></div><button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-dismiss aria-label="Fechar"><i class="ro-i ro-i-x"></i></button></div>
</div>
```

### Aviso rápido

Some em cinco segundos, mas espera se o mouse estiver em cima.

```html
<div class="ro-row">
  <button class="ro-btn" data-ro-toast='{"title":"Rascunho salvo","type":"ok"}'>Salvar rascunho</button>
  <button class="ro-btn" data-ro-toast='{"title":"Sem internet","text":"Vamos tentar de novo sozinhos.","type":"bad"}'>Mostrar um erro</button>
</div>
```

```js
Rosalba.toast({
  title: 'Projeto arquivado',
  type: 'ok',
  action: { label: 'Desfazer', run: () => desfazer() },
});
```

### Janela

Usa dialog, do próprio HTML: prende o foco, fecha com Esc ou clicando fora.

```html
<button class="ro-btn ro-btn-primary" data-ro-open="#janela-1">Convidar alguém</button>
<dialog class="ro-modal" id="janela-1" aria-labelledby="janela-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="janela-1-titulo">Convidar para o projeto</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="Fechar"><i class="ro-i ro-i-x"></i></button>
  </div>
  <p>A pessoa recebe um link por e-mail e pode comentar, mas não editar.</p>
  <div class="ro-field"><label for="convite">E-mail</label><input class="ro-input" id="convite" type="email"></div>
  <div class="ro-modal-foot">
    <button class="ro-btn" data-ro-close>Cancelar</button>
    <button class="ro-btn ro-btn-primary" data-ro-close data-ro-toast='{"title":"Convite enviado","type":"ok"}'>Enviar convite</button>
  </div>
</dialog>
```

### Confirmação

Uma pergunta antes de algo sem volta. O foco começa em cancelar.

```html
<button class="ro-btn ro-btn-danger" id="excluir-1">Excluir projeto</button>
```

```js
const botao = document.querySelector('#excluir-1');
botao.onclick = async () => {
  const sim = await Rosalba.confirm({
    title: 'Excluir este projeto?',
    text: 'Os 12 arquivos somem para sempre.',
    yes: 'Excluir', danger: true,
  });
  if (sim) Rosalba.toast({ title: 'Projeto excluído' });
};
```

### Gaveta

Entra pela lateral, para detalhes e filtros. ro-drawer-left muda o lado.

```html
<button class="ro-btn" data-ro-open="#gaveta-1"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Filtros</button>
<dialog class="ro-drawer" id="gaveta-1" aria-labelledby="gaveta-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="gaveta-1-titulo">Filtros</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="Fechar"><i class="ro-i ro-i-x"></i></button>
  </div>
  <fieldset class="ro-field">
    <legend>Tipo</legend>
    <label class="ro-check"><input type="checkbox" checked> Sites</label>
    <label class="ro-check"><input type="checkbox"> Agentes</label>
  </fieldset>
  <button class="ro-btn ro-btn-primary ro-btn-block" data-ro-close style="margin-top: 1.5rem">Aplicar filtros</button>
</dialog>
```

### Faixa de aviso

No topo do site, para uma novidade de cada vez.

```html
<div class="ro-banner" role="region" aria-label="Novidade">
  <p>A versão 0.1 saiu. <a href="#faixa">Ver o que mudou</a></p>
  <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Fechar"><i class="ro-i ro-i-x"></i></button>
</div>
```

### Aviso de cookies

As duas respostas têm o mesmo peso. Fica no canto da tela; aqui, data-static prende no lugar. A escolha chega no evento ro:consent.

```html
<section class="ro-consent" data-static aria-labelledby="cookies-1">
  <h2 class="ro-heading" id="cookies-1">Podemos contar as visitas?</h2>
  <p>Usamos um cookie para saber quais páginas ajudam mais. O site funciona igual se você disser não.</p>
  <div class="ro-row">
    <button class="ro-btn" data-ro-consent="no">Não, obrigada</button>
    <button class="ro-btn" data-ro-consent="yes">Pode contar</button>
  </div>
</section>
```

## Loja

Para vender peças, planners, arte ou serviços. O pagamento fica por conta do serviço que você escolher.

### Produto

Foto grande, nome e preço. O coração guarda nos favoritos.

```html
<div class="ro-grid" style="--min: 11rem; --gap: 1.5rem">
  <article class="ro-product">
    <span class="ro-badge ro-badge-solid">Novo</span>
    <button class="ro-like" data-ro-toggle aria-pressed="false" aria-label="Guardar o busto rosa"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="sua-imagem.webp" alt=""></a>
    <h3><a href="#produto">Busto rosa, 28 cm</a></h3>
    <p>R$ 189</p>
    <button class="ro-btn ro-btn-sm">Pôr no carrinho</button>
  </article>
  <article class="ro-product">
    <button class="ro-like" data-ro-toggle aria-pressed="true" aria-label="Guardar a impressão Cachos"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="sua-imagem.webp" alt=""></a>
    <h3><a href="#produto">Cachos, impressão 30 x 40</a></h3>
    <p>R$ 59 <del>R$ 79</del></p>
    <button class="ro-btn ro-btn-sm">Pôr no carrinho</button>
  </article>
</div>
```

### Carrinho

Soma sozinho quando a quantidade muda. O total chega no evento ro:cart.

```html
<div class="ro-cart" data-ro-cart data-currency="BRL" style="max-width: 28rem">
  <ul>
    <li data-price="189">
      <img src="sua-imagem.webp" alt="">
      <div><strong>Busto rosa</strong><small>28 cm</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Diminuir"><i class="ro-i ro-i-minus"></i></button><input type="number" value="1" min="1" max="9" aria-label="Quantidade do busto rosa"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Aumentar"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>Tirar</button>
      </div>
    </li>
    <li data-price="59">
      <img src="sua-imagem.webp" alt="">
      <div><strong>Cachos</strong><small>Impressão 30 x 40</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Diminuir"><i class="ro-i ro-i-minus"></i></button><input type="number" value="2" min="1" max="9" aria-label="Quantidade de Cachos"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Aumentar"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>Tirar</button>
      </div>
    </li>
  </ul>
  <p class="ro-cart-total">Total <b data-total></b></p>
  <button class="ro-btn ro-btn-primary ro-btn-lg ro-btn-block">Ir para o pagamento</button>
  <p class="ro-cart-none ro-muted">Seu carrinho está vazio.</p>
</div>
```

### Depoimento

A nota em corações aceita metades, com --v. Use só palavras de clientes de verdade.

```html
<figure class="ro-card ro-testimonial" style="max-width: 26rem; margin: 0">
  <span class="ro-hearts" style="--v: 4.5" role="img" aria-label="4,5 de 5 corações"></span>
  <blockquote>Chegou inteiro, bem embalado, e ficou lindo na estante. Só demorou dois dias a mais.</blockquote>
  <footer><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>Comprou o busto rosa</small></div></footer>
</figure>
```

## Dados

Os gráficos leem uma tabela comum. Sem JavaScript, a tabela aparece no lugar. As cores foram testadas para daltonismo.

### Número do mês

O valor, a comparação e a tendência. data-down pinta a queda.

```html
<div class="ro-grid" style="--min: 12rem">
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">Visitas</span>
    <span class="ro-stat-value">8.420</span>
    <span class="ro-stat-delta"><b>+12%</b> em relação a novembro</span>
    <svg class="ro-spark" data-ro-spark="4,5,4,6,5,7,6,8,7,9,10,12"></svg>
  </div>
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">Pedidos</span>
    <span class="ro-stat-value">312</span>
    <span class="ro-stat-delta" data-down><b>−4%</b> em relação a novembro</span>
    <svg class="ro-spark" data-ro-spark="9,10,8,9,11,10,9,8,9,8,7,8"></svg>
  </div>
</div>
```

### Gráfico de linha

Passe o mouse, toque ou use as setas para ver cada ponto.

```html
<figure class="ro-chart" data-type="line">
  <figcaption>Visitas por mês</figcaption>
  <table>
    <thead><tr><th>Mês</th><th>Site</th><th>Loja</th></tr></thead>
    <tbody>
      <tr><th>jul</th><td>5.100</td><td>2.300</td></tr>
      <tr><th>ago</th><td>5.900</td><td>2.150</td></tr>
      <tr><th>set</th><td>6.400</td><td>2.800</td></tr>
      <tr><th>out</th><td>6.200</td><td>3.400</td></tr>
      <tr><th>nov</th><td>7.500</td><td>3.900</td></tr>
      <tr><th>dez</th><td>8.420</td><td>4.700</td></tr>
    </tbody>
  </table>
</figure>
```

### Gráfico de colunas

Para comparar períodos. A coluna mais alta mostra o valor.

```html
<figure class="ro-chart" data-type="columns">
  <figcaption>Pedidos por dia</figcaption>
  <table>
    <thead><tr><th>Dia</th><th>Pedidos</th></tr></thead>
    <tbody>
      <tr><th>seg</th><td>32</td></tr>
      <tr><th>ter</th><td>41</td></tr>
      <tr><th>qua</th><td>38</td></tr>
      <tr><th>qui</th><td>47</td></tr>
      <tr><th>sex</th><td>63</td></tr>
      <tr><th>sáb</th><td>58</td></tr>
      <tr><th>dom</th><td>33</td></tr>
    </tbody>
  </table>
</figure>
```

### Gráfico de barras

Para comparar nomes. Já coloque na ordem, do maior para o menor.

```html
<figure class="ro-chart" data-type="bars">
  <figcaption>De onde vêm as visitas</figcaption>
  <table>
    <thead><tr><th>Origem</th><th>Visitas</th></tr></thead>
    <tbody>
      <tr><th>Busca</th><td>3.900</td></tr>
      <tr><th>Redes sociais</th><td>2.450</td></tr>
      <tr><th>Direto</th><td>1.320</td></tr>
      <tr><th>E-mail</th><td>750</td></tr>
    </tbody>
  </table>
</figure>
```

### Gráfico de rosca

Partes de um todo, em até quatro fatias.

```html
<figure class="ro-chart" data-type="donut">
  <figcaption>Projetos por tipo</figcaption>
  <table>
    <thead><tr><th>Tipo</th><th>Projetos</th></tr></thead>
    <tbody>
      <tr><th>Sites</th><td>14</td></tr>
      <tr><th>Sistemas</th><td>9</td></tr>
      <tr><th>Agentes</th><td>7</td></tr>
      <tr><th>Painéis</th><td>4</td></tr>
    </tbody>
  </table>
</figure>
```

### Mapa de calor

No estilo do quadradinho de contribuições. --n vai de 0 a 4.

```html
<div class="ro-heat" role="img" aria-label="Atividade nas últimas semanas">
  <i style="--n: 0"></i><i style="--n: 2"></i><i style="--n: 4"></i><i style="--n: 1"></i>
  <!-- um <i> por dia, sete por coluna -->
</div>
```

### Tabela

Clique no título da coluna para ordenar. Com data-ro-sort="number", ordena como número.

```html
<div class="ro-table-wrap">
  <table class="ro-table">
    <caption>Projetos</caption>
    <thead><tr><th scope="col" data-ro-sort>Nome</th><th scope="col" data-ro-sort>Situação</th><th scope="col" class="ro-num" data-ro-sort="number">Horas</th></tr></thead>
    <tbody>
      <tr><th scope="row">Ateliê de flores</th><td><span class="ro-badge ro-badge-ok ro-badge-dot">No ar</span></td><td class="ro-num">42</td></tr>
      <tr><th scope="row">Agenda da clínica</th><td><span class="ro-badge ro-badge-warn ro-badge-dot">Em revisão</span></td><td class="ro-num">118</td></tr>
      <tr><th scope="row">Leitor de notas</th><td><span class="ro-badge ro-badge-info ro-badge-dot">Na fila</span></td><td class="ro-num">7</td></tr>
    </tbody>
  </table>
</div>
```

## Inteligência artificial

As peças de um chat e de um agente: a conversa, o que ele está fazendo e o que ele precisa que você aprove.

### Conversa

A pessoa fica no balão rosa. A IA escreve direto na página, com espaço para respostas longas.

```html
<ol class="ro-chat">
  <li class="ro-msg ro-msg-me">Quem fez o Davi?</li>
  <li class="ro-msg">
    <span class="ro-avatar ro-avatar-sm" aria-hidden="true">R</span>
    <div class="ro-msg-body">
      <p>Michelangelo, entre 1501 e 1504, em Florença. Ele tinha 26 anos quando começou.</p>
      <div class="ro-msg-actions">
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy="Michelangelo, entre 1501 e 1504, em Florença." aria-label="Copiar"><i class="ro-i ro-i-copy"></i></button>
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-toggle aria-pressed="false" aria-label="Gostei"><i class="ro-i ro-i-heart"></i></button>
      </div>
    </div>
  </li>
</ol>
```

### Pensando

Três pontinhos e, se der, o que está acontecendo.

```html
<span class="ro-thinking" role="status">Lendo o catálogo do museu</span>
```

### Resposta aos poucos

Escreve palavra por palavra, com Rosalba.stream(). Para quem prefere menos movimento, aparece de uma vez.

```html
<div class="ro-stack">
  <p class="ro-text" id="resposta-1" style="min-height: 3.2em">Aperte o botão para ver a resposta chegando.</p>
  <div><button class="ro-btn" id="responder-1"><i class="ro-i ro-i-play" aria-hidden="true"></i> Ver a resposta</button></div>
</div>
```

```js
document.querySelector('#responder-1').onclick = () => Rosalba.stream(
  document.querySelector('#resposta-1'),
  'O Davi olha para o lado porque está de olho em Golias. É o instante antes da pedra.',
);
```

### Caixa de mensagem

Enter envia e Shift+Enter pula a linha. O texto chega no evento ro:send.

```html
<form class="ro-composer" id="escrever-1">
  <textarea rows="1" placeholder="Pergunte sobre uma obra" aria-label="Mensagem"></textarea>
  <div class="ro-composer-bar">
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="Anexar arquivo"><i class="ro-i ro-i-plus"></i></button>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="Ferramentas"><i class="ro-i ro-i-sliders"></i></button>
    <button class="ro-btn ro-btn-primary ro-btn-icon" aria-label="Enviar"><i class="ro-i ro-i-send"></i></button>
  </div>
</form>
```

```js
document.querySelector('#escrever-1')
  .addEventListener('ro:send', e => Rosalba.toast({ title: e.detail }));
```

### Anexos

Arquivos que vão junto com a mensagem, com o envio em andamento.

```html
<ul class="ro-files">
  <li><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>fachada.jpg</strong><small>2,4 MB</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Tirar fachada.jpg"><i class="ro-i ro-i-x"></i></button></li>
  <li><i class="ro-i ro-i-file" aria-hidden="true"></i><strong>catalogo-2027.pdf</strong><small>Enviando, 60%</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Cancelar catalogo-2027.pdf"><i class="ro-i ro-i-x"></i></button><progress class="ro-progress" value="60" max="100" aria-label="Envio de catalogo-2027.pdf"></progress></li>
</ul>
```

### Sugestões

Ajudam a começar quando a pessoa ainda não sabe o que perguntar.

```html
<div class="ro-chips">
  <button class="ro-chip"><i class="ro-i ro-i-spark" aria-hidden="true"></i> Explique esta escultura</button>
  <button class="ro-chip"><i class="ro-i ro-i-calendar" aria-hidden="true"></i> Monte um roteiro de museus</button>
  <button class="ro-chip"><i class="ro-i ro-i-globe" aria-hidden="true"></i> Compare Grécia e Roma</button>
</div>
```

### Passo do agente

Mostra o que o agente está fazendo. Clique para ver os detalhes.

```html
<div class="ro-tools">
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-search" aria-hidden="true"></i> Buscou no acervo <span class="ro-badge ro-badge-ok">Pronto</span></summary>
    <div>Encontrou 3 obras com “Davi” no título.</div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-database" aria-hidden="true"></i> Salvando no banco <span class="ro-spinner" role="status" aria-label="Em andamento"></span></summary>
    <div><code class="ro-mark">INSERT INTO works …</code></div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-mail" aria-hidden="true"></i> Enviar o resumo <span class="ro-badge ro-badge-bad">Falhou</span></summary>
    <div>O endereço de e-mail não existe. Corrija e tente de novo.</div>
  </details>
</div>
```

### Mapa de agentes

Quem passa o trabalho para quem, em data-to. O caminho até quem está trabalhando fica em movimento.

```html
<div class="ro-flow" data-ro-flow>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pedido" data-to="no-pesquisa no-imagens"><i class="ro-i ro-i-message" aria-hidden="true"></i><strong>Recepção</strong><small>Entendeu o pedido</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pesquisa" data-state="running" data-to="no-revisao"><i class="ro-i ro-i-search" aria-hidden="true"></i><strong>Pesquisa</strong><small>Lendo 6 fontes</small></li>
    <li class="ro-node" id="no-imagens" data-to="no-revisao"><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>Imagens</strong><small>Pronto</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-revisao" data-state="waiting"><i class="ro-i ro-i-ok" aria-hidden="true"></i><strong>Revisão</strong><small>Esperando a pesquisa</small></li>
  </ul>
</div>
```

### Mudanças no código

O que o agente quer tirar e colocar. Cada linha é um span, com data-del ou data-add.

```html
<figure class="ro-code ro-diff">
  <figcaption>rosalba.css</figcaption>
  <pre><code data-lang="css">
    <span>.ro-btn {</span>
    <span data-del>  border-radius: 4px;</span>
    <span data-add>  border-radius: var(--ro-r);</span>
    <span>}</span>
  </code></pre>
</figure>
```

### Pedido de aprovação

Para o agente parar e perguntar antes de algo importante.

```html
<section class="ro-card ro-approval" aria-labelledby="aprovacao-1">
  <header id="aprovacao-1"><i class="ro-i ro-i-lock" aria-hidden="true"></i> O agente quer enviar um e-mail</header>
  <p>Para 48 pessoas da lista “Novidades”, com o assunto “Loja aberta”.</p>
  <div class="ro-row">
    <button class="ro-btn ro-btn-primary">Enviar agora</button>
    <button class="ro-btn">Ver o e-mail</button>
    <button class="ro-btn ro-btn-ghost">Não enviar</button>
  </div>
</section>
```

### Cartão de agente

Quem é, o que sabe usar e se está trabalhando.

```html
<article class="ro-card ro-agent" style="max-width: 26rem">
  <span class="ro-avatar ro-avatar-lg" data-status="online" aria-hidden="true"><i class="ro-i ro-i-spark"></i></span>
  <h3 class="ro-heading">Bibliotecária</h3>
  <p class="ro-muted">Lê, resume e organiza documentos.</p>
  <div class="ro-chips"><span class="ro-badge">Busca</span><span class="ro-badge">Arquivos</span><span class="ro-badge">Banco de dados</span></div>
  <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">Conversar</button><button class="ro-btn ro-btn-sm">Ajustar</button></div>
</article>
```

### Fontes

De onde veio a resposta, na ordem em que foi citada.

```html
<ul class="ro-sources">
  <li><a href="#fontes">Galeria da Academia</a></li>
  <li><a href="#fontes">Enciclopédia de arte</a></li>
</ul>
```

### Medidor de uso

Quanto da conversa ou do plano já foi usado.

```html
<div class="ro-meter" style="max-width: 22rem">
  <div><span id="medidor-1">Memória da conversa</span> <b>62%</b></div>
  <progress class="ro-progress" value="62" max="100" aria-labelledby="medidor-1">62%</progress>
</div>
```
