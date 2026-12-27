# Rosalba components

Copy the HTML from here. Change the copy, the `id`s and the `name`s; keep the classes, the `aria-` and the `data-ro-` attributes.

## Foundations

The colours, type and measures every piece uses. Change them here and everything follows.

### Colours

Each colour has a dark and a light version. Use the variable, never the raw colour code: that way, when you change the kit's colour, every piece changes with it.

```css
:root {
  --ro-accent: light-dark(#b83464, #f9a1a9);
  --ro-on-accent: light-dark(#ffffff, #2a1628);
}
```

### Typography

Bodoni italic for titles, Instrument Sans for reading and JetBrains Mono for code.

```html
<div class="ro-stack">
  <h1 class="ro-display">Made by hand</h1>
  <h2 class="ro-title">Section title</h2>
  <h3 class="ro-heading">Card title</h3>
  <p class="ro-lead">An opening paragraph, larger and softer, to introduce the page.</p>
  <p class="ro-text">Body text, with a <a class="ro-link" href="#tipografia">link</a>, some <code class="ro-mark">npm run dev</code> and a key <kbd class="ro-kbd">Ctrl</kbd> <kbd class="ro-kbd">K</kbd>.</p>
</div>
```

### Icons

Drawn for this kit. They follow the text size and colour. Click one to copy it.

```html
<i class="ro-i ro-i-heart" aria-hidden="true"></i>
```

### Layout

Four classes to line anything up. Set the spacing with --gap.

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

## Actions

Everything people press. On hover a second line appears: that is the signature of this kit.

### Button

One primary per screen. The others stay quieter.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-primary">Create project</button>
  <button class="ro-btn">See example</button>
  <button class="ro-btn ro-btn-soft">Save draft</button>
  <button class="ro-btn ro-btn-ghost">Cancel</button>
  <button class="ro-btn ro-btn-danger">Delete</button>
</div>
```

### Sizes and states

Three sizes, with an icon, disabled and loading.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-primary ro-btn-sm">Small</button>
  <button class="ro-btn ro-btn-primary">Medium</button>
  <button class="ro-btn ro-btn-primary ro-btn-lg">Large</button>
</div>
<div class="ro-row" style="margin-top: 1rem">
  <button class="ro-btn"><i class="ro-i ro-i-download" aria-hidden="true"></i> Download</button>
  <button class="ro-btn" disabled>Disabled</button>
  <button class="ro-btn ro-btn-primary" aria-busy="true">Saving</button>
</div>
```

### Icon button

Always with an aria-label, so screen reader users know what it does.

```html
<div class="ro-row">
  <button class="ro-btn ro-btn-icon ro-btn-primary" aria-label="New" data-ro-tip="New"><i class="ro-i ro-i-plus"></i></button>
  <button class="ro-btn ro-btn-icon" aria-label="Edit" data-ro-tip="Edit"><i class="ro-i ro-i-edit"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="Notifications" data-ro-tip="Notifications"><i class="ro-i ro-i-bell"></i></button>
  <button class="ro-btn ro-btn-icon ro-btn-ghost" aria-label="Switch theme" data-ro-tip="Switch theme" data-ro-theme><i class="ro-i ro-i-moon"></i></button>
</div>
```

### Button group

For sibling actions that work on the same thing.

```html
<div class="ro-btn-group" role="group" aria-label="Edit the item">
  <button class="ro-btn"><i class="ro-i ro-i-edit" aria-hidden="true"></i> Edit</button>
  <button class="ro-btn"><i class="ro-i ro-i-copy" aria-hidden="true"></i> Duplicate</button>
  <button class="ro-btn"><i class="ro-i ro-i-trash" aria-hidden="true"></i> Delete</button>
</div>
```

### Like

The heart fills on click and the count follows.

```html
<button class="ro-like" aria-pressed="false" data-ro-toggle>
  <i class="ro-i ro-i-heart" aria-hidden="true"></i>
  <span class="ro-sr">Like</span> <span data-count>128</span>
</button>
```

### Copy

Copies fixed text or whatever is in another element, with data-ro-copy="#id".

```html
<div class="ro-input-group" style="max-width: 24rem">
  <input class="ro-input" id="link-copia" value="https://github.com/bru-z" readonly aria-label="Address">
  <button class="ro-btn ro-btn-icon ro-btn-sm" data-ro-copy="#link-copia" aria-label="Copy address"><i class="ro-i ro-i-copy"></i></button>
</div>
```

## Forms

Real browser fields, just prettier. They work with a keyboard and on phones.

### Text field

With a label, help text and an icon. The label is always visible.

```html
<div class="ro-stack" style="max-width: 24rem">
  <div class="ro-field">
    <label for="nome">Name</label>
    <input class="ro-input" id="nome" autocomplete="name">
  </div>
  <div class="ro-field">
    <label for="email">E-mail</label>
    <div class="ro-input-group">
      <i class="ro-i ro-i-mail" aria-hidden="true"></i>
      <input class="ro-input" id="email" type="email" placeholder="you@example.com" aria-describedby="email-ajuda">
    </div>
    <p class="ro-help" id="email-ajuda">Only used to send your receipt.</p>
  </div>
</div>
```

### Validation

Add data-ro-validate to the form. Errors show on submit and clear as people fix them.

```html
<form class="ro-stack" data-ro-validate novalidate style="max-width: 24rem">
  <div class="ro-field">
    <label for="v-email">E-mail</label>
    <input class="ro-input" id="v-email" type="email" required>
    <p class="ro-error">Enter a full email address, like name@site.com.</p>
  </div>
  <div class="ro-field">
    <label for="v-site">Website address</label>
    <input class="ro-input" id="v-site" type="url" required>
    <p class="ro-error">The address must start with https://.</p>
  </div>
  <button class="ro-btn ro-btn-primary">Send</button>
</form>
```

### Text area

Grows as people type and counts the characters.

```html
<div class="ro-field" style="max-width: 28rem">
  <label for="recado">Message</label>
  <textarea class="ro-input" id="recado" maxlength="240">Hi! I would like a website for my flower studio.</textarea>
  <span class="ro-counter" aria-hidden="true"></span>
</div>
```

### Select

The browser's own list, so it opens the right way on phones.

```html
<div class="ro-field" style="max-width: 20rem">
  <label for="tipo">Project type</label>
  <div class="ro-select">
    <select class="ro-input" id="tipo">
      <option>Site</option>
      <option>Web app</option>
      <option>AI agent</option>
      <option>Data dashboard</option>
    </select>
  </div>
</div>
```

### Checkbox

Tick as many as you like. The middle one shows the “some” state.

