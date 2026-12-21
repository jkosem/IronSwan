# Iron Swan project memory

Iron Swan is a reusable MIT-licensed template. Keep each published book, its artwork and its deployment separate from this repository. Use ordinary static hosting and plain HTML, CSS, JavaScript and Markdown. Keep the template free of build steps, frameworks, databases and runtime dependencies.

## Current design

- [v1.5.2](https://github.com/jkosem/IronSwan/releases/tag/v1.5.2) is the published baseline. Theme independence is proposed in the [roadmap](ROADMAP.md). Keep proposed settings out of the author guide until they work.
- `js/book.js` reads `book.txt`. Title and author are required. Copyright is optional. Each chapter line pairs a unique Markdown filename with its title. The order controls numbering and navigation. The contents page loads the list without fetching chapter bodies.
- `chapter.html?chapter=01` opens `markdown/chapter-01.md`. Retain numbered HTML pages for existing links and the `js/config.js` fallback when the server returns 404 or 410 for `book.txt`. New chapters need only Markdown and a list entry.
- Continue reading restores the saved paragraph in the same browser. A normal contents link starts at the chapter opening. Preserve Previous, Next, the arrow keys and Escape.
- Preserve both themes and their shared `css/theme.css` entry point. Starter Theme exposes `--book-reading-font` and `--book-accent`. Check reading comfort at the default 19px phone and 20px desktop prose sizes.
- The cover fills the centred reading column at its original aspect ratio. Recommend 1200 x 1500 pixels. Try `images/cover-image` with lowercase extensions in WebP, JPG, JPEG and PNG order. Show the title and byline if none loads.
- The Markdown parser escapes raw HTML and filters URL schemes. Keep the supported subset explicit. Avoid claims of a comprehensive security audit.

## Technical checks

Run `node --test tests/*.test.mjs` with a recent Node.js release. No package installation is required. [GitHub Actions](.github/workflows/tests.yml) runs the regression and performance checks.

Keep gzip-compressed first-party CSS and JavaScript within 10 KiB each per page, excluding fonts and images. Check deployed pages with mobile throttling and a cold cache. Aim for Lighthouse performance of 95 or higher, LCP under 1.5 seconds and CLS below 0.1. Report measured results separately from these targets.

## Working agreements

- Check main, open pull requests and published releases before starting. Read the [README](README.md), [roadmap](ROADMAP.md) and [changelog](CHANGELOG.md). Keep the README informal, current and independent of any hosting provider. Use Git for older wording and the changelog for release outcomes.
- Keep this file and the roadmap out of book downloads via [export-ignore](.gitattributes). Preserve the supplied designs unless a change is requested.
- Use a branch and the [PR template](.github/pull_request_template.md). AI handles implementation, technical review, testing and documentation. Give the owner direct preview links and unchecked acceptance tasks that require no developer tools. Record what was tested and what remains unverified.
- The owner directs design and gives final acceptance. Follow the [review and release process](ROADMAP.md#review-and-release). Preserve branch protections and wait for explicit approval before merging.
