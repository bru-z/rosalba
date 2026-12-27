# Tutorial: build your first page with Rosalba

*Versão em português: [TUTORIAL.md](TUTORIAL.md)*

In about 30 minutes you go from nothing to a page of your own, ready to put online. No coding
needed: you copy, paste and change the words.

---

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
10. [When something goes wrong](#when-something-goes-wrong)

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

- Press **Ctrl + K** to look for a piece by name.
- Play with the pieces: the buttons, menus and charts work right there.
- At the top, switch the theme (sun and moon) and the language (PT and EN). Copied code comes in the chosen language.
- Under **Full pages**, see nine ready-made pages. They are in the `examples/en` folder, and you
  can [start from one of them](#shortcut-start-from-a-ready-made-page).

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

4. On GitHub, create a new public repository, for example `my-site`.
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
2. Open that copy in your editor and press **Ctrl + H** (find and replace).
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

If you use Claude skills or Claude Code, take the [`ai/en`](ai/en) folder instead of pasting the text.

> The guide was made for Claude. We also tested it with Gemini, Grok and the free ChatGPT: all three built the page,
> but the last two needed a small fix. With other AIs, check the result more carefully.

## When something goes wrong

| What happened | What to do |
|---|---|
| The page opened with no colour and a plain typeface | The file must be in the same folder as `rosalba.css`. If it is elsewhere, fix the path in `href="..."`. |
| I copied an example page and it came out bare | Every `../../` still has to be replaced with nothing. See the [shortcut](#shortcut-start-from-a-ready-made-page). |
| The colours are there, but not the title typeface | The `fonts` folder is missing next to `rosalba.css`. |
| Menus and dialogs don't open | Check that the `<script src="rosalba.js"></script>` line is at the end of the page. |
| I pasted a piece and nothing changed | Save the file and press F5. To clear the browser's memory, use Ctrl + F5. |
| The photo doesn't show | The name in `src` must match the file exactly, including capitals, accents and the `.jpg` or `.png` ending. |
| I sent the form and got nothing | The kit only takes care of the interface. To receive it for real, connect the page to a form service. |
| Two identical pieces open the same dialog | They share the same `id`. Change it in the second one, on both the button and the dialog. |
| The chart says there is no data | The table inside it needs a row of headings and numbers from the second column on. |
| The GitHub Pages address shows a 404 error | Wait a few minutes and check that the file is called `index.html`, all in lower case. |

---

Created by [Bru Z.](https://github.com/bru-z), under the [MIT](LICENSE) license. 🩷