```html
<fieldset class="ro-field">
  <legend>What to include</legend>
  <label class="ro-check"><input type="checkbox" checked> Mobile version</label>
  <label class="ro-check"><input type="checkbox" data-ro-indeterminate> Inner pages</label>
  <label class="ro-check"><input type="checkbox"> English version</label>
  <label class="ro-check"><input type="checkbox" disabled> Shop, coming soon</label>
</fieldset>
```

### Radio

One at a time, marked with a small heart.

```html
<fieldset class="ro-field">
  <legend>Timeline</legend>
  <label class="ro-check"><input type="radio" name="prazo" checked> This month</label>
  <label class="ro-check"><input type="radio" name="prazo"> In the next three months</label>
  <label class="ro-check"><input type="radio" name="prazo"> No rush</label>
</fieldset>
```

### Switch

Turns on and off right away, with no save button.

```html
<div style="max-width: 24rem">
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch" checked> Email me</label>
  <label class="ro-switch ro-switch-end"><input type="checkbox" role="switch"> Quiet mode</label>
</div>
```

### Choice cards

When each option needs a short explanation.

```html
<div class="ro-choices" role="radiogroup" aria-label="Answer mode">
  <label class="ro-choice"><input type="radio" name="modo" checked><strong>Fast</strong><span>Short answers for everyday use.</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>Balanced</strong><span>Thinks a little before answering.</span></label>
  <label class="ro-choice"><input type="radio" name="modo"><strong>Deep</strong><span>For long, hard problems.</span></label>
</div>
```

### Segmented control

Switches the view of a screen, between two and four options.

```html
<div class="ro-segmented" role="radiogroup" aria-label="Period">
  <label><input type="radio" name="periodo"> Week</label>
  <label><input type="radio" name="periodo" checked> Month</label>
  <label><input type="radio" name="periodo"> Year</label>
</div>
```

### Slider

For approximate values. The number follows along.

```html
<div class="ro-field" style="max-width: 24rem">
  <div class="ro-row ro-row-between">
    <label class="ro-label" for="criatividade">Creativity</label>
    <output for="criatividade" data-suffix="%">70%</output>
  </div>
  <input class="ro-slider" id="criatividade" type="range" value="70">
</div>
```

### Number stepper

Respects the field's minimum and maximum.

```html
<div class="ro-stepper">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Decrease"><i class="ro-i ro-i-minus"></i></button>
  <input type="number" value="3" min="1" max="12" aria-label="Quantity">
  <button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Increase"><i class="ro-i ro-i-plus"></i></button>
</div>
```

### Search

With the shortcut hinted in the corner.

```html
<form class="ro-input-group" role="search" style="max-width: 24rem">
  <i class="ro-i ro-i-search" aria-hidden="true"></i>
  <input class="ro-input" type="search" placeholder="Search projects" aria-label="Search projects">
  <kbd class="ro-kbd" aria-hidden="true">/</kbd>
</form>
```

### Password

The eye shows and hides what was typed.

```html
<div class="ro-field" style="max-width: 24rem">
  <label for="senha-1">Password</label>
  <div class="ro-input-group">
    <input class="ro-input" id="senha-1" type="password" autocomplete="new-password">
    <button class="ro-btn ro-btn-icon ro-btn-sm" type="button" data-ro-password aria-pressed="false" aria-label="Show password"><i class="ro-i ro-i-eye"></i></button>
  </div>
  <p class="ro-help">At least 12 letters, numbers or symbols.</p>
</div>
```

### One-time code

One single field drawn as six. It accepts paste and phone autofill.

```html
<div class="ro-field">
  <label for="codigo">6-digit code</label>
  <input class="ro-otp" id="codigo" inputmode="numeric" maxlength="6" autocomplete="one-time-code">
</div>
```

### Calendar

Arrow keys walk through the days, Page Up and Page Down change the month. data-min and data-max limit the dates.

```html
<div class="ro-calendar" data-ro-calendar data-name="visita" data-value="2027-03-14" data-min="2027-03-02"></div>
```

### Date field

The calendar inside a popover. The chosen date goes to the field and to the form. With data-required, a day has to be picked.

```html
<div class="ro-field" style="max-width: 20rem">
  <span class="ro-label" id="data-nome">Visit date</span>
  <button class="ro-input ro-date" type="button" popovertarget="data-1" aria-labelledby="data-nome data-valor">
    <span id="data-valor" data-empty>Pick a day</span> <i class="ro-i ro-i-calendar" aria-hidden="true"></i>
  </button>
  <div class="ro-popover" id="data-1" popover>
    <div class="ro-calendar" data-ro-calendar data-name="visita"></div>
  </div>
</div>
```

### Autocomplete

Filters as people type, accents or not. It builds on the native datalist.

```html
<div class="ro-field" style="max-width: 20rem">
  <label for="cidade">City</label>
  <div class="ro-combo" data-ro-combo>
    <input class="ro-input" id="cidade" list="cidades" placeholder="Type or choose">
    <datalist id="cidades">
      <option value="Athens"></option>
      <option value="Florence"></option>
      <option value="Lisboa"></option>
      <option value="Rome"></option>
      <option value="São Paulo"></option>
      <option value="Venice"></option>
    </datalist>
  </div>
</div>
```

### Colour picker

Name each colour in aria-label, for people who cannot see it.

```html
<fieldset class="ro-swatches">
  <legend>Finish</legend>
  <label style="--c: #f2a3b0"><input type="radio" name="cor" aria-label="Pink" checked></label>
  <label style="--c: #f3efec"><input type="radio" name="cor" aria-label="Plaster"></label>
  <label style="--c: #4a2b46"><input type="radio" name="cor" aria-label="Plum"></label>
  <label style="--c: #b58a4c"><input type="radio" name="cor" aria-label="Bronze"></label>
</fieldset>
```

### Heart rating

From one to five. Works with the arrow keys.

```html
<fieldset class="ro-rating">
  <legend>How was it?</legend>
  <label><input type="radio" name="nota" value="1" aria-label="1 heart"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="2" aria-label="2 hearts"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="3" aria-label="3 hearts"><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="4" aria-label="4 hearts" checked><i class="ro-i ro-i-heart"></i></label>
  <label><input type="radio" name="nota" value="5" aria-label="5 hearts"><i class="ro-i ro-i-heart"></i></label>
</fieldset>
```

### File drop

Click or drag. The file name shows up below.

```html
<label class="ro-drop">
  <input type="file" multiple>
  <i class="ro-i ro-i-upload" aria-hidden="true"></i>
  <strong>Drop your files here</strong>
  <span>or click to choose, up to 10 MB each</span>
</label>
```

### Tag input

Enter or comma adds a tag. Backspace in the empty field removes the last one.

