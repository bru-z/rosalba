<img src="docs/banner.webp" width="100%" alt="Rosalba. Componentes prontos para copiar, na cor que você quiser. Ready-to-copy components, in any colour you like. Uma paleta com sete cores e o busto do Davi de Michelangelo em um arco, cercado de botões, cartões e corações do kit.">

<p align="center">
  <b><a href="#português">Português</a></b> &nbsp;·&nbsp; <b><a href="#english">English</a></b>
</p>

## Português

A **Rosalba** é um kit de componentes de interface **na cor que você quiser**: 92 peças e 56 ícones,
do botão ao chat de IA. É tudo HTML, CSS e JavaScript puros. Não precisa instalar nada.

- 🎨 **Na sua cor:** escolha uma cor e o editor cria o tema inteiro. O preto e rosa é só o padrão
- 🩷 **Completa:** formulários, cartões, navegação, janelas, gráficos, loja e peças para chats e agentes de IA
- 🌗 **Escura e clara:** toda cor sai nas duas versões, e a página pode seguir o aparelho de cada pessoa
- 🤖 **Com guia para IA:** ensine o Claude a montar páginas com o kit
- ♿ **Para todo mundo:** feita para teclado e leitor de tela, com contraste conferido nos dois temas
- 🌎 **Em português e em inglês**

### A cor é você quem escolhe

<img src="docs/cores.webp" width="100%" alt="A mesma página de portfólio em cinco cores: rosa, que é o padrão, menta, céu, dourado e lavanda.">

É a mesma página, só com a cor trocada. Para usar a sua:

1. Abra o `index.html` e vá até **Deixe com a sua cor**.
2. Escolha uma cor. O tema claro e o escuro saem prontos, com o contraste já ajustado.
3. Clique em **Copiar o tema** e cole no fim do `rosalba.css`.

As suas fotos, os gráficos e os avisos (certo, atenção, erro) ficam com as cores deles; na imagem acima, a foto
do Davi foi tingida para combinar. Gostou do preto e rosa? É só não mexer.

### Páginas de exemplo

<img src="docs/paginas.webp" width="100%" alt="Quatro páginas de exemplo feitas com a Rosalba: portfólio, loja, painel de dados e chat com agente.">

### Como funciona

<img src="docs/como-funciona.svg" width="100%" alt="Você escolhe as peças no site do kit, ou pede para a IA com o guia. As peças em HTML ficam prontas para copiar e colar. Com o CSS e o JavaScript da Rosalba, viram a sua página, na sua cor: um site, um painel ou um chat.">

### Crie a sua página

**👉 O [TUTORIAL.md](TUTORIAL.md) explica tudo passo a passo, sem precisar programar.** Em resumo:

1. Copie `rosalba.css`, `rosalba.js` e a pasta `fonts` para o seu projeto.
2. Ligue os dois arquivos na sua página:

```html
<html lang="pt-BR" data-theme="dark">
<link rel="stylesheet" href="rosalba.css">
<script src="rosalba.js" defer></script>
```

3. Baixe o projeto, abra o `index.html` no navegador, escolha uma peça e clique em **Copiar HTML**.

O tema pode ser `dark` (escuro), `light` (claro) ou `auto`, que segue o aparelho de cada pessoa.

### Peça para a IA montar

O guia ensina todas as peças e as regras do visual. Há dois jeitos de usar:

- **Em uma conversa:** clique em **Copiar o guia completo** no `index.html`, cole no chat e peça a página.
- **Como skill do Claude:** use a pasta [`ai/pt`](ai/pt), com o `SKILL.md` e a lista de peças.

### Como foi feito

| Parte | Tecnologia |
|---|---|
| Visual e temas | CSS com variáveis e `light-dark()` |
| Menus, janelas e balões | `dialog`, `popover` e `details`, do próprio HTML |
| Comportamento e gráficos | JavaScript puro e SVG |
| Editor de tema | Cores em OKLCH, com contraste calculado |
| Imagens do Davi | Escaneamento 3D e Blender |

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

**Rosalba** is an interface component kit **in any colour you like**: 92 pieces and 56 icons, from
buttons to AI chat. It is all plain HTML, CSS and JavaScript. There is nothing to install.

