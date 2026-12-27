# Tutorial: build your first page with Rosalba

*Versão em português: [TUTORIAL.md](TUTORIAL.md)*

<img src="docs/tutorial-en.webp" width="100%" alt="Tutorial. Your first page in six steps, no coding needed: download, explore, create, paste, recolour and publish. At each step the bust of David turns a little, until it faces you.">

In about 30 minutes you go from nothing to a page of your own, ready to put online. No coding
needed: you copy, paste and change the words.

Rosalba has no installer. It is a set of files that sits in the same folder as your page, and it works even offline.

## Contents

1. [What you need](#what-you-need)
2. [Step 1: download the kit](#step-1-download-the-kit)
3. [Step 2: meet the pieces](#step-2-meet-the-pieces)
4. [Step 3: create the page](#step-3-create-the-page)
5. [Step 4: paste your first piece](#step-4-paste-your-first-piece)
6. [Step 5: change the colours, if you like](#step-5-change-the-colours-if-you-like)
7. [Step 6: put it online](#step-6-put-it-online)
8. [Shortcut: start from a ready-made page](#shortcut-start-from-a-ready-made-page)
9. [Shortcut: ask an AI](#shortcut-ask-an-ai)
10. [Already have a website? Add Rosalba to it](#already-have-a-website-add-rosalba-to-it)
11. [Update to a new version](#update-to-a-new-version)
12. [When something goes wrong](#when-something-goes-wrong)

## What you need

- A computer with an up-to-date browser, such as Chrome or Edge.
- A text editor. [Visual Studio Code](https://code.visualstudio.com) is free and shows the code in colour,
  but Notepad works too.
- A GitHub account, only if you want to put the page online with Step 6.

The keys here are for Windows. On a Mac, use **Cmd** instead of **Ctrl**, and **Cmd + R** instead of **F5**.

## Step 1: download the kit

<img src="docs/step-1.webp" width="100%" alt="The rosalba-main folder, open. index.html has a label saying open this one. The fonts folder, rosalba.css and rosalba.js are highlighted, because they go into your page.">

1. On [Rosalba's GitHub page](https://github.com/bru-z/rosalba), click the green **Code** button and then
   **Download ZIP**.
2. Open your downloads folder, right-click `rosalba-main.zip` and choose **Extract all**. On a Mac, a double click
   extracts it.
3. Open the extracted folder until you see the `index.html` file. On Windows there is often one `rosalba-main` inside
   another.
4. Keep that folder somewhere easy to find.

Only three things go into your page: the `fonts` folder, `rosalba.css` and `rosalba.js`. The rest is the kit's site,
the examples and this tutorial.

> On Windows, extract before opening. Inside the ZIP, the page opens without its colours and typefaces.
>
> Already use Git? `git clone https://github.com/bru-z/rosalba.git` does the same.

## Step 2: meet the pieces

<img src="docs/step-2.webp" width="100%" alt="The Card piece on the kit’s site, with the Copy HTML button highlighted below it.">

Double-click the `index.html` file. The kit's site opens in your browser, straight from the folder.
To take a look before downloading, it is also at [bru-z.github.io/rosalba](https://bru-z.github.io/rosalba/).

- Press **Ctrl + K** to look for a piece by name.
- Play with the pieces: the buttons, menus and charts work right there.
- At the top, switch the theme (sun and moon) and the language (PT and EN). Copied code comes in the chosen language.
- Under **Full pages**, see nine ready-made pages. They are in the `examples/en` folder, and you
  can [start from one of them](#shortcut-start-from-a-ready-made-page).

## Step 3: create the page

<img src="docs/step-3.webp" width="100%" alt="The my-page.html file in the editor and, on top of it, the same page open in the browser, with its title in italics on a dark background.">

1. In your editor, create a new file and save it as `my-page.html`, **in the same folder** as `rosalba.css`. In
   Notepad, choose **All files** under **Save as type**, so the name does not end in `.txt`.
2. Paste this text and save again:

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

<main class="ro-container ro-stack" style="--gap: 2rem; padding-block: 3rem">
  <h1 class="ro-display">My page</h1>
  <p class="ro-lead">One sentence that says what it is about.</p>

  <!-- paste the pieces here -->

</main>

<script src="rosalba.js"></script>
</body>
</html>
```

3. Double-click `my-page.html`. You should see the title in italics on a dark background.

`data-theme` picks the theme: `dark`, `light` or `auto`, which follows each person's device.

## Step 4: paste your first piece

<img src="docs/step-4.webp" width="100%" alt="In the code, the words Lia’s studio are highlighted between the greater-than and less-than signs. Below, the same card before, titled Featured, and after, titled Lia’s studio.">

1. On the kit's site, pick a piece, such as **Card**, and click **Copy HTML**.
2. In your editor, paste it below the `<!-- paste the pieces here -->` line and save.
3. In the browser, press **F5** to refresh your page.
4. Swap the words for your own. They sit between `>` and `<`, like **Featured** in
   `<h3 class="ro-heading">Featured</h3>`.

What is inside `<` and `>` can stay as it is, except in these cases:

- **Images:** change the address in `src="..."` to your own photo, for example `src="photos/studio.jpg"`, and
  describe the photo in `alt="..."`.
- **Links:** swap what is in `href="..."` for the address it should open, for example `href="contact.html"`.
- **Repeated pieces:** if you use the same piece twice, change the `id` of the second one, because it cannot repeat.

Some pieces, such as **Confirm**, have a second snippet, in JavaScript, under **See the code**. It goes at the end of
the page, after the `rosalba.js` line, like this:

```html
<script src="rosalba.js"></script>
<script>
  /* paste the piece's second snippet here */
</script>
</body>
</html>
```

## Step 5: change the colours, if you like

The kit comes in black and pink. If you like it that way, skip this step.

<img src="docs/colours.webp" width="100%" alt="The same portfolio page in five colours: pink, which is the default, mint, sky, gold and lavender.">

1. On the kit's site, go to **Give it your colour** and pick one. The site changes right away.
2. If you like, change the corners and the title typeface too.
3. Click **Copy theme**.
4. Open `rosalba.css` in your editor, go to the last line, paste and save.

The text stays easy to read, because the editor adjusts the colour until the contrast is good. Your photos,
the charts and the notices (success, warning, error) keep their own colours. In the
picture above, the photo of David was tinted to match.

## Step 6: put it online

<img src="docs/step-6.webp" width="100%" alt="The my-site folder, with fonts, index.html, rosalba.css and rosalba.js, becomes a page open at your-name.github.io/my-site. David now faces you, with a rose beside him.">

GitHub Pages publishes websites for free. With it, anyone can see your page.

1. On your computer, create a new folder, for example `my-site`. It holds **only** what goes online.
2. Copy `my-page.html`, `rosalba.css`, `rosalba.js` and the `fonts` folder into it. If you used photos, copy their
   folder too.
3. In the new folder, rename `my-page.html` to `index.html`, so it becomes the home page. It should look like this:

   ```
   my-site
   ├── fonts
   ├── index.html      (your page)
   ├── rosalba.css
   └── rosalba.js
   ```

4. On GitHub, click the **+** at the top and then **New repository**. Give it a name, for example `my-site`, choose
   **Public** and click **Create repository**.
5. Click **uploading an existing file** and drag in everything inside the `my-site` folder.
6. Click **Commit changes**.
7. Go to **Settings > Pages**. Under **Branch**, choose `main` and click **Save**.
8. Wait a few minutes and refresh that same screen, **Settings > Pages**. When the **Visit site** button shows at the
   top, the page is online. The address is next to it, something like `https://your-name.github.io/my-site/`.

> Do not rename it in the kit's folder: there is already an `index.html` there, which is the demo site.
>
> Also leave the credit and the license at the top of `rosalba.css` and `rosalba.js`. It is the only condition
> for using the kit for free, even in paid work.

## Shortcut: start from a ready-made page

The nine example pages can become yours too: portfolio, business landing page, shop, dashboard, chat, article,
settings, sign-in and 404 error.

1. Open the `examples/en` folder, copy the page you want, for example `landing.html`, and paste it into the
   folder with `rosalba.css`.
2. Open that copy in your editor and go to **Edit > Replace** (Ctrl + H on Windows).
3. Search for `../../`, leave the other box empty and click **Replace all**. Save.
4. Double-click the page. It should look just like the one on the kit's site.
5. Swap the words and photos for yours, as in [Step 4](#step-4-paste-your-first-piece).

Before you put it online, delete the lines with `site/example.js` and `site/icon.svg`: they are only for the kit's
site. The photos of David are in the `site` folder. If you keep any of them, take that folder along.

> The forms, the shop and the chat in the examples are only the look. To receive real orders or messages, the page
> has to be connected to a service that does it.

## Shortcut: ask an AI

Instead of building piece by piece, you can describe the page to Claude:

1. On the kit's site, go to **Have an AI build it** and click **Copy the full guide**.
2. Open a new chat with Claude, paste the guide and write your request at the end. For example:

   > Use this guide to build a page for my flower shop, with a catalogue of six bouquets, prices and an
   > order form. Give it to me as a single file, inside a code block, that I can save in the kit's folder.

3. Copy the answer with the copy button on the code block. If you select it with the mouse, the code can lose its
   line breaks and stop working.
4. Save it as an `.html` file in the same folder as `rosalba.css` and open it in your browser.

**Rather not paste the guide every time?** The [`ai/en/rosalba`](ai/en/rosalba) folder is a Claude skill, ready to use:

- **In Claude:** compress the `rosalba` folder into a ZIP and upload it under Skills.
  [Claude's help page](https://support.claude.com/en/articles/12512180-using-skills-on-claude) shows how.
- **In Claude Code:** copy the `rosalba` folder into `.claude/skills` in your project.

> The guide was made for Claude. We also tested it with Gemini, Grok and the free ChatGPT: all three built the page,
> but the last two needed a small fix. With other AIs, check the result more carefully.

## Already have a website? Add Rosalba to it

You can use just a few pieces on a site that already exists, without changing how the rest looks.

1. Copy the `fonts` folder, `rosalba.css` and `rosalba.js` into your site's folder.
2. On the page where you will use it, write `data-theme` on the `<html>` line: `light` if your site has a light
   background or `dark` if it has a dark one. Without it, the whole page can turn dark. With `dark`,
   fields and buttons that have no style of their own turn dark too.
3. Put the `rosalba.css` line inside `<head>`, **before** your site's own CSS, and the `rosalba.js` line before
   `</body>`.
4. Paste the pieces inside a `<div class="ro">`, as in the example. The kit's typeface and background apply only in
   there, and the `padding` is the space around them.

```html
<html lang="en" data-theme="light">
<head>
  <link rel="stylesheet" href="rosalba.css">
  <!-- your site's CSS goes on here -->
</head>
<body>
  <!-- your site -->

  <div class="ro" style="padding: 2rem">
    <!-- paste the pieces here -->
  </div>

  <script src="rosalba.js"></script>
</body>
</html>
```

Every class in the kit starts with `ro-`, so they do not mix with yours. If a piece looks off, check your site's CSS
for general rules, such as `button { ... }` or `h3 { ... }`: they apply to the pieces too.

> If your site creates pieces with JavaScript after it opens, call `Rosalba.init()` right after, to wire up their
> menus, charts and dialogs.

## Update to a new version

Your version is on the first line of `rosalba.css`, and [CHANGELOG.md](CHANGELOG.md) says what changed in each one.

1. If you pasted a theme at the end of `rosalba.css`, copy that part and keep it.
2. Download the kit again, as in [Step 1](#step-1-download-the-kit).
3. In your page's folder, replace `rosalba.css`, `rosalba.js` and the `fonts` folder with the new ones.
4. Paste your theme back at the end of the new `rosalba.css` and save.

Your page stays where it is, and nothing has to be redone.

## When something goes wrong

| What happened | What to do |
|---|---|
| The page opened with no colour and a plain typeface | The file must be in the same folder as `rosalba.css`. If it is elsewhere, fix the path in `href="..."`. |
| The file opens as text, not as a page | The name ended in `.txt`. Save it again as `my-page.html`, with **All files** under **Save as type**. |
| I copied an example page and it came out bare | Every `../../` still has to be replaced with nothing. See the [shortcut](#shortcut-start-from-a-ready-made-page). |
| The colours are there, but not the title typeface | The `fonts` folder is missing next to `rosalba.css`. |
| Menus and dialogs don't open | Check that the `<script src="rosalba.js"></script>` line is at the end of the page. |
| I pasted a piece and nothing changed | Save the file and press F5. To clear the browser's memory, use Ctrl + F5. |
| The photo doesn't show | The name in `src` must match the file exactly, including capitals, accents and the `.jpg` or `.png` ending. |
| I sent the form and got nothing | The kit only takes care of the interface. To receive it for real, connect the page to a form service. |
| Two identical pieces open the same dialog | They share the same `id`. Change it in the second one, on both the button and the dialog. |
| The chart says there is no data | The table inside it needs a row of headings and numbers from the second column on. |
| The GitHub Pages address shows a 404 error | Wait a few minutes and check that the file is called `index.html`, all in lower case. |

<p align="center"><img src="docs/divisoria.webp" width="520" alt=""></p>

Created by [Bru Z.](https://github.com/bru-z), under the [MIT](LICENSE) license. 🩷