```html
<div class="ro-field" style="max-width: 28rem">
  <label for="assuntos">Topics</label>
  <div class="ro-tags" data-ro-tags="assuntos">
    <input id="assuntos" value="art, history, code" placeholder="Type and press Enter">
  </div>
</div>
```

## Display

Pieces that present content: cards, lists, code, text that opens and closes.

### Card

With ro-card-link the whole card becomes clickable and stays accessible.

```html
<div class="ro-grid">
  <article class="ro-card ro-card-link">
    <h3 class="ro-heading"><a href="#cartao">Personal newspaper</a></h3>
    <p>One edition a day, written by AI from the sources you choose.</p>
    <div class="ro-card-foot"><span class="ro-badge">Python</span><span class="ro-badge">AI</span></div>
  </article>
  <article class="ro-card ro-card-framed">
    <h3 class="ro-heading">Featured</h3>
    <p>The double-line frame marks what matters most. Use it on one only.</p>
    <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">Open</button></div>
  </article>
</div>
```

### Media card

The first image reaches the edges by itself.

```html
<article class="ro-card" style="max-width: 20rem">
  <img class="ro-card-media" src="your-image.webp" alt="Bust of Michelangelo's David in pink tones" style="object-position: 50% 28%">
  <h3 class="ro-heading">Art guide</h3>
  <p class="ro-muted">Point your camera at an artwork and hear its story.</p>
</article>
```

### Pricing card

The list uses hearts: full for what is included, empty for what is not.

```html
<div class="ro-card ro-card-framed" style="max-width: 20rem; margin: 6px">
  <h3 class="ro-heading">Studio</h3>
  <p class="ro-price"><strong>$9</strong><span>per month</span></p>
  <ul class="ro-ticks">
    <li>Unlimited projects</li>
    <li>Three team members</li>
    <li data-off>Custom domain</li>
  </ul>
  <button class="ro-btn ro-btn-primary ro-btn-block">Get Studio</button>
</div>
```

### Profile card

An arched portrait, like a sculpture in its niche.

```html
<div class="ro-card ro-profile" style="max-width: 19rem">
  <span class="ro-avatar ro-avatar-arch"><img src="your-image.webp" alt=""></span>
  <h3 class="ro-heading">David, the model</h3>
  <p class="ro-muted">Marble, 1504. Works standing still and is never late.</p>
  <div class="ro-row"><button class="ro-btn ro-btn-primary ro-btn-sm">Follow</button><button class="ro-btn ro-btn-sm">Message</button></div>
</div>
```

### Badge

A state or a number, in a word or two.

```html
<div class="ro-row">
  <span class="ro-badge">Draft</span>
  <span class="ro-badge ro-badge-solid">New</span>
  <span class="ro-badge ro-badge-line">v0.1</span>
  <span class="ro-badge ro-badge-ok ro-badge-dot">Live</span>
  <span class="ro-badge ro-badge-warn ro-badge-dot">In review</span>
  <span class="ro-badge ro-badge-bad ro-badge-dot">Failed</span>
  <span class="ro-badge ro-badge-info ro-badge-dot">Queued</span>
</div>
```

### Chip

For filtering, with aria-pressed, or removing, with a close button.

```html
<div class="ro-chips">
  <button class="ro-chip" aria-pressed="true" data-ro-toggle>All</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>Sites</button>
  <button class="ro-chip" aria-pressed="false" data-ro-toggle>Agents</button>
  <span class="ro-chip">Data <button data-ro-dismiss aria-label="Remove Data"><i class="ro-i ro-i-x"></i></button></span>
</div>
```

### Avatar

With a photo, initials, a status or as a group.

```html
<div class="ro-row" style="--gap: 1.25rem">
  <span class="ro-avatar ro-avatar-lg"><img src="your-image.webp" alt="David"></span>
  <span class="ro-avatar" data-status="online" role="img" aria-label="Lia, online">L</span>
  <span class="ro-avatar" data-status="away" role="img" aria-label="Theo, away">T</span>
  <span class="ro-avatars" role="img" aria-label="Lia, Nina and 4 more">
    <span class="ro-avatar">L</span><span class="ro-avatar">N</span><span class="ro-avatar">+4</span>
  </span>
</div>
```

### List

An image or icon, text and an action at the end of the row.

```html
<ul class="ro-list">
  <li><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>Design and research</small></div><button class="ro-btn ro-btn-sm">Invite</button></li>
  <li><span class="ro-avatar">T</span><div><strong>Theo Ramos</strong><small>Data and automation</small></div><button class="ro-btn ro-btn-sm">Invite</button></li>
  <li><span class="ro-avatar">N</span><div><strong>Nina Prado</strong><small>Content</small></div><span class="ro-badge">Invited</span></li>
</ul>
```

### Accordion

Built with the native details element. Opening one closes the other.

```html
<div class="ro-accordion">
  <details name="duvidas" open>
    <summary>Do I need to install anything?</summary>
    <p>No. There are two files: one for styles and one for behaviour.</p>
  </details>
  <details name="duvidas">
    <summary>Does it work with React or Vue?</summary>
    <p>Yes. The pieces are CSS classes. After adding something new to the page, call Rosalba.init().</p>
  </details>
  <details name="duvidas">
    <summary>Can I swap the pink for another colour?</summary>
    <p>You can. Change --ro-accent and --ro-on-accent and everything follows.</p>
  </details>
</div>
```

### Tabs

Arrow keys move between tabs.

```html
<div data-ro-tabs>
  <div class="ro-tabs-list" role="tablist" aria-label="Project details">
    <button role="tab" aria-selected="true">Overview</button>
    <button role="tab">Files <span class="ro-badge">12</span></button>
    <button role="tab">History</button>
  </div>
  <div class="ro-tabs-panel" role="tabpanel"><p>Studio website with a shop and a calendar. Due in March.</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>Twelve files, the last one uploaded yesterday.</p></div>
  <div class="ro-tabs-panel" role="tabpanel" hidden><p>The home page was approved on Tuesday.</p></div>
</div>
```

### Tooltip

Shows on hover or keyboard focus. Esc hides it. Never keep something essential only there.

```html
<button class="ro-btn" data-ro-tip="Published 2 hours ago">Hover over me</button>
```

### Popover

Opens next to the button with a bit of content. Clicking outside closes it.

```html
<button class="ro-btn" popovertarget="balao-1">How is this worked out?</button>
<div class="ro-popover" id="balao-1" popover>
  <p><strong>Average of the last 30 days</strong></p>
  <p class="ro-muted">We add up the visits and divide by the days the site was live.</p>
</div>
```

### Timeline

Each moment is a pearl on the string.

