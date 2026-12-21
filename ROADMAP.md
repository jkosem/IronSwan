# Iron Swan roadmap

Iron Swan lets authors publish a book on their own website and gives readers a comfortable place to read it. Each book has its own copy of the template. Keep the files portable, the typography readable and the publishing steps short.

## Available now | [v1.5.2](https://github.com/jkosem/IronSwan/releases/tag/v1.5.2)

Authors edit Markdown and `book.txt`, choose Iron Swan or Starter Theme, add a WebP, JPG, JPEG or PNG cover and upload the folder to a static host. Readers can share chapter links and resume at a saved paragraph in the same browser.

See the [author guide](README.md) for instructions and the [changelog](CHANGELOG.md) for previous releases.

## Proposed for v1.6 | Complete theme independence

A designer should be able to give a book its own identity without editing the shared HTML or JavaScript. Keep visual choices in theme CSS and book-specific text and settings in `book.txt`. Authors should still be able to start with the supplied files and leave optional settings alone.

### How to tell when it works

- Create a visually distinct book using only theme CSS, book settings, Markdown and assets. Check the cover, contents, chapter headings, body text, progress bar and navigation together.
- Change the design of a multiword heading and a navigation arrow without touching the reader code. Verify that keyboard navigation and accessible labels still work.
- Open an existing book without new settings. Check both supplied themes on a phone and desktop, including chapter links, saved positions and the layout with and without a cover.

## Longer term | v2.0

Use published books to judge readiness. Can an author publish and correct a book unaided? Can a designer maintain its identity when updating the reader? Can a reader comfortably finish it on a phone? Let practical problems guide the work. There is no fixed release date.

## Review and release

Agree on the user problem and the simplest design before implementation. Keep related changes in one pull request where practical. Provide a working preview and unchecked, change-specific tasks in the [PR template](.github/pull_request_template.md). Describe what to do and what should be visible. Keep automated results separate.

The owner makes the final design and acceptance decisions. Resolve failures and retest, or record exceptions the owner explicitly accepts. Merge only with explicit approval and passing required checks. Verify the tag and published release before updating release status.
