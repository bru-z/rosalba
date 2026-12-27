<img src="docs/banner.webp" width="100%" alt="Rosalba. Componentes prontos para montar a sua página. Ready-made components to build your page. O busto do Davi de Michelangelo em um arco, cercado de botões, cartões e corações do kit.">

<p align="center">
  <b><a href="#português">Português</a></b> &nbsp;·&nbsp; <b><a href="#english">English</a></b>
</p>

<p align="center">
  <b>✨ <a href="https://bru-z.github.io/rosalba/">Ver ao vivo · See it live</a></b>
</p>

## Português

A **Rosalba** é um kit de componentes prontos para montar sites, painéis e chats: 92 peças e 56 ícones,
do botão ao chat de IA. É tudo HTML, CSS e JavaScript puros. Não precisa instalar nada.

- 🩷 **Completa:** formulários, cartões, navegação, janelas, gráficos, loja e peças para chats e agentes de IA
- 🌗 **Escura e clara:** os dois temas já vêm prontos, em preto e rosa, e as cores podem ser trocadas
- 🤖 **Com guia para IA:** cole em uma conversa e peça a página pronta
- ♿ **Para todo mundo:** feita para teclado e leitor de tela, com contraste conferido nos dois temas
- 🪶 **Leve:** CSS e JavaScript somam uns 34 KB compactados, e as três fontes, 124 KB
- 🌎 **Em português e em inglês**

### Páginas de exemplo

<img src="docs/paginas.webp" width="100%" alt="Quatro páginas de exemplo feitas com a Rosalba: portfólio, loja, painel de dados e chat com agente.">