```html
<ol class="ro-timeline">
  <li><time datetime="1501">1501</time><strong>The block is handed over</strong><p>Michelangelo receives a marble block that two other sculptors had given up on.</p></li>
  <li><time datetime="1504">1504</time><strong>David is finished</strong><p>The statue is placed in the square, in front of the palace in Florence.</p></li>
  <li><time datetime="1873">1873</time><strong>It moves to the Accademia</strong><p>The statue moves indoors, to the museum where it still stands.</p></li>
</ol>
```

### Code window

Highlights HTML, CSS, JavaScript and Python. Say which in data-lang: html, css or code.

```html
<figure class="ro-code">
  <figcaption>bru.js <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy aria-label="Copy code"><i class="ro-i ro-i-copy"></i></button></figcaption>
  <pre><code data-lang="code">// a little about me
const bru = {
  does: ['sites', 'systems', 'AI agents'],
  likes: ['classical art', 'chess'],
};

create(bru.does[0]);</code></pre>
</figure>
```

### Terminal

Commands take data-cmd and get a heart at the start of the line.

```html
<figure class="ro-code ro-term">
  <figcaption>terminal</figcaption>
  <pre><p data-cmd>git clone https://github.com/bru-z/aurora-gazette</p><p>Cloning into 'aurora-gazette'...</p><p data-cmd>cd aurora-gazette</p></pre>
</figure>
```

### Quote

One short line set large. Always say whose it is.

```html
<figure class="ro-quote">
  <blockquote>Know thyself.</blockquote>
  <figcaption>Inscription at the temple of Apollo, Delphi</figcaption>
</figure>
```

### Progress

As a bar or a ring. With no value, the bar keeps moving.

```html
<div class="ro-row" style="--gap: 2rem">
  <div class="ro-ring" style="--v: 72" role="progressbar" aria-valuenow="72" aria-label="Course">72%</div>
  <div class="ro-stack" style="flex: 1; min-width: 12rem">
    <progress class="ro-progress" value="40" max="100" aria-label="Uploading photos">40%</progress>
    <progress class="ro-progress" aria-label="Preparing"></progress>
  </div>
</div>
```

### Loading

A spinner, a beating heart or a skeleton where content will be.

```html
<div class="ro-row" style="--gap: 2rem">
  <span class="ro-spinner" role="status" aria-label="Loading"></span>
  <span class="ro-spinner ro-spinner-heart" role="status" aria-label="Loading"></span>
  <div class="ro-stack" style="flex: 1; min-width: 12rem; --gap: .6rem" aria-hidden="true">
    <span class="ro-skeleton" style="width: 45%"></span><span class="ro-skeleton"></span><span class="ro-skeleton" style="width: 80%"></span>
  </div>
</div>
```

### Empty state

Says what will show up there and how to begin.

```html
<div class="ro-empty">
  <span class="ro-empty-arch"><i class="ro-i ro-i-heart" aria-hidden="true"></i></span>
  <h3 class="ro-heading">No favourites yet</h3>
  <p>Tap the heart on a project to keep it here.</p>
  <button class="ro-btn ro-btn-primary">Browse projects</button>
</div>
```

### Pearl divider

Separates parts of a page. With ro-divider-line it becomes a plain line.

```html
<div class="ro-stack" style="--gap: 2rem">
  <div class="ro-divider" role="separator"><i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></div>
  <div class="ro-divider ro-divider-line">or continue with email</div>
</div>
```

### Arch frame

For portraits and sculpture. Best with a transparent background.

```html
<figure class="ro-arch" style="max-width: 14rem">
  <img src="your-image.webp" alt="Bust of Michelangelo's David in pink tones">
</figure>
```

### Carousel

Swipe it, scroll it or use the buttons.

```html
<div class="ro-carousel">
  <div class="ro-carousel-track">
    <div class="ro-card"><h3 class="ro-heading">Sites</h3><p class="ro-muted">Pages that explain what you do.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Web apps</h3><p class="ro-muted">Records, calendars and routines in one place.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Agents</h3><p class="ro-muted">Repeated tasks done while you rest.</p></div>
    <div class="ro-card"><h3 class="ro-heading">Dashboards</h3><p class="ro-muted">The month's numbers on one screen.</p></div>
  </div>
  <div class="ro-carousel-nav">
    <button class="ro-btn ro-btn-icon" data-ro-slide="-1" aria-label="Previous"><i class="ro-i ro-i-left"></i></button>
    <button class="ro-btn ro-btn-icon" data-ro-slide="1" aria-label="Next"><i class="ro-i ro-i-right"></i></button>
  </div>
</div>
```

### Gallery with zoom

Click a picture to enlarge it. Arrow keys go to the next one.

```html
<ul class="ro-gallery" data-ro-gallery>
  <li><a href="your-image.webp"><img src="your-image.webp" alt="David's bust from the front"></a></li>
  <li><a href="your-image.webp"><img src="your-image.webp" alt="Detail of the eyes"></a></li>
  <li><a href="your-image.webp"><img src="your-image.webp" alt="Detail of the curls"></a></li>
  <li><a href="your-image.webp"><img src="your-image.webp" alt="The bust in profile"></a></li>
</ul>
```

### Before and after

Drag to compare two images of the same size. Arrow keys work too.

```html
<figure class="ro-compare" style="max-width: 18rem">
  <img src="your-image.webp" alt="The bust in white plaster">
  <img src="your-image.webp" alt="The same bust in pink">
  <input type="range" value="50" aria-label="Compare the two images">
</figure>
```

### Task board

Drag with the mouse or use the small arrows, which also work on phones and keyboards.

```html
<div class="ro-board">
  <section class="ro-board-col">
    <h3>To do <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>Choose the cover photos</p><footer><span class="ro-badge ro-badge-info">Design</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Move to the previous column"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Move to the next column"><i class="ro-i ro-i-right"></i></button></div></footer></article>
    <article class="ro-task"><p>Translate the copy</p><footer><span class="ro-badge ro-badge-warn">Content</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Move to the previous column"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Move to the next column"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>Doing <span class="ro-badge" data-count></span></h3>
    <article class="ro-task"><p>Build the shop page</p><footer><span class="ro-badge ro-badge-ok">Code</span><div><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="-1" aria-label="Move to the previous column"><i class="ro-i ro-i-left"></i></button><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-move="1" aria-label="Move to the next column"><i class="ro-i ro-i-right"></i></button></div></footer></article>
  </section>
  <section class="ro-board-col">
    <h3>Done <span class="ro-badge" data-count></span></h3>
  </section>
</div>
```

### File tree

Shows the folders and files of a project. Click a folder to open it.

