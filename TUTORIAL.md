# Tutorial: monte a sua primeira página com a Rosalba

*English version: [TUTORIAL.en.md](TUTORIAL.en.md)*

<img src="docs/tutorial.webp" width="100%" alt="Tutorial. A sua primeira página em seis passos, sem precisar programar: baixe, conheça, crie, cole, troque a cor e publique. Em cada passo, o busto do Davi vira um pouco, até ficar de frente.">

Em uns 30 minutos você sai do zero e termina com uma página sua, pronta para colocar na internet. Não
precisa saber programar: é copiar, colar e trocar os textos.

A Rosalba não tem instalador. Ela é um conjunto de arquivos que fica na mesma pasta da sua página, e funciona até
sem internet.

## Sumário

1. [O que você precisa](#o-que-você-precisa)
2. [Passo 1: baixe o kit](#passo-1-baixe-o-kit)
3. [Passo 2: conheça as peças](#passo-2-conheça-as-peças)
4. [Passo 3: crie a página](#passo-3-crie-a-página)
5. [Passo 4: cole a primeira peça](#passo-4-cole-a-primeira-peça)
6. [Passo 5: troque as cores, se quiser](#passo-5-troque-as-cores-se-quiser)
7. [Passo 6: coloque na internet](#passo-6-coloque-na-internet)
8. [Atalho: comece por uma página pronta](#atalho-comece-por-uma-página-pronta)
9. [Atalho: peça para a IA](#atalho-peça-para-a-ia)
10. [Já tem um site? Coloque a Rosalba nele](#já-tem-um-site-coloque-a-rosalba-nele)
11. [Atualize para uma versão nova](#atualize-para-uma-versão-nova)
12. [Quando algo dá errado](#quando-algo-dá-errado)

## O que você precisa

- Um computador com um navegador atualizado, como o Chrome ou o Edge.
- Um editor de texto. O [Visual Studio Code](https://code.visualstudio.com) é gratuito e mostra o código
  colorido, mas o Bloco de Notas também serve.
- Uma conta no GitHub, só se for colocar a página na internet pelo Passo 6.

As teclas daqui são do Windows. No Mac, use **Cmd** no lugar de **Ctrl**, e **Cmd + R** no lugar de **F5**.

## Passo 1: baixe o kit

<img src="docs/passo-1.webp" width="100%" alt="A pasta rosalba-main aberta. O index.html está marcado com a etiqueta abra este. A pasta fonts, o rosalba.css e o rosalba.js estão destacados, porque vão para a sua página.">

1. Na [página da Rosalba no GitHub](https://github.com/bru-z/rosalba), clique no botão verde **Code** e depois em
   **Download ZIP**.
2. Abra a pasta de downloads, clique com o botão direito em `rosalba-main.zip` e escolha **Extrair tudo**. No Mac,
   dois cliques já extraem.
3. Abra a pasta extraída até ver o arquivo `index.html`. No Windows, costuma haver uma `rosalba-main` dentro da outra.
4. Guarde essa pasta em um lugar fácil de achar.

Só três coisas vão para a sua página: a pasta `fonts`, o `rosalba.css` e o `rosalba.js`. O resto é o site do kit, os
exemplos e este tutorial.

> No Windows, extraia antes de abrir. Dentro do ZIP a página abre sem as cores e as letras.
>
> Já usa o Git? `git clone https://github.com/bru-z/rosalba.git` faz o mesmo.

## Passo 2: conheça as peças

<img src="docs/passo-2.webp" width="100%" alt="A peça Cartão no site do kit, com o botão Copiar HTML destacado embaixo dela.">

Abra o arquivo `index.html` com dois cliques. O site do kit abre no navegador, direto da pasta.
Para só dar uma olhada antes de baixar, ele também está em [bru-z.github.io/rosalba](https://bru-z.github.io/rosalba/).

- Aperte **Ctrl + K** para procurar uma peça pelo nome.
- Mexa nas peças: os botões, menus e gráficos funcionam ali mesmo.
- No alto, troque o tema (sol e lua) e o idioma (PT e EN). O código copiado sai no idioma escolhido.
- Em **Páginas inteiras**, veja nove páginas prontas. Elas estão na pasta `examples/pt`, e
  dá para [começar por uma delas](#atalho-comece-por-uma-página-pronta).

## Passo 3: crie a página

<img src="docs/passo-3.webp" width="100%" alt="O arquivo minha-pagina.html no editor e, por cima, a mesma página aberta no navegador, com o título em itálico sobre o fundo escuro.">

1. No editor, crie um arquivo novo e salve como `minha-pagina.html`, **na mesma pasta** do `rosalba.css`. No Bloco de
   Notas, escolha **Todos os arquivos** em **Tipo**, para o nome não terminar em `.txt`.
2. Cole este texto e salve de novo:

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

<main class="ro-container ro-stack" style="--gap: 2rem; padding-block: 3rem">
  <h1 class="ro-display">Minha página</h1>
  <p class="ro-lead">Uma frase que conta do que ela trata.</p>

  <!-- cole as peças aqui -->

</main>

<script src="rosalba.js"></script>
</body>
</html>
```

3. Abra `minha-pagina.html` com dois cliques. Você deve ver o título em itálico sobre o fundo escuro.

`data-theme` escolhe o tema: `dark` (escuro), `light` (claro) ou `auto`, que segue o aparelho de cada pessoa.

## Passo 4: cole a primeira peça

<img src="docs/passo-4.webp" width="100%" alt="No código, o texto Ateliê da Lia está marcado entre os sinais de maior e menor. Embaixo, o mesmo cartão antes, com o título Em destaque, e depois, com Ateliê da Lia.">

1. No site do kit, escolha uma peça, como **Cartão**, e clique em **Copiar HTML**.
2. No editor, cole embaixo da linha `<!-- cole as peças aqui -->` e salve.
3. No navegador, aperte **F5** para atualizar a sua página.
4. Troque os textos pelos seus. Eles ficam entre `>` e `<`, como **Em destaque** em
   `<h3 class="ro-heading">Em destaque</h3>`.

O que está dentro de `<` e `>` pode ficar como está, menos nestes casos:

- **Imagens:** troque o endereço em `src="..."` pelo da sua foto, por exemplo `src="fotos/atelie.jpg"`, e
  descreva a foto em `alt="..."`.
- **Links:** troque o que está em `href="..."` pelo endereço que deve abrir, por exemplo `href="contato.html"`.
- **Peças repetidas:** se usar a mesma peça duas vezes, mude o `id` da segunda, porque ele não pode se repetir.

Algumas peças, como a **Confirmação**, têm um segundo código, em JavaScript, dentro de **Ver o código**. Ele vai no
fim da página, depois da linha do `rosalba.js`, assim:

```html
<script src="rosalba.js"></script>
<script>
  /* cole aqui o segundo código da peça */
</script>
</body>
</html>
```

## Passo 5: troque as cores, se quiser

O kit vem em preto e rosa. Se gostou assim, pule este passo.

<img src="docs/cores.webp" width="100%" alt="A mesma página de portfólio em cinco cores: rosa, que é o padrão, menta, céu, dourado e lavanda.">

1. No site do kit, vá até **Deixe com a sua cor** e escolha uma cor. O site muda na hora.
2. Se quiser, mude também os cantos e a letra dos títulos.
3. Clique em **Copiar o tema**.
4. Abra o `rosalba.css` no editor, vá até a última linha, cole e salve.

O texto continua fácil de ler, porque o editor ajusta a cor até o contraste ficar bom. As suas fotos,
os gráficos e os avisos (certo, atenção, erro) continuam com as cores deles. Na
imagem acima, a foto do Davi foi tingida para combinar.

## Passo 6: coloque na internet

<img src="docs/passo-6.webp" width="100%" alt="A pasta meu-site, com fonts, index.html, rosalba.css e rosalba.js, vira uma página aberta no endereço seu-nome.github.io/meu-site. O Davi agora está de frente, com uma rosa ao lado.">

O GitHub Pages publica sites de graça. Com ele, a página fica visível para qualquer pessoa.

1. No computador, crie uma pasta nova, por exemplo `meu-site`. Nela vai **só** o que aparece na internet.
2. Copie para ela a `minha-pagina.html`, o `rosalba.css`, o `rosalba.js` e a pasta `fonts`. Se usou fotos, copie a
   pasta delas também.
3. Na pasta nova, mude o nome de `minha-pagina.html` para `index.html`, para ela ser a página inicial. Deve ficar
   assim:

   ```
   meu-site
   ├── fonts
   ├── index.html      (a sua página)
   ├── rosalba.css
   └── rosalba.js
   ```

4. No GitHub, clique no **+** do alto e em **New repository**. Dê um nome, por exemplo `meu-site`, escolha **Public**
   e clique em **Create repository**.
5. Clique em **uploading an existing file** e arraste tudo o que está dentro da pasta `meu-site`.
6. Clique em **Commit changes**.
7. Vá em **Settings > Pages**. Em **Branch**, escolha `main` e clique em **Save**.
8. Espere uns minutos e atualize essa mesma tela, **Settings > Pages**. Quando o botão **Visit site** aparecer no
   alto, a página está no ar. O endereço fica ao lado, parecido com `https://seu-nome.github.io/meu-site/`.

> Não mude o nome na pasta do kit: lá já existe um `index.html`, que é o site de demonstração.
>
> Deixe também o crédito e a licença que ficam no começo do `rosalba.css` e do `rosalba.js`. É a única
> condição para usar o kit de graça, até em trabalhos pagos.

## Atalho: comece por uma página pronta

As nove páginas de exemplo também podem virar a sua: portfólio, apresentação de negócio, loja, painel, chat,
artigo, configurações, entrada e erro 404.

1. Abra a pasta `examples/pt`, copie a página que quiser, por exemplo `landing.html`, e cole na pasta onde está
   o `rosalba.css`.
2. Abra essa cópia no editor e vá em **Editar > Substituir** (Ctrl + H no Windows).
3. Procure por `../../`, deixe o outro campo vazio e clique em **Substituir tudo**. Salve.
4. Abra a página com dois cliques. Ela deve aparecer igual à do site do kit.
5. Troque os textos e as fotos pelos seus, como no [Passo 4](#passo-4-cole-a-primeira-peça).

Antes de colocar na internet, apague as linhas que têm `site/example.js` e `site/icon.svg`: elas servem só para o
site do kit. As fotos do Davi estão na pasta `site`. Se ficar com alguma, leve essa pasta junto.

> Os formulários, a loja e o chat dos exemplos são só a aparência. Para receber pedidos ou mensagens de verdade, a
> página precisa ser ligada a um serviço que faça isso.

## Atalho: peça para a IA

Em vez de montar peça por peça, você pode descrever a página para o Claude:

1. No site do kit, vá até **Peça para a IA montar** e clique em **Copiar o guia completo**.
2. Abra uma conversa nova no Claude, cole o guia e escreva o pedido no fim. Por exemplo:

   > Use este guia para criar a página da minha floricultura, com catálogo de seis buquês, preços e um
   > formulário de encomenda. Quero em um arquivo só, dentro de um bloco de código, para eu salvar na pasta do kit.

3. Copie a resposta pelo botão de copiar do bloco de código. Se você selecionar com o mouse, o código pode perder
   as quebras de linha e parar de funcionar.
4. Salve como um arquivo `.html` na mesma pasta do `rosalba.css` e abra no navegador.

**Prefere não colar o guia toda vez?** A pasta [`ai/pt/rosalba`](ai/pt/rosalba) é uma skill do Claude, pronta para usar:

- **No Claude:** compacte a pasta `rosalba` em um ZIP e envie na parte de Skills. O passo a passo está na
  [ajuda do Claude](https://support.claude.com/en/articles/12512180-using-skills-on-claude), em inglês.
- **No Claude Code:** copie a pasta `rosalba` para dentro de `.claude/skills`, no seu projeto.

> O guia foi feito para o Claude. Também testamos com o Gemini, o Grok e o ChatGPT gratuito: os três montaram a
> página, mas os dois últimos precisaram de um pequeno conserto. Em outras IAs, confira o resultado com mais cuidado.

## Já tem um site? Coloque a Rosalba nele

Dá para usar só algumas peças em um site que já existe, sem mudar a aparência do resto.

1. Copie a pasta `fonts`, o `rosalba.css` e o `rosalba.js` para a pasta do seu site.
2. Na página em que vai usar, escreva `data-theme` na linha do `<html>`: `light` se o seu site tem fundo claro ou
   `dark` se tem fundo escuro. Sem isso, a página inteira pode ficar escura. Com `dark`,
   os campos e botões que não têm estilo próprio também escurecem.
3. Coloque a linha do `rosalba.css` dentro do `<head>`, **antes** do CSS do seu site, e a do `rosalba.js` antes de
   `</body>`.
4. Cole as peças dentro de uma `<div class="ro">`, como no exemplo. A letra e o fundo do kit valem só ali dentro, e o
   `padding` é o respiro em volta.

```html
<html lang="pt-BR" data-theme="light">
<head>
  <link rel="stylesheet" href="rosalba.css">
  <!-- aqui continua o CSS do seu site -->
</head>
<body>
  <!-- o seu site -->

  <div class="ro" style="padding: 2rem">
    <!-- cole as peças aqui -->
  </div>

  <script src="rosalba.js"></script>
</body>
</html>
```

Todas as classes do kit começam com `ro-`, para não se misturarem com as suas. Se alguma peça sair diferente, procure
no CSS do seu site as regras gerais, como `button { ... }` ou `h3 { ... }`: elas valem para as peças também.

> Se o seu site cria as peças com JavaScript depois de abrir, chame `Rosalba.init()` em seguida, para ligar os menus,
> os gráficos e as janelas delas.

## Atualize para uma versão nova

A sua versão está na primeira linha do `rosalba.css`, e o [CHANGELOG.md](CHANGELOG.md) conta o que mudou em cada uma.

1. Se você colou um tema no fim do `rosalba.css`, copie esse trecho e guarde.
2. Baixe o kit de novo, como no [Passo 1](#passo-1-baixe-o-kit).
3. Na pasta da sua página, troque o `rosalba.css`, o `rosalba.js` e a pasta `fonts` pelos novos.
4. Cole o seu tema de volta no fim do `rosalba.css` novo e salve.

A sua página não muda de lugar nem precisa ser refeita.

## Quando algo dá errado

| O que aconteceu | O que fazer |
|---|---|
| A página abriu sem cor e com letra comum | O arquivo precisa estar na mesma pasta do `rosalba.css`. Se estiver em outra, corrija o caminho em `href="..."`. |
| O arquivo abre como texto, e não como página | O nome terminou em `.txt`. Salve de novo como `minha-pagina.html`, com **Todos os arquivos** em **Tipo**. |
| Copiei uma página de exemplo e ela veio sem nada | Falta trocar todos os `../../` por nada. Veja o [atalho](#atalho-comece-por-uma-página-pronta). |
| As cores vieram, mas a letra dos títulos não | Falta a pasta `fonts` ao lado do `rosalba.css`. |
| Os menus e as janelas não abrem | Confira se a linha `<script src="rosalba.js"></script>` está no fim da página. |
| Colei uma peça e nada mudou | Salve o arquivo e aperte F5. Para limpar a memória do navegador, use Ctrl + F5. |
| A foto não aparece | O nome em `src` precisa ser igual ao do arquivo, com maiúsculas, acentos e o final `.jpg` ou `.png`. |
| Enviei o formulário e não recebi nada | O kit cuida só da aparência. Para receber de verdade, ligue a página a um serviço de formulários. |
| Duas peças iguais abrem a mesma janela | As duas têm o mesmo `id`. Mude na segunda, no botão e na janela. |
| O gráfico diz que não há dados | A tabela dentro dele precisa de uma linha de títulos e de números a partir da segunda coluna. |
| O endereço do GitHub Pages mostra erro 404 | Espere alguns minutos e confira se o arquivo se chama `index.html`, todo em minúsculas. |

<p align="center"><img src="docs/divisoria.webp" width="520" alt=""></p>

Projeto criado por [Bru Z.](https://github.com/bru-z), sob a licença [MIT](LICENSE). 🩷
