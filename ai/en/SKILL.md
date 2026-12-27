---
name: rosalba
description: Builds pages and screens with Rosalba, a kit of ready-made components in plain HTML, CSS and JavaScript. Use it when someone asks for a website, page, dashboard, form or chat screen made with Rosalba, or when the project already has a rosalba.css file.
---

# Rosalba

Rosalba has 92 components in `rosalba.css` and `rosalba.js`, with no dependencies and no build step. The HTML of every piece is in `components.md`, or right below this text when the two come together.

## How to work

1. Understand what the page is for, what its main action is and what colour the person or brand uses.
2. Pick the pieces in `components.md`. Read a piece's snippet before using it: do not make up classes that are not there.
3. Build the page with real copy about the person's subject. No "lorem ipsum".
4. Write your own CSS only for the page's arrangement (columns, spacing), always with the kit's variables.
5. Go through the list at the end before you hand it over.
6. Hand over the whole code in a single code block (```` ```html ````), so the person can copy it with the button.

## A page's base

```html
<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page name</title>
<link rel="stylesheet" href="rosalba.css">
</head>
<body class="ro">
  <main class="ro-container ro-stack" style="--gap: 4.5rem; padding-block: 4rem">
    <section class="ro-stack" style="--gap: 1.25rem">
      <h1 class="ro-display">Page title</h1>
      <p class="ro-lead">One sentence that explains the page.</p>
      <div class="ro-row"><a class="ro-btn ro-btn-primary" href="#part">Main action</a></div>
    </section>
    <section class="ro-stack" style="--gap: 1.5rem" id="part">
      <h2 class="ro-title">Section title</h2>
      <!-- pieces -->
    </section>
  </main>
  <script src="rosalba.js"></script>
</body>
</html>
```

`rosalba.css` looks for its typefaces in the `fonts/` folder beside it. `data-theme` can be `dark`, `light` or `auto`.

## The page's colour

Black and pink is just the kit's default. Use the colour the person asked for, or their brand's. If they did not say, ask once; with no answer, keep the default.

To change it, set the variables in `:root`, at the end of `rosalba.css` or in a CSS file loaded after it, with `light-dark(light, dark)`. Do not change the pieces' own rules. This is the mint theme:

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

- With the project folder, build the whole theme from one colour: `node -e "const T = require('./site/theme.js'); console.log(T.css(T.make({ hex: '#3fb394' })))"`.
- Without it, follow the example above and check the contrast in both themes: 4.5 to 1 for `--ro-text`, `--ro-muted` and `--ro-accent` on the backgrounds, and for `--ro-on-accent` on `--ro-accent`.
- Photos, chart colours and state colours (success, warning, error) stay the same.

## Visual rules

- **Colours:** in the pieces and the page, only through variables, such as `var(--ro-accent)`. Colour codes, such as `#06785f`, only in the theme, inside `:root`. The main ones are `--ro-bg`, `--ro-surface`, `--ro-surface-2`, `--ro-text`, `--ro-muted`, `--ro-accent`, `--ro-on-accent`, `--ro-line` and `--ro-line-strong`. For states: `--ro-ok`, `--ro-warn`, `--ro-bad`, `--ro-info`.
- **One primary button per screen** (`ro-btn-primary`). The others are `ro-btn`, `ro-btn-soft` or `ro-btn-ghost`.
- **The double line** (`ro-card-framed`) marks one thing only: the recommended plan, the featured item.
- **Type:** `ro-display` only for the page title, `ro-title` for sections, `ro-heading` for cards. Everything else uses the body typeface.
- **Ornament with care:** at most one arch (`ro-arch`) and one pearl divider (`ro-divider`) per page. Hearts only where the kit already uses them.
- **Not everything is a card.** Running text, lists and plain columns let the page breathe.
- **Spacing:** `ro-stack`, `ro-row` and `ro-grid`, with `style="--gap: 1.5rem"`. In `ro-grid`, `--min` is the smallest column width. Titles come with no margin: put each section in a `ro-stack`, as in the base, so nothing ends up glued together.
- **Charts:** a table inside `ro-chart`, with `data-type` set to `line`, `columns`, `bars` or `donut`. Up to four colours per chart. The donut only takes positive numbers.

## Copy rules

- Write the way people talk: short sentences, everyday words.
- A button says what happens: "Create project", not "Submit".
- An error says how to fix it: "Enter a full email address, like name@site.com".
- Do not make up testimonials, numbers or customers. If you need a sample, say it is a sample.
- Any phone, email, address, opening hours, deadline or fee the person did not give goes in square brackets, like `[your phone]`, for them to fill in.
- With no photos, hold the space with the `ro-i-image` icon and the words "Photo coming soon". Do not make up image addresses.

## What the JavaScript does

It wires up everything already on the page by itself. After creating new HTML, call `Rosalba.init(element)`.

The kit only takes care of the interface: it does not send forms, store data or charge anyone. If the page needs that, tell the person it still has to be connected to a service or system.

| Function | What for |
|---|---|
| `Rosalba.toast({ title, text, type, action })` | A quick notice. `type`: `ok`, `warn`, `bad` or `info` |
| `await Rosalba.confirm({ title, text, yes, danger })` | Asks before something final. Returns `true` or `false` |
| `await Rosalba.stream(element, text)` | Writes an answer bit by bit |
| `await Rosalba.copy(text)` | Copies text |
| `Rosalba.theme.set('light')`, `.toggle()`, `.get()` | Theme |

| Attribute | What it does |
|---|---|
| `data-ro-open="#id"`, `data-ro-close` | Opens and closes `ro-modal`, `ro-drawer` and `ro-command` |
| `popovertarget="id"` | Opens `ro-menu` and `ro-popover` next to the button |
| `data-ro-validate` | Validates the form and shows each `ro-error` |
| `data-ro-tip="text"` | A tip on hover |
| `data-ro-copy`, `data-ro-toast`, `data-ro-theme`, `data-ro-dismiss`, `data-ro-toggle` | Copy, notify, switch theme, close, turn on and off |

| Event | When |
|---|---|
| `ro:send` | A message was sent from `ro-composer`. The text is in `event.detail` |
| `ro:cart` | The cart changed: `{ total, items }` |
| `ro:move` | A task changed column: `{ task, column }` |
| `ro:date` | A day was picked, as `2027-03-14` |
| `ro:consent` | The cookie notice was answered |

## Icons

`<i class="ro-i ro-i-NAME" aria-hidden="true"></i>`, with one of these names: `check`, `x`, `plus`, `minus`, `down`, `right`, `left`, `send`, `search`, `heart`, `heart-fill`, `spark`, `eye`, `eye-off`, `copy`, `upload`, `download`, `file`, `user`, `sliders`, `menu`, `bell`, `info`, `warn`, `error`, `ok`, `terminal`, `link`, `home`, `chart`, `calendar`, `trash`, `edit`, `moon`, `sun`, `logout`, `lock`, `mail`, `dots`, `globe`, `bag`, `message`, `stop`, `database`, `cart`, `image`, `zoom`, `folder`, `code`, `play`, `clock`, `refresh`, `palette`, `share`, `book`, `music`.

An icon-only button takes an `aria-label` that says what it does.

## Where to start

- **Presentation site:** `ro-navbar`, a title with `ro-arch`, short sections, `ro-accordion` for questions, a form, `ro-footer`.
- **Shop:** `ro-product` in `ro-grid`, the cart in `ro-drawer`, details in `ro-modal`.
- **Dashboard:** `ro-sidebar`, `ro-stat`, `ro-chart`, `ro-table`.
- **AI chat:** `ro-chat`, `ro-tool` for the steps, `ro-approval` before anything important, `ro-composer`.
- **Sign-in:** `ro-field` with `data-ro-validate`, `ro-divider-line` between the options.

## Before you hand it over

- [ ] Every `ro-` class exists in `components.md`.
- [ ] It works at 360 px wide, with no sideways scrolling.
- [ ] Questions that open and close are pairs of `<h3>` and `<p>` inside `ro-accordion`, with no `<details>` or `<summary>`.
- [ ] There is no Markdown, such as `**`, inside the HTML.
- [ ] The script works even if line breaks get lost when copied: comments only with `/* */`, never `//`, a semicolon at the end of every statement and text in single quotes, with no backticks.
- [ ] Everything needed to fulfil the request is mandatory in the form (`required` on fields, `data-required` on `ro-calendar`), each with a `ro-error`. Deliveries and visits use `data-min="today"`.
- [ ] Every field has a `label`, every image has an `alt`, there is a single `h1`.
- [ ] No colour codes in the HTML or CSS, apart from the theme variables in `:root`.
- [ ] It looks good with `data-theme="light"` too.
- [ ] No `id` is repeated.