```html
<ul class="ro-tree">
  <li><details open><summary>my-site</summary>
    <ul>
      <li><details><summary>fonts</summary><ul><li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> bodoni-moda.woff2</span></li></ul></details></li>
      <li><span aria-current="true"><i class="ro-i ro-i-file" aria-hidden="true"></i> index.html</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.css</span></li>
      <li><span><i class="ro-i ro-i-file" aria-hidden="true"></i> rosalba.js</span></li>
    </ul>
  </details></li>
</ul>
```

## Navigation

So people know where they are and how to reach the rest.

### Navbar

When space runs out, the links move into the menu.

```html
<header class="ro-navbar">
  <div class="ro-navbar-in">
    <a class="ro-brand" href="#barra-topo">Flora <i class="ro-i ro-i-heart-fill" aria-hidden="true"></i></a>
    <button class="ro-btn ro-btn-icon ro-btn-ghost ro-navbar-toggle" aria-expanded="false" aria-label="Menu"><i class="ro-i ro-i-menu"></i></button>
    <nav class="ro-navbar-links" aria-label="Main">
      <a href="#barra-topo" aria-current="page">Home</a>
      <a href="#barra-topo">Work</a>
      <a href="#barra-topo">About</a>
      <a class="ro-btn ro-btn-primary ro-btn-sm" href="#barra-topo">Get a quote</a>
    </nav>
  </div>
</header>
```

### Sidebar

For web apps, with groups, icons and counts.

```html
<nav class="ro-sidebar" aria-label="App">
  <a class="ro-brand" href="#barra-lado">Flora</a>
  <a href="#barra-lado" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> Home</a>
  <a href="#barra-lado"><i class="ro-i ro-i-message" aria-hidden="true"></i> Chats <span class="ro-badge">3</span></a>
  <a href="#barra-lado"><i class="ro-i ro-i-chart" aria-hidden="true"></i> Numbers</a>
  <p class="ro-sidebar-label">Account</p>
  <a href="#barra-lado"><i class="ro-i ro-i-user" aria-hidden="true"></i> Profile</a>
  <a href="#barra-lado"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Settings</a>
</nav>
```

### Breadcrumbs

Shows where in the site this page lives.

```html
<nav aria-label="Breadcrumbs">
  <ol class="ro-crumbs">
    <li><a href="#caminho">Projects</a></li>
    <li><a href="#caminho">Sites</a></li>
    <li aria-current="page">Flower studio</li>
  </ol>
</nav>
```

### Pagination

For long lists split into pages.

```html
<nav aria-label="Pages">
  <ul class="ro-pages">
    <li><a href="#paginacao" aria-label="Previous page"><i class="ro-i ro-i-left"></i></a></li>
    <li><a href="#paginacao">1</a></li>
    <li><a href="#paginacao" aria-current="page">2</a></li>
    <li><a href="#paginacao">3</a></li>
    <li><span>…</span></li>
    <li><a href="#paginacao">9</a></li>
    <li><a href="#paginacao" aria-label="Next page"><i class="ro-i ro-i-right"></i></a></li>
  </ul>
</nav>
```

### Steps

For processes with a fixed order. data-done marks what is behind you.

```html
<ol class="ro-steps">
  <li data-done>Chat</li>
  <li data-done>Design</li>
  <li aria-current="step">Build</li>
  <li>Launch</li>
</ol>
```

### Dropdown menu

Opens wherever there is room. Arrow keys walk through the items.

```html
<button class="ro-btn" popovertarget="menu-1">Options <i class="ro-i ro-i-down" aria-hidden="true"></i></button>
<div class="ro-menu" id="menu-1" popover>
  <button><i class="ro-i ro-i-edit" aria-hidden="true"></i> Rename</button>
  <button><i class="ro-i ro-i-copy" aria-hidden="true"></i> Duplicate</button>
  <button><i class="ro-i ro-i-link" aria-hidden="true"></i> Copy link</button>
  <hr>
  <button data-danger><i class="ro-i ro-i-trash" aria-hidden="true"></i> Delete</button>
</div>
```

### Command palette

One search to go anywhere. With data-ro-hotkey="k" it opens on Ctrl+K. This site uses it too.

```html
<button class="ro-btn" data-ro-open="#comandos-1"><i class="ro-i ro-i-search" aria-hidden="true"></i> Open search</button>
<dialog class="ro-command" id="comandos-1" aria-label="Command palette">
  <div class="ro-command-search"><i class="ro-i ro-i-search" aria-hidden="true"></i><input placeholder="What are you looking for?" aria-label="Search"></div>
  <div class="ro-command-list">
    <p>Create</p>
    <button><i class="ro-i ro-i-plus" aria-hidden="true"></i> New project</button>
    <button><i class="ro-i ro-i-message" aria-hidden="true"></i> New chat</button>
    <p>Go to</p>
    <a href="#comandos"><i class="ro-i ro-i-chart" aria-hidden="true"></i> Numbers</a>
    <a href="#comandos"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Settings</a>
    <div class="ro-command-none" hidden>Nothing by that name. Try a shorter word.</div>
  </div>
</dialog>
```

### Bottom bar

The main menu on phones, close to the thumb. Three to five items.

```html
<nav class="ro-tabbar" aria-label="Phone menu" style="max-width: 24rem">
  <a href="#barra-baixo" aria-current="page"><i class="ro-i ro-i-home" aria-hidden="true"></i> Home</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-search" aria-hidden="true"></i> Search</a>
  <button class="ro-tabbar-main"><span><i class="ro-i ro-i-plus" aria-hidden="true"></i></span> Create</button>
  <a href="#barra-baixo"><i class="ro-i ro-i-heart" aria-hidden="true"></i> Saved</a>
  <a href="#barra-baixo"><i class="ro-i ro-i-user" aria-hidden="true"></i> Profile</a>
</nav>
```

### Footer

A short introduction and up to three columns of links.

```html
<footer class="ro-footer">
  <div class="ro-footer-in">
    <div><a class="ro-brand" href="#rodape">Flora</a><p>Websites and apps for small studios.</p></div>
    <ul><li>Studio</li><li><a href="#rodape">Work</a></li><li><a href="#rodape">About</a></li></ul>
    <ul><li>Help</li><li><a href="#rodape">FAQ</a></li><li><a href="#rodape">Contact</a></li></ul>
    <ul><li>Links</li><li><a href="https://github.com/bru-z">GitHub</a></li></ul>
  </div>
</footer>
```

## Dialogs and feedback

What comes over the screen to share news or ask for a decision.

### Alert

Four kinds, always with an icon and words, never colour alone.

