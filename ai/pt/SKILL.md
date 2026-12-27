---
name: rosalba
description: Monta páginas e telas com a Rosalba, um kit de componentes prontos em HTML, CSS e JavaScript puros. Use quando a pessoa pedir um site, uma página, um painel, um formulário ou uma tela de chat com a Rosalba, ou quando o projeto já tiver o arquivo rosalba.css.
---

# Rosalba

A Rosalba tem 92 componentes em `rosalba.css` e `rosalba.js`, sem dependências e sem etapa de build. O HTML de cada peça está em `components.md`, ou logo abaixo deste texto quando os dois vêm juntos.

## Como trabalhar

1. Entenda para que serve a página, qual é a ação principal dela e qual é a cor da pessoa ou da marca.
2. Escolha as peças em `components.md`. Leia o trecho da peça antes de usar: não invente classes que não estão lá.
3. Monte a página, com textos de verdade sobre o assunto da pessoa. Nada de "lorem ipsum".
4. Escreva CSS próprio só para o arranjo da página (colunas, espaços), sempre com as variáveis do kit.
5. Passe pela lista do final antes de entregar.
6. Entregue o código inteiro em um único bloco de código (```` ```html ````), para a pessoa copiar pelo botão.

## Base de uma página

```html
<!doctype html>
<html lang="pt-BR" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nome da página</title>
<link rel="stylesheet" href="rosalba.css">
</head>
<body class="ro">
  <main class="ro-container ro-stack" style="--gap: 4.5rem; padding-block: 4rem">
    <section class="ro-stack" style="--gap: 1.25rem">
      <h1 class="ro-display">Título da página</h1>
      <p class="ro-lead">Uma frase que explica a página.</p>
      <div class="ro-row"><a class="ro-btn ro-btn-primary" href="#parte">Ação principal</a></div>
    </section>
    <section class="ro-stack" style="--gap: 1.5rem" id="parte">
      <h2 class="ro-title">Título da seção</h2>
      <!-- peças -->
    </section>
  </main>
  <script src="rosalba.js"></script>
</body>
</html>
```

`rosalba.css` procura as letras na pasta `fonts/`, ao lado dele. `data-theme` pode ser `dark`, `light` ou `auto`.

## A cor da página

Preto e rosa é só o padrão do kit. Use a cor que a pessoa pediu ou a da marca dela. Se ela não disse, pergunte uma vez; sem resposta, fique com o padrão.

Para mudar, troque as variáveis em `:root`, no fim do `rosalba.css` ou em um CSS carregado depois dele, com `light-dark(claro, escuro)`. Não mude as regras das peças. Este é o tema em menta:

```css
:root {
  --ro-bg: light-dark(#f1faf6, #09170d);
  --ro-surface: light-dark(#ffffff, #0e2111);
  --ro-surface-2: light-dark(#def4ea, #112c17);
  --ro-text: light-dark(#0a2415, #eef9f5);
  --ro-muted: light-dark(#4b6b59, #a4bbad);
  --ro-line: light-dark(#bde1d1, #234229);
  --ro-line-strong: light-dark(#5d927a, #5b8269);
  --ro-accent: light-dark(#06785f, #50c2a2);
  --ro-on-accent: light-dark(#ffffff, #0a2415);
}
```

- Com a pasta do projeto, gere o tema inteiro a partir de uma cor: `node -e "const T = require('./site/theme.js'); console.log(T.css(T.make({ hex: '#3fb394' })))"`.
- Sem ela, siga o exemplo acima e confira o contraste nos dois temas: 4,5 para 1 em `--ro-text`, `--ro-muted` e `--ro-accent` sobre os fundos, e em `--ro-on-accent` sobre `--ro-accent`.
- As fotos, as cores dos gráficos e as de estado (certo, atenção, erro) continuam as mesmas.

## Regras do visual

- **Cores:** nas peças e na página, só com variáveis, como `var(--ro-accent)`. Código de cor, como `#06785f`, só no tema, dentro de `:root`. As principais são `--ro-bg`, `--ro-surface`, `--ro-surface-2`, `--ro-text`, `--ro-muted`, `--ro-accent`, `--ro-on-accent`, `--ro-line` e `--ro-line-strong`. Para estados: `--ro-ok`, `--ro-warn`, `--ro-bad`, `--ro-info`.
- **Um botão principal por tela** (`ro-btn-primary`). Os outros são `ro-btn`, `ro-btn-soft` ou `ro-btn-ghost`.
- **A linha dupla** (`ro-card-framed`) marca uma coisa só: o plano recomendado, o item em destaque.
- **Letras:** `ro-display` só no título da página, `ro-title` nas seções, `ro-heading` nos cartões. O resto usa a letra comum.
- **Enfeites com cuidado:** no máximo um arco (`ro-arch`) e uma divisória de pérolas (`ro-divider`) por página. Corações só onde o kit já usa.
- **Nem tudo é cartão.** Texto corrido, listas e colunas simples deixam a página respirar.
- **Espaços:** `ro-stack`, `ro-row` e `ro-grid`, com `style="--gap: 1.5rem"`. Em `ro-grid`, `--min` é a largura mínima de cada coluna. Os títulos vêm sem margem: ponha cada seção em um `ro-stack`, como na base, para nada ficar colado.
- **Gráficos:** uma tabela dentro de `ro-chart`, com `data-type` igual a `line`, `columns`, `bars` ou `donut`. Até quatro cores por gráfico. A rosca (`donut`) só aceita números positivos.

## Regras dos textos

- Escreva como quem conversa: frases curtas, palavras comuns.
- O botão diz o que acontece: "Criar projeto", não "Enviar".
- O erro diz como resolver: "Escreva um e-mail completo, como nome@site.com".
- Não invente depoimentos, números ou clientes. Se precisar de um exemplo, avise que é exemplo.
- Telefone, e-mail, endereço, horário, prazo e taxa que a pessoa não informou ficam entre colchetes, como `[seu telefone]`, para ela preencher.
- Sem fotos, reserve o lugar com o ícone `ro-i-image` e o texto "Foto em breve". Não invente endereços de imagem.

## O que o JavaScript faz

Ele liga sozinho tudo o que já está na página. Depois de criar HTML novo, chame `Rosalba.init(elemento)`.

O kit cuida só da interface: não envia formulários, não guarda dados e não cobra. Se a página precisar disso, avise a pessoa de que falta ligar a um serviço ou sistema.

| Função | Para quê |
|---|---|
| `Rosalba.toast({ title, text, type, action })` | Aviso rápido. `type`: `ok`, `warn`, `bad` ou `info` |
| `await Rosalba.confirm({ title, text, yes, danger })` | Pergunta antes de algo sem volta. Devolve `true` ou `false` |
| `await Rosalba.stream(elemento, texto)` | Escreve uma resposta aos poucos |
| `await Rosalba.copy(texto)` | Copia um texto |
| `Rosalba.theme.set('light')`, `.toggle()`, `.get()` | Tema |

| Atributo | O que faz |
|---|---|
| `data-ro-open="#id"`, `data-ro-close` | Abre e fecha `ro-modal`, `ro-drawer` e `ro-command` |
| `popovertarget="id"` | Abre `ro-menu` e `ro-popover` perto do botão |
| `data-ro-validate` | Valida o formulário e mostra cada `ro-error` |
| `data-ro-tip="texto"` | Dica ao passar o mouse |
| `data-ro-copy`, `data-ro-toast`, `data-ro-theme`, `data-ro-dismiss`, `data-ro-toggle` | Copiar, avisar, trocar o tema, fechar, ligar e desligar |

| Evento | Quando |
|---|---|
| `ro:send` | Enviaram uma mensagem no `ro-composer`. O texto está em `event.detail` |
| `ro:cart` | O carrinho mudou: `{ total, items }` |
| `ro:move` | Uma tarefa mudou de coluna: `{ task, column }` |
| `ro:date` | Escolheram um dia, no formato `2027-03-14` |
| `ro:consent` | Responderam ao aviso de cookies |

## Ícones

`<i class="ro-i ro-i-NOME" aria-hidden="true"></i>`, com um destes nomes: `check`, `x`, `plus`, `minus`, `down`, `right`, `left`, `send`, `search`, `heart`, `heart-fill`, `spark`, `eye`, `eye-off`, `copy`, `upload`, `download`, `file`, `user`, `sliders`, `menu`, `bell`, `info`, `warn`, `error`, `ok`, `terminal`, `link`, `home`, `chart`, `calendar`, `trash`, `edit`, `moon`, `sun`, `logout`, `lock`, `mail`, `dots`, `globe`, `bag`, `message`, `stop`, `database`, `cart`, `image`, `zoom`, `folder`, `code`, `play`, `clock`, `refresh`, `palette`, `share`, `book`, `music`.

Botão só com ícone leva `aria-label` com o que ele faz.

## Por onde começar

- **Site de apresentação:** `ro-navbar`, título com `ro-arch`, seções curtas, `ro-accordion` nas dúvidas, formulário, `ro-footer`.
- **Loja:** `ro-product` em `ro-grid`, carrinho em `ro-drawer`, detalhes em `ro-modal`.
- **Painel:** `ro-sidebar`, `ro-stat`, `ro-chart`, `ro-table`.
- **Chat com IA:** `ro-chat`, `ro-tool` para os passos, `ro-approval` antes de algo importante, `ro-composer`.
- **Entrada:** `ro-field` com `data-ro-validate`, `ro-divider-line` entre as opções.

## Antes de entregar

- [ ] Todas as classes `ro-` existem em `components.md`.
- [ ] Funciona em 360 px de largura, sem rolar para o lado.
- [ ] As perguntas que abrem e fecham são pares de `<h3>` e `<p>` dentro de `ro-accordion`, sem `<details>` nem `<summary>`.
- [ ] Não há Markdown, como `**`, no meio do HTML.
- [ ] O script funciona mesmo se as quebras de linha se perderem na cópia: comentários só com `/* */`, nunca com `//`, ponto e vírgula no fim de cada comando e textos entre aspas simples, sem crase.
- [ ] Tudo o que é preciso para atender o pedido é obrigatório no formulário (`required` nos campos, `data-required` no `ro-calendar`), com um `ro-error` em cada um. Entregas e visitas usam `data-min="today"`.
- [ ] Todo campo tem `label`, toda imagem tem `alt`, há um só `h1`.
- [ ] Nenhum código de cor no HTML ou no CSS, fora das variáveis do tema em `:root`.
- [ ] Fica bom com `data-theme="light"` também.
- [ ] Os `id` não se repetem.
