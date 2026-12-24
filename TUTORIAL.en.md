# Tutorial: build your first page with Rosalba

*Versão em português: [TUTORIAL.md](TUTORIAL.md)*

In about 30 minutes you go from nothing to a page of your own, **in any colour you like**, ready to put
online. No coding needed: you copy, paste and change the words.

> The kit comes in black and pink, but that is just the default. In [Step 5](#step-5-make-it-your-colour)
> you switch to your colour, and the whole page changes with it.

---

## Contents

1. [What you need](#what-you-need)
2. [Step 1: download the kit](#step-1-download-the-kit)
3. [Step 2: meet the pieces](#step-2-meet-the-pieces)
4. [Step 3: create the page](#step-3-create-the-page)
5. [Step 4: paste your first piece](#step-4-paste-your-first-piece)
6. [Step 5: make it your colour](#step-5-make-it-your-colour)
7. [Step 6: put it online](#step-6-put-it-online)
8. [Shortcut: ask an AI](#shortcut-ask-an-ai)
9. [When something goes wrong](#when-something-goes-wrong)

---

## What you need

- A computer with an up-to-date browser, such as Chrome or Edge.
- A text editor. [Visual Studio Code](https://code.visualstudio.com) is free and shows the code in colour,
  but Notepad works too.
- A GitHub account, only if you want to put the page online with Step 6.

## Step 1: download the kit

1. At the top of this GitHub page, click the green **Code** button and then **Download ZIP**.
2. Open your downloads folder, right-click the file and choose **Extract all**.
3. Keep the extracted folder somewhere easy to find.

> On Windows, extract before opening. Inside the ZIP, the page opens without its colours and typefaces.

## Step 2: meet the pieces

Double-click the `index.html` file. The kit's site opens in your browser, straight from the folder.

- Right at the top, click a colour in the palette and watch the whole site change.
- Press **Ctrl + K** to look for a piece by name.
- Play with the pieces: the buttons, menus and charts work right there.
- At the top, switch the theme (sun and moon) and the language (PT and EN). Copied code comes in the chosen language.
- Under **Full pages**, see nine ready-made pages. They are in the `examples/en` folder.

## Step 3: create the page

1. In your editor, create a new file and save it as `my-page.html`, **in the same folder** as `rosalba.css`.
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

1. On the kit's site, pick a piece, such as **Card**, and click **Copy HTML**.
2. In your editor, paste it below the `<!-- paste the pieces here -->` line and save.
3. In the browser, press **F5** to refresh your page.
4. Swap the words for your own. Change what sits between `>` and `<`; the rest can stay as it is.

Three things to watch:

- **Images:** change the address in `src="..."` to your own photo, for example `src="photos/studio.jpg"`, and
  describe the photo in `alt="..."`.
- **Repeated pieces:** if you use the same piece twice, change the `id` of the second one, because it cannot repeat.
- **Pieces with JavaScript:** some, such as Confirm, have a second snippet under **See the code**. Paste that one
  at the end of the page, between `<script>` and `</script>`, after the `rosalba.js` line.

## Step 5: make it your colour

1. On the kit's site, go to **Give it your colour** and pick one. The site changes right away.
2. If you like, change the corners and the title typeface too.
3. Click **Copy theme**.
4. Open `rosalba.css` in your editor, go to the last line, paste and save.

The text stays easy to read, because the editor adjusts the colour until the contrast is good. Your photos,
the charts and the notices (success, warning, error) keep their own colours.

Happy with black and pink? Then skip this step.

## Step 6: put it online

GitHub Pages publishes websites for free. With it, anyone can see your page.

1. On GitHub, create a new public repository, for example `my-site`.
2. Rename `my-page.html` to `index.html`, so it becomes the home page.
3. Click **uploading an existing file** and drag in four things: `index.html`, `rosalba.css`, `rosalba.js` and
   the `fonts` folder. If you used photos, drag their folder too.
4. Click **Commit changes**.
5. Go to **Settings > Pages**. Under **Branch**, choose `main` and click **Save**.
6. Wait a few minutes and refresh. The address shows at the top, something like `https://your-name.github.io/my-site/`.

> Move your page out first: the `index.html` that comes with the kit is the demo site, not your page.

## Shortcut: ask an AI

Instead of building piece by piece, you can describe the page to Claude:

1. On the kit's site, go to **Have an AI build it** and click **Copy the full guide**.
2. Open a new chat with Claude, paste the guide and write your request at the end. For example:

   > Use this guide to build a page for my flower shop, with a catalogue of six bouquets, prices and an
   > order form. Give it to me as a single file that I can save in the kit's folder.

3. Save the result as an `.html` file in the same folder as `rosalba.css` and open it in your browser.

If you use Claude skills or Claude Code, take the [`ai/en`](ai/en) folder instead of pasting the text.

## When something goes wrong

| What happened | What to do |
|---|---|
| The page opened with no colour and a plain typeface | The file must be in the same folder as `rosalba.css`. If it is elsewhere, fix the path in `href="..."`. |
| The colours are there, but not the title typeface | The `fonts` folder is missing next to `rosalba.css`. |
| Menus and dialogs don't open | Check that the `<script src="rosalba.js"></script>` line is at the end of the page. |
| I pasted a piece and nothing changed | Save the file and press F5. To clear the browser's memory, use Ctrl + F5. |
| The photo doesn't show | The name in `src` must match the file exactly, including capitals, accents and the `.jpg` or `.png` ending. |
| Two identical pieces open the same dialog | They share the same `id`. Change it in the second one, on both the button and the dialog. |
| The chart is blank | The table inside it needs a row of headings and numbers from the second column on. |
| The GitHub Pages address shows a 404 error | Wait a few minutes and check that the file is called `index.html`, all in lower case. |

---

Created by [Bru Z.](https://github.com/bru-z), under the [MIT](LICENSE) license. 🩷