```html
<div class="ro-stack">
  <div class="ro-alert ro-alert-ok"><i class="ro-i ro-i-ok" aria-hidden="true"></i><div><strong>Site published</strong><p>It may take a few minutes to reach everyone.</p></div></div>
  <div class="ro-alert ro-alert-info"><i class="ro-i ro-i-info" aria-hidden="true"></i><div><strong>New version available</strong></div></div>
  <div class="ro-alert ro-alert-warn"><i class="ro-i ro-i-warn" aria-hidden="true"></i><div><strong>Your domain expires in 5 days</strong></div></div>
  <div class="ro-alert ro-alert-bad" role="alert"><i class="ro-i ro-i-error" aria-hidden="true"></i><div><strong>The photo was not uploaded</strong><p>It is over 10 MB. Make it smaller and try again.</p></div><button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-dismiss aria-label="Close"><i class="ro-i ro-i-x"></i></button></div>
</div>
```

### Toast

Leaves after five seconds, but waits while the mouse is over it.

```html
<div class="ro-row">
  <button class="ro-btn" data-ro-toast='{"title":"Draft saved","type":"ok"}'>Save draft</button>
  <button class="ro-btn" data-ro-toast='{"title":"You are offline","text":"We will retry on our own.","type":"bad"}'>Show an error</button>
</div>
```

```js
Rosalba.toast({
  title: 'Project archived',
  type: 'ok',
  action: { label: 'Undo', run: () => undo() },
});
```

### Modal

Uses the native dialog: it keeps focus inside and closes with Esc or a click outside.

```html
<button class="ro-btn ro-btn-primary" data-ro-open="#janela-1">Invite someone</button>
<dialog class="ro-modal" id="janela-1" aria-labelledby="janela-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="janela-1-titulo">Invite to the project</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="Close"><i class="ro-i ro-i-x"></i></button>
  </div>
  <p>They get a link by email and can comment, but not edit.</p>
  <div class="ro-field"><label for="convite">E-mail</label><input class="ro-input" id="convite" type="email"></div>
  <div class="ro-modal-foot">
    <button class="ro-btn" data-ro-close>Cancel</button>
    <button class="ro-btn ro-btn-primary" data-ro-close data-ro-toast='{"title":"Invite sent","type":"ok"}'>Send invite</button>
  </div>
</dialog>
```

### Confirm

A question before something final. Focus starts on cancel.

```html
<button class="ro-btn ro-btn-danger" id="excluir-1">Delete project</button>
```

```js
const button = document.querySelector('#excluir-1');
button.onclick = async () => {
  const yes = await Rosalba.confirm({
    title: 'Delete this project?',
    text: 'Its 12 files will be gone for good.',
    yes: 'Delete', danger: true,
  });
  if (yes) Rosalba.toast({ title: 'Project deleted' });
};
```

### Drawer

Slides in from the side, for details and filters. ro-drawer-left switches sides.

```html
<button class="ro-btn" data-ro-open="#gaveta-1"><i class="ro-i ro-i-sliders" aria-hidden="true"></i> Filters</button>
<dialog class="ro-drawer" id="gaveta-1" aria-labelledby="gaveta-1-titulo">
  <div class="ro-modal-head">
    <h2 class="ro-heading" id="gaveta-1-titulo">Filters</h2>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" data-ro-close aria-label="Close"><i class="ro-i ro-i-x"></i></button>
  </div>
  <fieldset class="ro-field">
    <legend>Type</legend>
    <label class="ro-check"><input type="checkbox" checked> Sites</label>
    <label class="ro-check"><input type="checkbox"> Agents</label>
  </fieldset>
  <button class="ro-btn ro-btn-primary ro-btn-block" data-ro-close style="margin-top: 1.5rem">Apply filters</button>
</dialog>
```

### Banner

At the top of the site, for one piece of news at a time.

```html
<div class="ro-banner" role="region" aria-label="News">
  <p>Version 0.1 is out. <a href="#faixa">See what changed</a></p>
  <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Close"><i class="ro-i ro-i-x"></i></button>
</div>
```

### Cookie notice

Both answers carry the same weight. It sits in the corner of the screen; here data-static keeps it in place. The choice arrives in the ro:consent event.

```html
<section class="ro-consent" data-static aria-labelledby="cookies-1">
  <h2 class="ro-heading" id="cookies-1">May we count visits?</h2>
  <p>We use one cookie to learn which pages help most. The site works the same if you say no.</p>
  <div class="ro-row">
    <button class="ro-btn" data-ro-consent="no">No, thanks</button>
    <button class="ro-btn" data-ro-consent="yes">Yes, count me</button>
  </div>
</section>
```

## Shop

For selling pieces, planners, art or services. Payment is up to the service you choose.

### Product

A large photo, a name and a price. The heart saves it for later.

```html
<div class="ro-grid" style="--min: 11rem; --gap: 1.5rem">
  <article class="ro-product">
    <span class="ro-badge ro-badge-solid">New</span>
    <button class="ro-like" data-ro-toggle aria-pressed="false" aria-label="Save the pink bust"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="your-image.webp" alt=""></a>
    <h3><a href="#produto">Pink bust, 11 in</a></h3>
    <p>$38</p>
    <button class="ro-btn ro-btn-sm">Add to cart</button>
  </article>
  <article class="ro-product">
    <button class="ro-like" data-ro-toggle aria-pressed="true" aria-label="Save the Curls print"><i class="ro-i ro-i-heart"></i></button>
    <a class="ro-product-photo" href="#produto" tabindex="-1" aria-hidden="true"><img src="your-image.webp" alt=""></a>
    <h3><a href="#produto">Curls, 12 x 16 print</a></h3>
    <p>$12 <del>$16</del></p>
    <button class="ro-btn ro-btn-sm">Add to cart</button>
  </article>
</div>
```

### Cart

Adds up by itself when a quantity changes. The total arrives in the ro:cart event.

```html
<div class="ro-cart" data-ro-cart data-currency="USD" style="max-width: 28rem">
  <ul>
    <li data-price="38">
      <img src="your-image.webp" alt="">
      <div><strong>Pink bust</strong><small>28 cm</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Decrease"><i class="ro-i ro-i-minus"></i></button><input type="number" value="1" min="1" max="9" aria-label="Pink bust quantity"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Increase"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>Remove</button>
      </div>
    </li>
    <li data-price="12">
      <img src="your-image.webp" alt="">
      <div><strong>Curls</strong><small>12 x 16 print</small></div>
      <b></b>
      <div>
        <div class="ro-stepper"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="-1" aria-label="Decrease"><i class="ro-i ro-i-minus"></i></button><input type="number" value="2" min="1" max="9" aria-label="Curls quantity"><button class="ro-btn ro-btn-icon" type="button" data-ro-step="1" aria-label="Increase"><i class="ro-i ro-i-plus"></i></button></div>
        <button class="ro-btn ro-btn-ghost ro-btn-sm" data-ro-remove>Remove</button>
      </div>
    </li>
  </ul>
  <p class="ro-cart-total">Total <b data-total></b></p>
  <button class="ro-btn ro-btn-primary ro-btn-lg ro-btn-block">Go to payment</button>
  <p class="ro-cart-none ro-muted">Your cart is empty.</p>
</div>
```

