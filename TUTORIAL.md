# Tutorial: monte a sua primeira página com a Rosalba

*English version: [TUTORIAL.en.md](TUTORIAL.en.md)*

Em uns 30 minutos você sai do zero e termina com uma página sua, **na cor que você quiser**, pronta para
colocar na internet. Não precisa saber programar: é copiar, colar e trocar os textos.

> O kit vem em preto e rosa, mas isso é só o padrão. No [Passo 5](#passo-5-deixe-com-a-sua-cor) você troca
> pela sua cor, e a página inteira muda junto.

---

## Sumário

1. [O que você precisa](#o-que-você-precisa)
2. [Passo 1: baixe o kit](#passo-1-baixe-o-kit)
3. [Passo 2: conheça as peças](#passo-2-conheça-as-peças)
4. [Passo 3: crie a página](#passo-3-crie-a-página)
5. [Passo 4: cole a primeira peça](#passo-4-cole-a-primeira-peça)
6. [Passo 5: deixe com a sua cor](#passo-5-deixe-com-a-sua-cor)
7. [Passo 6: coloque na internet](#passo-6-coloque-na-internet)
8. [Atalho: peça para a IA](#atalho-peça-para-a-ia)
9. [Quando algo dá errado](#quando-algo-dá-errado)

---

## O que você precisa

- Um computador com um navegador atualizado, como o Chrome ou o Edge.
- Um editor de texto. O [Visual Studio Code](https://code.visualstudio.com) é gratuito e mostra o código
  colorido, mas o Bloco de Notas também serve.
- Uma conta no GitHub, só se for colocar a página na internet pelo Passo 6.

## Passo 1: baixe o kit

1. No alto desta página do GitHub, clique no botão verde **Code** e depois em **Download ZIP**.
2. Abra a pasta de downloads, clique com o botão direito no arquivo e escolha **Extrair tudo**.
3. Guarde a pasta extraída em um lugar fácil de achar.

> No Windows, extraia antes de abrir. Dentro do ZIP a página abre sem as cores e as letras.

## Passo 2: conheça as peças

Abra o arquivo `index.html` com dois cliques. O site do kit abre no navegador, direto da pasta.

- Logo na abertura, clique em uma cor da paleta e veja o site inteiro mudar.
- Aperte **Ctrl + K** para procurar uma peça pelo nome.
- Mexa nas peças: os botões, menus e gráficos funcionam ali mesmo.
- No alto, troque o tema (sol e lua) e o idioma (PT e EN). O código copiado sai no idioma escolhido.
- Em **Páginas inteiras**, veja nove páginas prontas. Elas estão na pasta `examples/pt`.

## Passo 3: crie a página

1. No editor, crie um arquivo novo e salve como `minha-pagina.html`, **na mesma pasta** do `rosalba.css`.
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

1. No site do kit, escolha uma peça, como **Cartão**, e clique em **Copiar HTML**.
2. No editor, cole embaixo da linha `<!-- cole as peças aqui -->` e salve.
3. No navegador, aperte **F5** para atualizar a sua página.
4. Troque os textos pelos seus. O que muda é o que está entre `>` e `<`; o resto pode ficar como está.

Três cuidados:

- **Imagens:** troque o endereço em `src="..."` pelo da sua foto, por exemplo `src="fotos/atelie.jpg"`, e
  descreva a foto em `alt="..."`.
- **Peças repetidas:** se usar a mesma peça duas vezes, mude o `id` da segunda, porque ele não pode se repetir.
- **Peças com JavaScript:** algumas, como a Confirmação, têm um segundo código em **Ver o código**. Cole esse
  no fim da página, entre `<script>` e `</script>`, depois da linha do `rosalba.js`.

## Passo 5: deixe com a sua cor

1. No site do kit, vá até **Deixe com a sua cor** e escolha uma cor. O site muda na hora.
2. Se quiser, mude também os cantos e a letra dos títulos.
3. Clique em **Copiar o tema**.
4. Abra o `rosalba.css` no editor, vá até a última linha, cole e salve.

O texto continua fácil de ler, porque o editor ajusta a cor até o contraste ficar bom. As suas fotos,
os gráficos e os avisos (certo, atenção, erro) continuam com as cores deles.

Prefere o preto e rosa? Então pule este passo.

## Passo 6: coloque na internet

O GitHub Pages publica sites de graça. Com ele, a página fica visível para qualquer pessoa.

1. No GitHub, crie um repositório novo e público, por exemplo `meu-site`.
2. Mude o nome de `minha-pagina.html` para `index.html`, para ela ser a página inicial.
3. Clique em **uploading an existing file** e arraste quatro coisas: `index.html`, `rosalba.css`,
   `rosalba.js` e a pasta `fonts`. Se usou fotos, arraste a pasta delas também.
4. Clique em **Commit changes**.
5. Vá em **Settings > Pages**. Em **Branch**, escolha `main` e clique em **Save**.
6. Espere uns minutos e atualize. O endereço aparece no alto, parecido com `https://seu-nome.github.io/meu-site/`.

> Separe a sua página antes: o `index.html` que veio no kit é o site de demonstração, não a sua página.

## Atalho: peça para a IA

Em vez de montar peça por peça, você pode descrever a página para o Claude:

1. No site do kit, vá até **Peça para a IA montar** e clique em **Copiar o guia completo**.
2. Abra uma conversa nova no Claude, cole o guia e escreva o pedido no fim. Por exemplo:

   > Use este guia para criar a página da minha floricultura, com catálogo de seis buquês, preços e um
   > formulário de encomenda. Quero em um arquivo só, para eu salvar na pasta do kit.

3. Salve o resultado como um arquivo `.html` na mesma pasta do `rosalba.css` e abra no navegador.

Quem usa skills do Claude ou o Claude Code pode usar a pasta [`ai/pt`](ai/pt) no lugar de colar o texto.

## Quando algo dá errado

| O que aconteceu | O que fazer |
|---|---|
| A página abriu sem cor e com letra comum | O arquivo precisa estar na mesma pasta do `rosalba.css`. Se estiver em outra, corrija o caminho em `href="..."`. |
| As cores vieram, mas a letra dos títulos não | Falta a pasta `fonts` ao lado do `rosalba.css`. |
| Os menus e as janelas não abrem | Confira se a linha `<script src="rosalba.js"></script>` está no fim da página. |
| Colei uma peça e nada mudou | Salve o arquivo e aperte F5. Para limpar a memória do navegador, use Ctrl + F5. |
| A foto não aparece | O nome em `src` precisa ser igual ao do arquivo, com maiúsculas, acentos e o final `.jpg` ou `.png`. |
| Duas peças iguais abrem a mesma janela | As duas têm o mesmo `id`. Mude na segunda, no botão e na janela. |
| O gráfico saiu em branco | A tabela dentro dele precisa de uma linha de títulos e de números a partir da segunda coluna. |
| O endereço do GitHub Pages mostra erro 404 | Espere alguns minutos e confira se o arquivo se chama `index.html`, todo em minúsculas. |

---

Projeto criado por [Bru Z.](https://github.com/bru-z), sob a licença [MIT](LICENSE). 🩷
