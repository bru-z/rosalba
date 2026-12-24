---
name: rosalba
description: Builds pages and screens with Rosalba, the black and pink component kit in plain HTML, CSS and JavaScript. Use it when someone asks for a website, page, dashboard, form or chat screen made with Rosalba, or when the project already has a rosalba.css file.
---

# Rosalba

Rosalba has 92 components in `rosalba.css` and `rosalba.js`, with no dependencies and no build step. The HTML of every piece is in `components.md`, or right below this text when the two come together.

## How to work

1. Understand what the page is for and what its main action is.
2. Pick the pieces in `components.md`. Read a piece's snippet before using it: do not make up classes that are not there.
3. Build the page with real copy about the person's subject. No "lorem ipsum".
4. Write your own CSS only for the page's arrangement (columns, spacing), always with the kit's variables.
5. Go through the list at the end before you hand it over.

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
  <main class="ro-container">
    <h1 class="ro-display">Page title</h1>
    <p class="ro-lead">One sentence that explains the page.</p>
  </main>
  <script src="rosalba.js"></script>
</body>
</html>
```

`rosalba.css` looks for its typefaces in the `fonts/` folder beside it. `data-theme` can be `dark`, `light` or `auto`.

## Visual rules

- **Colours:** only through variables, such as `var(--ro-accent)`. The main ones are `--ro-bg`, `--ro-surface`, `--ro-surface-2`, `--ro-text`, `--ro-muted`, `--ro-accent`, `--ro-on-accent`, `--ro-line` and `--ro-line-strong`. For states: `--ro-ok`, `--ro-warn`, `--ro-bad`, `--ro-info`.
- **A new theme:** change the variables in `:root`, with `light-dark(light, dark)`. Do not change the pieces' own rules.
- **One primary button per screen** (`ro-btn-primary`). The others are `ro-btn`, `ro-btn-soft` or `ro-btn-ghost`.
- **The double line** (`ro-card-framed`) marks one thing only: the recommended plan, the featured item.
- **Type:** `ro-display` only for the page title, `ro-title` for sections, `ro-heading` for cards. Everything else uses the body typeface.
- **Ornament with care:** at most one arch (`ro-arch`) and one pearl divider (`ro-divider`) per page. Hearts only where the kit already uses them.
- **Not everything is a card.** Running text, lists and plain columns let the page breathe.
- **Spacing:** `ro-stack`, `ro-row` and `ro-grid`, with `style="--gap: 1.5rem"`. In `ro-grid`, `--min` is the smallest column width.
- **Charts:** a table inside `ro-chart`, with `data-type` set to `line`, `columns`, `bars` or `donut`. Up to four colours per chart.

## Copy rules

- Write the way people talk: short sentences, everyday words.
- A button says what happens: "Create project", not "Submit".
- An error says how to fix it: "Enter a full email address, like name@site.com".
- Do not make up testimonials, numbers or customers. If you need a sample, say it is a sample.

## What the JavaScript does

It wires up everything already on the page by itself. After creating new HTML, call `Rosalba.init(element)`.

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
- [ ] Every field has a `label`, every image has an `alt`, there is a single `h1`.
- [ ] No colour written directly in the HTML or CSS.
- [ ] It looks good with `data-theme="light"` too.
- [ ] No `id` is repeated.