### Testimonial

The heart score takes halves, through --v. Only use words from real customers.

```html
<figure class="ro-card ro-testimonial" style="max-width: 26rem; margin: 0">
  <span class="ro-hearts" style="--v: 4.5" role="img" aria-label="4.5 out of 5 hearts"></span>
  <blockquote>It arrived in one piece, well packed, and looks lovely on the shelf. It just took two extra days.</blockquote>
  <footer><span class="ro-avatar">L</span><div><strong>Lia Campos</strong><small>Bought the pink bust</small></div></footer>
</figure>
```

## Data

Charts read a plain table. Without JavaScript, the table shows instead. The colours were tested for colour blindness.

### Stat

The value, the comparison and the trend. data-down colours a drop.

```html
<div class="ro-grid" style="--min: 12rem">
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">Visits</span>
    <span class="ro-stat-value">8,420</span>
    <span class="ro-stat-delta"><b>+12%</b> vs. November</span>
    <svg class="ro-spark" data-ro-spark="4,5,4,6,5,7,6,8,7,9,10,12"></svg>
  </div>
  <div class="ro-card ro-stat">
    <span class="ro-stat-label">Orders</span>
    <span class="ro-stat-value">312</span>
    <span class="ro-stat-delta" data-down><b>−4%</b> vs. November</span>
    <svg class="ro-spark" data-ro-spark="9,10,8,9,11,10,9,8,9,8,7,8"></svg>
  </div>
</div>
```

### Line chart

Hover, tap or use the arrow keys to read each point.

```html
<figure class="ro-chart" data-type="line">
  <figcaption>Visits per month</figcaption>
  <table>
    <thead><tr><th>Month</th><th>Site</th><th>Shop</th></tr></thead>
    <tbody>
      <tr><th>Jul</th><td>5,100</td><td>2,300</td></tr>
      <tr><th>Aug</th><td>5,900</td><td>2,150</td></tr>
      <tr><th>Sep</th><td>6,400</td><td>2,800</td></tr>
      <tr><th>Oct</th><td>6,200</td><td>3,400</td></tr>
      <tr><th>Nov</th><td>7,500</td><td>3,900</td></tr>
      <tr><th>Dec</th><td>8,420</td><td>4,700</td></tr>
    </tbody>
  </table>
</figure>
```

### Column chart

For comparing periods. The tallest column shows its value.

```html
<figure class="ro-chart" data-type="columns">
  <figcaption>Orders per day</figcaption>
  <table>
    <thead><tr><th>Day</th><th>Orders</th></tr></thead>
    <tbody>
      <tr><th>Mon</th><td>32</td></tr>
      <tr><th>Tue</th><td>41</td></tr>
      <tr><th>Wed</th><td>38</td></tr>
      <tr><th>Thu</th><td>47</td></tr>
      <tr><th>Fri</th><td>63</td></tr>
      <tr><th>Sat</th><td>58</td></tr>
      <tr><th>Sun</th><td>33</td></tr>
    </tbody>
  </table>
</figure>
```

### Bar chart

For comparing names. Put them in order, largest first.

```html
<figure class="ro-chart" data-type="bars">
  <figcaption>Where visits come from</figcaption>
  <table>
    <thead><tr><th>Source</th><th>Visits</th></tr></thead>
    <tbody>
      <tr><th>Search</th><td>3,900</td></tr>
      <tr><th>Social media</th><td>2,450</td></tr>
      <tr><th>Direct</th><td>1,320</td></tr>
      <tr><th>E-mail</th><td>750</td></tr>
    </tbody>
  </table>
</figure>
```

### Donut chart

Parts of a whole, in up to four slices.

```html
<figure class="ro-chart" data-type="donut">
  <figcaption>Projects by type</figcaption>
  <table>
    <thead><tr><th>Type</th><th>Projects</th></tr></thead>
    <tbody>
      <tr><th>Sites</th><td>14</td></tr>
      <tr><th>Web apps</th><td>9</td></tr>
      <tr><th>Agents</th><td>7</td></tr>
      <tr><th>Dashboards</th><td>4</td></tr>
    </tbody>
  </table>
</figure>
```

### Heatmap

In the style of a contributions grid. --n goes from 0 to 4.

```html
<div class="ro-heat" role="img" aria-label="Activity over the last weeks">
  <i style="--n: 0"></i><i style="--n: 2"></i><i style="--n: 4"></i><i style="--n: 1"></i>
  <!-- one <i> per day, seven per column -->
</div>
```

### Table

Click a column title to sort. With data-ro-sort="number" it sorts as numbers.

```html
<div class="ro-table-wrap">
  <table class="ro-table">
    <caption>Projects</caption>
    <thead><tr><th scope="col" data-ro-sort>Name</th><th scope="col" data-ro-sort>Status</th><th scope="col" class="ro-num" data-ro-sort="number">Hours</th></tr></thead>
    <tbody>
      <tr><th scope="row">Flower studio</th><td><span class="ro-badge ro-badge-ok ro-badge-dot">Live</span></td><td class="ro-num">42</td></tr>
      <tr><th scope="row">Clinic calendar</th><td><span class="ro-badge ro-badge-warn ro-badge-dot">In review</span></td><td class="ro-num">118</td></tr>
      <tr><th scope="row">Receipt reader</th><td><span class="ro-badge ro-badge-info ro-badge-dot">Queued</span></td><td class="ro-num">7</td></tr>
    </tbody>
  </table>
</div>
```

## Artificial intelligence

The pieces of a chat and an agent: the conversation, what it is doing and what it needs you to approve.

### Chat

People get the pink bubble. The AI writes straight on the page, with room for long answers.

```html
<ol class="ro-chat">
  <li class="ro-msg ro-msg-me">Who made David?</li>
  <li class="ro-msg">
    <span class="ro-avatar ro-avatar-sm" aria-hidden="true">R</span>
    <div class="ro-msg-body">
      <p>Michelangelo, between 1501 and 1504, in Florence. He was 26 when he started.</p>
      <div class="ro-msg-actions">
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-copy="Michelangelo, between 1501 and 1504, in Florence." aria-label="Copy"><i class="ro-i ro-i-copy"></i></button>
        <button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-toggle aria-pressed="false" aria-label="Good answer"><i class="ro-i ro-i-heart"></i></button>
      </div>
    </div>
  </li>
</ol>
```