- 🎨 **In your colour:** pick a colour and the editor builds the whole theme. Black and pink is just the default
- 🩷 **Complete:** forms, cards, navigation, dialogs, charts, shop and pieces for AI chats and agents
- 🌗 **Dark and light:** every colour comes in both versions, and the page can follow each person's device
- 🤖 **With an AI guide:** teach Claude to build pages with the kit
- ♿ **For everyone:** made for keyboards and screen readers, with contrast checked in both themes
- 🌎 **In English and in Portuguese**

### You choose the colour

<img src="docs/colours.webp" width="100%" alt="The same portfolio page in five colours: pink, which is the default, mint, sky, gold and lavender.">

The same page, with only the colour changed. To use yours:

1. Open `index.html` and go to **Give it your colour**.
2. Pick a colour. The light and dark themes come out ready, with the contrast already adjusted.
3. Click **Copy theme** and paste it at the end of `rosalba.css`.

Your photos, the charts and the notices (success, warning, error) keep their own colours; in the picture above,
the photo of David was tinted to match. Happy with black and pink? Just leave it.

### Example pages

<img src="docs/pages.webp" width="100%" alt="Four example pages made with Rosalba: portfolio, shop, dashboard and agent chat.">

### How it works

<img src="docs/how-it-works.svg" width="100%" alt="You pick the pieces on the kit's site, or ask an AI with the guide. The HTML pieces are ready to copy and paste. With Rosalba's CSS and JavaScript they become your page, in your colour: a website, a dashboard or a chat.">

### Make your page

**👉 [TUTORIAL.en.md](TUTORIAL.en.md) explains everything step by step, no coding needed.** In short:

1. Copy `rosalba.css`, `rosalba.js` and the `fonts` folder into your project.
2. Link both files on your page:

```html
<html lang="en" data-theme="dark">
<link rel="stylesheet" href="rosalba.css">
<script src="rosalba.js" defer></script>
```

3. Download the project, open `index.html` in your browser, pick a piece and click **Copy HTML**.

The theme can be `dark`, `light` or `auto`, which follows each person's device.

### Have an AI build it

The guide teaches every piece and the visual rules. There are two ways to use it:

- **In a chat:** click **Copy the full guide** in `index.html`, paste it into the chat and ask for your page.
- **As a Claude skill:** use the [`ai/en`](ai/en) folder, with `SKILL.md` and the list of pieces.

### How it was built

| Part | Technology |
|---|---|
| Look and themes | CSS with variables and `light-dark()` |
| Menus, dialogs and popovers | Native `dialog`, `popover` and `details` |
| Behaviour and charts | Plain JavaScript and SVG |
| Theme editor | OKLCH colours, with calculated contrast |
| Images of David | 3D scan and Blender |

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

🇧🇷 Projeto criado por **[Bru Z.](https://github.com/bru-z)** com o Claude. Você pode usar, copiar e adaptar
onde quiser, até em trabalhos pagos, mantendo o arquivo [LICENSE](LICENSE) e o crédito no código. Vale a
licença [MIT](LICENSE). O nome homenageia Rosalba Carriera, pintora veneziana do século 18 conhecida pelos
retratos em pastel. Pessoas, lojas e números dos exemplos são inventados.

🇺🇸 Created by **[Bru Z.](https://github.com/bru-z)** with Claude. You may use, copy and adapt it anywhere, even
in paid work, as long as you keep the [LICENSE](LICENSE) file and the credit in the code. Licensed under
[MIT](LICENSE). The name honours Rosalba Carriera, an 18th-century Venetian painter known for her pastel
portraits. The people, shops and numbers in the examples are made up.

As letras (`fonts/`) têm licença própria, a SIL Open Font License. As imagens do Davi vêm do escaneamento 3D
que o [SMK, a Galeria Nacional da Dinamarca](https://www.smk.dk), colocou em domínio público. · The typefaces
(`fonts/`) have their own license, the SIL Open Font License. The images of David come from the 3D scan that
[SMK, the National Gallery of Denmark](https://www.smk.dk), released to the public domain.

<p align="center">Feito por · Made by <a href="https://github.com/bru-z">Bru Z.</a> 🩷</p>