Abra e mexa em cada uma: [apresentação](https://bru-z.github.io/rosalba/examples/pt/landing.html) · [portfólio](https://bru-z.github.io/rosalba/examples/pt/portfolio.html) ·
[loja](https://bru-z.github.io/rosalba/examples/pt/shop.html) · [painel](https://bru-z.github.io/rosalba/examples/pt/dashboard.html) ·
[chat](https://bru-z.github.io/rosalba/examples/pt/chat.html) · [artigo](https://bru-z.github.io/rosalba/examples/pt/article.html) ·
[configurações](https://bru-z.github.io/rosalba/examples/pt/settings.html) · [entrada](https://bru-z.github.io/rosalba/examples/pt/login.html) ·
[erro 404](https://bru-z.github.io/rosalba/examples/pt/404.html).

### Como funciona

<img src="docs/como-funciona.svg" width="100%" alt="Você escolhe as peças no site do kit, ou pede para a IA com o guia. As peças em HTML ficam prontas para copiar e colar. Com o CSS e o JavaScript da Rosalba, viram a sua página: um site, um painel ou um chat.">

> **A Rosalba cuida da aparência.** Os formulários, a loja e o chat já respondem aos cliques, mas receber pedidos,
> guardar dados, fazer login ou cobrar depende de um serviço ou sistema ligado à página.

### Crie a sua página

<a href="TUTORIAL.md"><img src="docs/tutorial.webp" width="100%" alt="Tutorial. A sua primeira página em seis passos, sem precisar programar: baixe, conheça, crie, cole, troque a cor e publique."></a>

**👉 O [TUTORIAL.md](TUTORIAL.md) explica tudo passo a passo, sem precisar programar.** Em resumo:

1. Baixe o projeto no botão verde **Code > Download ZIP** e extraia a pasta.
2. Copie `rosalba.css`, `rosalba.js` e a pasta `fonts` para a pasta da sua página.
3. Crie nela um arquivo `.html` com esta base:

```html
<!doctype html>
<html lang="pt-BR" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Minha página</title>
<link rel="stylesheet" href="rosalba.css">
</head>
<body class="ro">

<main class="ro-container ro-stack">
  <!-- cole as peças aqui -->
</main>

<script src="rosalba.js"></script>
</body>
</html>
```

4. Abra o [site do kit](https://bru-z.github.io/rosalba/) ou o `index.html` da pasta, escolha uma peça,
   clique em **Copiar HTML** e cole no lugar indicado.

O tema pode ser `dark` (escuro), `light` (claro) ou `auto`, que segue o aparelho de cada pessoa. Para usar outras
cores, a parte **Deixe com a sua cor** do `index.html` cria o tema para você.

O tutorial também mostra como [partir de uma das nove páginas prontas](TUTORIAL.md#atalho-comece-por-uma-página-pronta),
[usar as peças em um site que já existe](TUTORIAL.md#já-tem-um-site-coloque-a-rosalba-nele) e
[atualizar o kit](TUTORIAL.md#atualize-para-uma-versão-nova).

### Peça para a IA montar

O guia ensina todas as peças e as regras do visual. Há dois jeitos de usar:

- **Em uma conversa:** clique em **Copiar o guia completo** no [site do kit](https://bru-z.github.io/rosalba/#ia-guia),
  cole no chat e peça a página.
- **Como skill do Claude:** use a pasta [`ai/pt/rosalba`](ai/pt/rosalba). O tutorial mostra [como enviar](TUTORIAL.md#atalho-peça-para-a-ia).

> **Funciona em outras IAs?** O guia foi feito para o Claude. Em dezembro de 2026, fizemos um mesmo pedido em outras três,
> e todas montaram a página com as peças certas:
>
> - **Gemini:** veio completa e funcionando.
> - **Grok:** o código das perguntas que abrem e fecham chegou quebrado.
> - **ChatGPT, na versão gratuita:** o código chegou sem as quebras de linha, e o aviso de pedido enviado não funcionou.
>
> Mudamos o guia para evitar esses dois problemas. Mesmo assim, copie sempre pelo botão de copiar da IA e confira o
> resultado. A IA precisa aceitar um texto longo, de umas 30 páginas.

### Como foi feito

| Parte | Tecnologia |
|---|---|
| Visual e temas | CSS com variáveis e `light-dark()` |
| Menus, janelas e balões | `dialog`, `popover` e `details`, do próprio HTML |
| Comportamento e gráficos | JavaScript puro e SVG |
| Editor de tema | Cores em OKLCH, com contraste calculado |
| Imagens | Escaneamento 3D do Davi e uma rosa modelada no Blender |

### O que tem em cada pasta

| Onde | O quê |
|---|---|
| `rosalba.css`, `rosalba.js`, `fonts/` | O kit. É só isto que o seu projeto precisa |
| `index.html`, `site/` | O site para ver, testar e copiar cada peça |
| `examples/` | Nove páginas prontas, em português e em inglês |
| `ai/` | O guia para IA |
| `tools/` | O que gera os exemplos e o guia: `node tools/build.js` |
| `CHANGELOG.md` | O que mudou em cada versão |

Feita para o Chrome, o Edge, o Firefox e o Safari de meados de 2024 em diante. Testada no Chrome e em um navegador
com o mesmo motor do Safari (WebKit). Em alguns navegadores, a sanfona abre sem animação e a caixa de texto não
cresce sozinha. O resto funciona igual.

**Acessibilidade:** as páginas passaram pelo axe, uma ferramenta de testes, e conferimos o uso só com o teclado, o
contraste dos dois temas e a letra ampliada. Ainda falta testar com um leitor de tela de verdade, como o NVDA ou o
VoiceOver. Se você usa um, conte como foi.

**Achou um problema?** Conte em [Issues](https://github.com/bru-z/rosalba/issues), dizendo a peça, o navegador e o
que aconteceu.

<p align="center"><img src="docs/divisoria.webp" width="520" alt=""></p>

## English

**Rosalba** is a kit of ready-made components for building websites, dashboards and chats: 92 pieces and 56 icons,
from buttons to AI chat. It is all plain HTML, CSS and JavaScript. There is nothing to install.

- 🩷 **Complete:** forms, cards, navigation, dialogs, charts, shop and pieces for AI chats and agents
- 🌗 **Dark and light:** both themes are ready, in black and pink, and the colours can be changed
- 🤖 **With an AI guide:** paste it into a chat and ask for the finished page
- ♿ **For everyone:** made for keyboards and screen readers, with contrast checked in both themes
- 🪶 **Light:** CSS and JavaScript add up to about 34 KB compressed, and the three fonts, 124 KB
- 🌎 **In English and in Portuguese**

### Example pages

<img src="docs/pages.webp" width="100%" alt="Four example pages made with Rosalba: portfolio, shop, dashboard and agent chat.">

Open each one and play with it: [landing page](https://bru-z.github.io/rosalba/examples/en/landing.html) · [portfolio](https://bru-z.github.io/rosalba/examples/en/portfolio.html) ·
[shop](https://bru-z.github.io/rosalba/examples/en/shop.html) · [dashboard](https://bru-z.github.io/rosalba/examples/en/dashboard.html) ·
[chat](https://bru-z.github.io/rosalba/examples/en/chat.html) · [article](https://bru-z.github.io/rosalba/examples/en/article.html) ·
[settings](https://bru-z.github.io/rosalba/examples/en/settings.html) · [sign in](https://bru-z.github.io/rosalba/examples/en/login.html) ·
[404](https://bru-z.github.io/rosalba/examples/en/404.html).

### How it works

<img src="docs/how-it-works.svg" width="100%" alt="You pick the pieces on the kit's site, or ask an AI with the guide. The HTML pieces are ready to copy and paste. With Rosalba's CSS and JavaScript they become your page: a website, a dashboard or a chat.">

> **Rosalba takes care of the interface.** The forms, the shop and the chat already respond to clicks, but receiving
> orders, storing data, signing people in or charging them depends on a service or system connected to the page.

### Make your page

<a href="TUTORIAL.en.md"><img src="docs/tutorial-en.webp" width="100%" alt="Tutorial. Your first page in six steps, no coding needed: download, explore, create, paste, recolour and publish."></a>

**👉 [TUTORIAL.en.md](TUTORIAL.en.md) explains everything step by step, no coding needed.** In short:

1. Download the project with the green **Code > Download ZIP** button and extract the folder.
2. Copy `rosalba.css`, `rosalba.js` and the `fonts` folder into your page's folder.
3. Create an `.html` file there with this base:

```html
<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My page</title>
<link rel="stylesheet" href="rosalba.css">
</head>
<body class="ro">

<main class="ro-container ro-stack">
  <!-- paste the pieces here -->
</main>

<script src="rosalba.js"></script>
</body>
</html>
```

4. Open the [kit's site](https://bru-z.github.io/rosalba/) or the `index.html` in the folder, pick a piece,
   click **Copy HTML** and paste it in the marked spot.

The theme can be `dark`, `light` or `auto`, which follows each person's device. To use other colours, the **Give it
your colour** section of `index.html` builds the theme for you.

The tutorial also shows how to [start from one of the nine finished pages](TUTORIAL.en.md#shortcut-start-from-a-ready-made-page),
[use the pieces on a site that already exists](TUTORIAL.en.md#already-have-a-website-add-rosalba-to-it) and
[update the kit](TUTORIAL.en.md#update-to-a-new-version).

### Have an AI build it

The guide teaches every piece and the visual rules. There are two ways to use it:

- **In a chat:** click **Copy the full guide** on the [kit's site](https://bru-z.github.io/rosalba/#ia-guia),
  paste it into the chat and ask for your page.
- **As a Claude skill:** use the [`ai/en/rosalba`](ai/en/rosalba) folder. The tutorial shows [how to add it](TUTORIAL.en.md#shortcut-ask-an-ai).

> **Does it work with other AIs?** The guide was made for Claude. In December 2026 we gave the same request to three others,
> and all of them built the page with the right pieces:
>
> - **Gemini:** complete and working.
> - **Grok:** the code for the questions that open and close arrived broken.
> - **ChatGPT, free version:** the code arrived without its line breaks, and the order confirmation did not work.
>
> We changed the guide to avoid both problems. Even so, always copy with the AI's copy button and check the result. The
> AI has to accept a long text, about 30 pages.

### How it was built

| Part | Technology |
|---|---|
| Look and themes | CSS with variables and `light-dark()` |
| Menus, dialogs and popovers | Native `dialog`, `popover` and `details` |
| Behaviour and charts | Plain JavaScript and SVG |
| Theme editor | OKLCH colours, with calculated contrast |
| Images | 3D scan of David and a rose modelled in Blender |

### What is in each folder

| Where | What |
|---|---|
| `rosalba.css`, `rosalba.js`, `fonts/` | The kit. This is all your project needs |
| `index.html`, `site/` | The site to see, try and copy each piece |
| `examples/` | Nine ready-made pages, in Portuguese and in English |
| `ai/` | The AI guide |
| `tools/` | What builds the examples and the guide: `node tools/build.js` |
| `CHANGELOG.md` | What changed in each version |

Made for Chrome, Edge, Firefox and Safari from mid-2024 on. Tested in Chrome and in a browser with Safari's engine
(WebKit). In some browsers the accordion opens without animation and the text box does not grow on its own.
Everything else works the same.

**Accessibility:** the pages passed axe, a testing tool, and we checked keyboard-only use, contrast in both themes and
enlarged text. It has not been tested with a real screen reader yet, such as NVDA or VoiceOver. If you use one, tell us
how it went.

**Found a problem?** Tell us in [Issues](https://github.com/bru-z/rosalba/issues), with the piece, the browser and what
happened.

<p align="center"><img src="docs/divisoria.webp" width="520" alt=""></p>

## Créditos e licença · Credits and license

🇧🇷 Projeto criado por **[Bru Z.](https://github.com/bru-z)** com o Claude. Você pode usar, copiar e adaptar
onde quiser, até em trabalhos pagos, mantendo o crédito e a licença que ficam no começo do código. Vale a
licença [MIT](LICENSE). O nome homenageia Rosalba Carriera, pintora veneziana do século 18 conhecida pelos
retratos em pastel. Pessoas, lojas e números dos exemplos são inventados.

🇺🇸 Created by **[Bru Z.](https://github.com/bru-z)** with Claude. You may use, copy and adapt it anywhere, even
in paid work, as long as you keep the credit and the license at the top of the code. Licensed under
[MIT](LICENSE). The name honours Rosalba Carriera, an 18th-century Venetian painter known for her pastel
portraits. The people, shops and numbers in the examples are made up.

As letras (`fonts/`) têm licença própria, a SIL Open Font License. As imagens do Davi vêm do escaneamento 3D
que o [SMK, a Galeria Nacional da Dinamarca](https://www.smk.dk), colocou em domínio público. · The typefaces
(`fonts/`) have their own license, the SIL Open Font License. The images of David come from the 3D scan that
[SMK, the National Gallery of Denmark](https://www.smk.dk), released to the public domain.

<p align="center">Feito por · Made by <a href="https://github.com/bru-z">Bru Z.</a> 🩷</p>