### Thinking

Three dots and, when possible, what is going on.

```html
<span class="ro-thinking" role="status">Reading the museum catalogue</span>
```

### Streaming answer

Writes word by word with Rosalba.stream(). For people who prefer less motion, it shows all at once.

```html
<div class="ro-stack">
  <p class="ro-text" id="resposta-1" style="min-height: 3.2em">Press the button to watch the answer arrive.</p>
  <div><button class="ro-btn" id="responder-1"><i class="ro-i ro-i-play" aria-hidden="true"></i> Play the answer</button></div>
</div>
```

```js
document.querySelector('#responder-1').onclick = () => Rosalba.stream(
  document.querySelector('#resposta-1'),
  'David looks to the side because he is watching Goliath. It is the moment before the stone.',
);
```

### Prompt composer

Enter sends and Shift+Enter adds a line. The text arrives in the ro:send event.

```html
<form class="ro-composer" id="escrever-1">
  <textarea rows="1" placeholder="Ask about an artwork" aria-label="Message"></textarea>
  <div class="ro-composer-bar">
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="Attach a file"><i class="ro-i ro-i-plus"></i></button>
    <button class="ro-btn ro-btn-ghost ro-btn-icon" type="button" aria-label="Tools"><i class="ro-i ro-i-sliders"></i></button>
    <button class="ro-btn ro-btn-primary ro-btn-icon" aria-label="Send"><i class="ro-i ro-i-send"></i></button>
  </div>
</form>
```

```js
document.querySelector('#escrever-1')
  .addEventListener('ro:send', e => Rosalba.toast({ title: e.detail }));
```

### Attachments

Files that go along with the message, with upload progress.

```html
<ul class="ro-files">
  <li><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>facade.jpg</strong><small>2,4 MB</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Remove facade.jpg"><i class="ro-i ro-i-x"></i></button></li>
  <li><i class="ro-i ro-i-file" aria-hidden="true"></i><strong>catalogue-2027.pdf</strong><small>Uploading, 60%</small><button class="ro-btn ro-btn-ghost ro-btn-sm ro-btn-icon" data-ro-dismiss aria-label="Cancel catalogue-2027.pdf"><i class="ro-i ro-i-x"></i></button><progress class="ro-progress" value="60" max="100" aria-label="catalogue-2027.pdf upload"></progress></li>
</ul>
```

### Suggestions

A head start for people who do not know what to ask yet.

```html
<div class="ro-chips">
  <button class="ro-chip"><i class="ro-i ro-i-spark" aria-hidden="true"></i> Explain this sculpture</button>
  <button class="ro-chip"><i class="ro-i ro-i-calendar" aria-hidden="true"></i> Plan a museum day</button>
  <button class="ro-chip"><i class="ro-i ro-i-globe" aria-hidden="true"></i> Compare Greece and Rome</button>
</div>
```

### Agent step

Shows what the agent is doing. Click to see the details.

```html
<div class="ro-tools">
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-search" aria-hidden="true"></i> Searched the collection <span class="ro-badge ro-badge-ok">Done</span></summary>
    <div>Found 3 works with “David” in the title.</div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-database" aria-hidden="true"></i> Saving to the database <span class="ro-spinner" role="status" aria-label="In progress"></span></summary>
    <div><code class="ro-mark">INSERT INTO works …</code></div>
  </details>
  <details class="ro-tool">
    <summary><i class="ro-i ro-i-mail" aria-hidden="true"></i> Send the summary <span class="ro-badge ro-badge-bad">Failed</span></summary>
    <div>That email address does not exist. Fix it and try again.</div>
  </details>
</div>
```

### Agent map

Who hands work to whom, in data-to. The path to whoever is working keeps moving.

```html
<div class="ro-flow" data-ro-flow>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pedido" data-to="no-pesquisa no-imagens"><i class="ro-i ro-i-message" aria-hidden="true"></i><strong>Front desk</strong><small>Understood the request</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-pesquisa" data-state="running" data-to="no-revisao"><i class="ro-i ro-i-search" aria-hidden="true"></i><strong>Research</strong><small>Reading 6 sources</small></li>
    <li class="ro-node" id="no-imagens" data-to="no-revisao"><i class="ro-i ro-i-image" aria-hidden="true"></i><strong>Images</strong><small>Done</small></li>
  </ul>
  <ul class="ro-flow-col">
    <li class="ro-node" id="no-revisao" data-state="waiting"><i class="ro-i ro-i-ok" aria-hidden="true"></i><strong>Review</strong><small>Waiting for research</small></li>
  </ul>
</div>
```

### Code changes

What the agent wants to remove and add. Each line is a span with data-del or data-add.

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

### Approval request

So the agent stops and asks before anything important.

```html
<section class="ro-card ro-approval" aria-labelledby="aprovacao-1">
  <header id="aprovacao-1"><i class="ro-i ro-i-lock" aria-hidden="true"></i> The agent wants to send an email</header>
  <p>To 48 people on the “News” list, with the subject “Shop open”.</p>
  <div class="ro-row">
    <button class="ro-btn ro-btn-primary">Send now</button>
    <button class="ro-btn">Read the email</button>
    <button class="ro-btn ro-btn-ghost">Don't send</button>
  </div>
</section>
```

### Agent card

Who it is, what it can use and whether it is working.

```html
<article class="ro-card ro-agent" style="max-width: 26rem">
  <span class="ro-avatar ro-avatar-lg" data-status="online" aria-hidden="true"><i class="ro-i ro-i-spark"></i></span>
  <h3 class="ro-heading">Librarian</h3>
  <p class="ro-muted">Reads, sums up and files documents.</p>
  <div class="ro-chips"><span class="ro-badge">Search</span><span class="ro-badge">Files</span><span class="ro-badge">Database</span></div>
  <div class="ro-card-foot"><button class="ro-btn ro-btn-primary ro-btn-sm">Chat</button><button class="ro-btn ro-btn-sm">Set up</button></div>
</article>
```

### Sources

Where the answer came from, in the order it was cited.

```html
<ul class="ro-sources">
  <li><a href="#fontes">Accademia Gallery</a></li>
  <li><a href="#fontes">Art encyclopedia</a></li>
</ul>
```

### Usage meter

How much of the conversation or plan has been used.

```html
<div class="ro-meter" style="max-width: 22rem">
  <div><span id="medidor-1">Conversation memory</span> <b>62%</b></div>
  <progress class="ro-progress" value="62" max="100" aria-labelledby="medidor-1">62%</progress>
</div>
```
