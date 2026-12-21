# Iron Swan

<img src="images/cover-image.webp" width="360" alt="Iron Swan cover featuring a metal swan on an anvil">

## About

Iron Swan is a web-book template. If you want to put a book on your own server somewhere and let people get on with reading it, this is for you. Everything is in plain HTML, CSS, JavaScript and Markdown. There’s nothing to install or build.

Be warned, it's super heavy metal, thus the name. It is good for all sorts of books, not just awesome books about dragons.

## Make a book

[Download Iron Swan (ZIP)](https://github.com/jkosem/IronSwan/archive/refs/heads/main.zip) and unzip it. Open the folder that has `index.html` and `book.txt` side by side. Rename that folder for your book and keep it for future updates.

The download already contains five numbered chapters. Start with chapter one and make it yours.

1. Open `markdown/chapter-01.md` and replace the sample text with your own. Start with your first paragraph. Iron Swan adds the chapter heading for you.
2. Open `book.txt` and replace the title, author and copyright with yours. Find `chapter-01.md | Introduction` and change **Introduction** to your chapter title. Keep the filename on the left.
3. Repeat with `markdown/chapter-02.md` and the next line in `book.txt`. The contents follows the order of those lines. Remove any sample chapters you don’t use, including their Markdown files.

Every chapter opens through the same `chapter.html` page. Leave that file beside `index.html`. You can leave the five numbered HTML pages alone. They keep older links working, so `chapter-01.html` still opens `markdown/chapter-01.md`.

- **Add chapter six.** Save your text as `markdown/chapter-06.md` and add `chapter-06.md | Your chapter title` to `book.txt`. That’s it. The contents links to `chapter.html?chapter=06` automatically. You don’t need to create another HTML file.
- **Add an image.** Put `map.webp` in the `images` folder. In your Markdown, write `![Map of the valley](images/map.webp)` where the image should appear. Use your own filename and a description of the image.
- **Rename a chapter.** Change the words after the bar. Keep the filename so bookmarks still work.
- **Move a chapter.** Move its line. The contents numbers and Previous/Next links follow along.
- **Remove a chapter.** Remove its line. If you want the text taken off the web too, remove the Markdown file from your host.

### Write in Markdown

Use blank lines between paragraphs. You can add headings, emphasis, links, images, blockquotes, horizontal rules, numbered and bulleted lists, and fenced code blocks. Iron Swan escapes raw HTML and rejects unsafe link schemes. Keep lists and inline formatting simple. The reader supports a subset of Markdown.

## Give your book its own look

Open `css/theme.css` and leave one import active. Choose Iron Swan (the default) or Starter Theme. Save and refresh the contents and a chapter.

To customize Starter Theme, open `css/starter-theme.css`. Its first line picks the original theme to build on. The next two settings choose the reading typeface and primary accent. Try a font already on your device. Scroll down a chapter to see the accent in the progress bar. Pick a color you can also read against the background. The reading sizes come from the template.

### Add your cover

Remove the supplied `images/cover-image.webp`. Put one cover in `images/` using the lowercase filename that matches its format.

| Format | Filename |
| --- | --- |
| WebP | `cover-image.webp` |
| JPEG | `cover-image.jpg` or `cover-image.jpeg` |
| PNG | `cover-image.png` |

A 1200 x 1500 pixel cover (4:5) is a good starting point. Both themes fill the reading column and keep the artwork’s proportions. No HTML edits are needed.

When changing formats, remove the old cover. Iron Swan uses the first image it can load in the order shown above, trying `.jpg` before `.jpeg`. If you leave the cover out, the page starts with the title and byline.

## Publish your book

To publish, upload the contents of your book folder to your web host. Keep `index.html` at the top level, alongside `book.txt`, and keep the `markdown`, `images`, `css` and `js` folders beside them. To fix a paragraph later, edit its Markdown file and upload the updated book to the same location. Keep the chapter filename so its link stays the same.

Open the book at its web address. Opening `index.html` directly from your computer can prevent the browser from loading `book.txt` and the chapters.

### Check the reading experience

1. On a phone and a computer, check the cover, title, byline and chapter order.
2. Open a chapter, scroll a few paragraphs and return to the contents. Choose **Continue reading** to pick up where you left off. Your place is saved in that browser.
3. Choose the same chapter from the contents list to start at the beginning. Check that the next chapter is the one you expect. On a keyboard, use the left and right arrows to change chapters and Escape to return to the contents.

<details>
<summary>Updating an older v1.1 book with numbered HTML pages</summary>

For an existing v1.1 book, keep your original Markdown and numbered HTML pages. Books without `book.txt` use their existing `js/config.js`; to adopt the new format, list each chapter in `book.txt`. Standard numbered filenames keep their old page addresses. Keep any custom mapping between numbered pages and differently named Markdown files in the legacy configuration.

</details>

## Project links

[Latest release](https://github.com/jkosem/IronSwan/releases/latest) · [Changelog](CHANGELOG.md) · [Roadmap](https://github.com/jkosem/IronSwan/blob/main/ROADMAP.md) · [Maintainer notes and tests](https://github.com/jkosem/IronSwan/blob/main/IronSwan-Project-Memory.md)

## Credits

- Logo typeface [Henriette](https://www.typejockeys.com/fonts/henriette) (Michael Hochleitner, TypeJockeys)
- Swan model generated with [Anything.world](https://anything.world/)
- Anvil actually done by myself with Blender Guru's (Andrew Price) [Creating an Anvil](https://www.blenderguru.com/tutorials/2018/1/17/creating-an-anvil-full-series) series

## License

[MIT License](LICENSE)

Copyright (c) 2025 Jim Kosem
