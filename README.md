<img src="docs/banner.webp" width="100%" alt="Rosalba. Componentes em preto e rosa, prontos para copiar. Black and pink components, ready to copy. O busto do Davi de Michelangelo em um arco, cercado de botões, cartões e corações do kit.">

<p align="center">
  <b><a href="#português">Português</a></b> &nbsp;·&nbsp; <b><a href="#english">English</a></b>
</p>

## Português

A **Rosalba** é um kit de componentes de interface em **preto e rosa**: 92 peças e 56 ícones,
do botão ao chat de IA. É tudo HTML, CSS e JavaScript puros. Não precisa instalar nada.

- 🩷 **Completa:** formulários, cartões, navegação, janelas, gráficos, loja e peças para chats e agentes de IA
- 🌗 **Escura e clara:** os dois temas já vêm prontos, e um editor cria um tema inteiro a partir de uma cor
- 🤖 **Com guia para IA:** ensine o Claude a montar páginas com o kit
- ♿ **Para todo mundo:** funciona com teclado e leitor de tela, com contraste conferido nos dois temas
- 🌎 **Em português e em inglês**

<img src="docs/paginas.webp" width="100%" alt="Quatro páginas de exemplo feitas com a Rosalba: portfólio, loja, painel de dados e chat com agente.">

### Como usar

1. Copie `rosalba.css`, `rosalba.js` e a pasta `fonts` para o seu projeto.
2. Ligue os dois arquivos na sua página:

```html
<html lang="pt-BR" data-theme="dark">
<link rel="stylesheet" href="rosalba.css">
<script src="rosalba.js" defer></script>
```

3. Baixe o projeto, abra o `index.html` no navegador, escolha uma peça e clique em **Copiar HTML**.

O tema pode ser `dark` (escuro), `light` (claro) ou `auto`, que segue o aparelho de cada pessoa.

### Mude para a sua cor

No `index.html`, a parte **Deixe com a sua cor** cria o tema claro e o escuro a partir de uma cor
só, sem perder a leitura. Copie o resultado para o fim do `rosalba.css`.

### Peça para a IA montar

O guia ensina todas as peças e as regras do visual. Há dois jeitos de usar:

- **Em uma conversa:** clique em **Copiar o guia completo** no `index.html`, cole no chat e peça a página.
- **Como skill do Claude:** use a pasta [`ai/pt`](ai/pt), com o `SKILL.md` e a lista de peças.

### O que tem em cada pasta

| Onde | O quê |
|---|---|
| `rosalba.css`, `rosalba.js`, `fonts/` | O kit. É só isto que o seu projeto precisa |
| `index.html`, `site/` | O site para ver, testar e copiar cada peça |
| `examples/` | Nove páginas prontas, em português e em inglês |
| `ai/` | O guia para IA |
| `tools/` | O que gera os exemplos e o guia: `node tools/build.js` |

Feita para o Chrome, o Edge, o Firefox e o Safari de meados de 2024 em diante. Até aqui, testada no Chrome.

---

## English

**Rosalba** is a **black and pink** interface component kit: 92 pieces and 56 icons, from
buttons to AI chat. It is all plain HTML, CSS and JavaScript. There is nothing to install.

- 🩷 **Complete:** forms, cards, navigation, dialogs, charts, shop and pieces for AI chats and agents
- 🌗 **Dark and light:** both themes are ready, and an editor builds a whole theme from one colour
- 🤖 **With an AI guide:** teach Claude to build pages with the kit
- ♿ **For everyone:** works with a keyboard and a screen reader, with contrast checked in both themes
- 🌎 **In English and in Portuguese**

<img src="docs/pages.webp" width="100%" alt="Four example pages made with Rosalba: portfolio, shop, dashboard and agent chat.">

### How to use

1. Copy `rosalba.css`, `rosalba.js` and the `fonts` folder into your project.
2. Link both files on your page:

```html
<html lang="en" data-theme="dark">
<link rel="stylesheet" href="rosalba.css">
<script src="rosalba.js" defer></script>
```

3. Download the project, open `index.html` in your browser, pick a piece and click **Copy HTML**.

The theme can be `dark`, `light` or `auto`, which follows each person's device.

### Make it your colour

In `index.html`, the **Give it your colour** section builds the light and dark themes from a single
colour and keeps the text readable. Copy the result to the end of `rosalba.css`.

### Have an AI build it

The guide teaches every piece and the visual rules. There are two ways to use it:

- **In a chat:** click **Copy the full guide** in `index.html`, paste it into the chat and ask for your page.
- **As a Claude skill:** use the [`ai/en`](ai/en) folder, with `SKILL.md` and the list of pieces.

### What is in each folder

| Where | What |
|---|---|
| `rosalba.css`, `rosalba.js`, `fonts/` | The kit. This is all your project needs |
| `index.html`, `site/` | The site to see, try and copy each piece |
| `examples/` | Nine ready-made pages, in Portuguese and in English |
| `ai/` | The AI guide |
| `tools/` | What builds the examples and the guide: `node tools/build.js` |

Made for Chrome, Edge, Firefox and Safari from mid-2024 on. Tested in Chrome so far.

---

## Créditos e licença · Credits and license

**PT:** O nome homenageia Rosalba Carriera, pintora veneziana do século 18 conhecida pelos retratos em
pastel. Feito por [Bru Z.](https://github.com/bru-z) com o Claude, sob a licença [MIT](LICENSE): use onde
quiser, mantendo o aviso de autoria. As imagens do Davi vêm do escaneamento 3D que o
[SMK, a Galeria Nacional da Dinamarca](https://www.smk.dk), colocou em domínio público. As letras Bodoni Moda,
Instrument Sans e JetBrains Mono têm licença própria, a SIL Open Font License, na pasta `fonts`. Pessoas,
lojas e números dos exemplos são inventados.

**EN:** The name honours Rosalba Carriera, an 18th-century Venetian painter known for her pastel portraits.
Made by [Bru Z.](https://github.com/bru-z) with Claude, under the [MIT](LICENSE) license: use it anywhere,
keeping the copyright notice. The images of David come from the 3D scan that
[SMK, the National Gallery of Denmark](https://www.smk.dk), released to the public domain. The Bodoni Moda, Instrument
Sans and JetBrains Mono typefaces have their own license, the SIL Open Font License, in the `fonts` folder.
The people, shops and numbers in the examples are made up.
