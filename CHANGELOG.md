# IronSwan - changelog

On 19 December 2026 we published retrospective releases for [v1.0](https://github.com/jkosem/IronSwan/releases/tag/v1.0), [v1.1](https://github.com/jkosem/IronSwan/releases/tag/v1.1) and [v1.2](https://github.com/jkosem/IronSwan/releases/tag/v1.2) at their original commits. The dates below refer to the original milestones. [GitHub Releases](https://github.com/jkosem/IronSwan/releases) lists published downloads. See [Tags](https://github.com/jkosem/IronSwan/tags) for version references. The [roadmap](https://github.com/jkosem/IronSwan/blob/main/ROADMAP.md) describes future work. A merged PR is not automatically a published release.

## v1.5.2 - Choose your cover format

[Cover support in PR #21](https://github.com/jkosem/IronSwan/pull/21) · [Release notes](https://github.com/jkosem/IronSwan/releases/tag/v1.5.2)

Authors can now use WebP, JPG, JPEG or PNG covers without editing HTML. Remove the sample WebP before switching formats. If no image loads, the title and byline appear on their own.

## v1.5.1 - A cover that fits the reading column

The new 1200 x 1500 WebP cover fills the centred reading column in both themes and keeps its proportions. The Iron Swan theme displays the original colours without a contrast filter ([PR #18](https://github.com/jkosem/IronSwan/pull/18)).

The author guide now shows how to add chapters with Markdown and `book.txt` alone ([#15](https://github.com/jkosem/IronSwan/issues/15)) and how to put images in chapter text ([#7](https://github.com/jkosem/IronSwan/issues/7)). Existing numbered links still work.

## v1.5 · A book anyone can publish

Authors can download Iron Swan, edit the supplied numbered chapters, publish the book folder on their own web host and correct a paragraph at the same chapter address. The download omits the project memory and roadmap. The owner tested publishing and updating the book in [PR #14](https://github.com/jkosem/IronSwan/pull/14) and checked the ZIP in [PR #16](https://github.com/jkosem/IronSwan/pull/16). Published on 28 November 2026 at `c52d945`. See the [v1.5 release](https://github.com/jkosem/IronSwan/releases/tag/v1.5).

## v1.4 · A book with its own identity

Authors can choose Iron Swan or Starter Theme, set Starter Theme's reading typeface and accent, and use their own cover with either theme. The owner accepted the cover, typography and reading checks in [PR #13](https://github.com/jkosem/IronSwan/pull/13). Published on 28 November 2026 at `3d6aa53`. See the [v1.4 release](https://github.com/jkosem/IronSwan/releases/tag/v1.4).

## v1.3 · A better way to read

Continue reading returns to the paragraph at the top of the reading view in the same browser. Choosing a chapter from the contents starts at its opening. Accepted and published on 26 November in the [v1.3 release](https://github.com/jkosem/IronSwan/releases/tag/v1.3). PR #12 subsequently increased chapter text sizes.

## v1.2 - An easy book to create

Accepted and merged on 26 November 2026 at [9d8fb27](https://github.com/jkosem/IronSwan/commit/9d8fb27c64f5d985ea9574c017c9dbe6ec3f12e9). All seven owner checks are complete in [PR #8](https://github.com/jkosem/IronSwan/pull/8). [Regression and performance tests](https://github.com/jkosem/IronSwan/actions/runs/45892848153) passed on main.

Authors set the byline and ordered chapter list in `book.txt`. One shared reader opens new Markdown chapters. Chapter titles and numbering follow the list, and editing a title or order preserves bookmarks.

## v1.1 - A reliable web book

**Already merged into main (25 November 2026)**

- Readers get more dependable Markdown rendering, correct ordered lists and safer links ([PR #1](https://github.com/jkosem/IronSwan/pull/1)).
- The contents page no longer downloads all chapter text; reading progress and styles are more efficient ([PR #2](https://github.com/jkosem/IronSwan/pull/2)).
- Automated regression and performance checks reduce the risk of breaking working books ([PR #1](https://github.com/jkosem/IronSwan/pull/1), [PR #3](https://github.com/jkosem/IronSwan/pull/3)).

**Merged 26 November 2026 - [PR #4](https://github.com/jkosem/IronSwan/pull/4)**

- Improved reading accessibility, more stable chapter loading and a smaller cover image.
- User-centred versioned roadmap, project memory alignment and trackable owner acceptance testing. The README keeps its informal voice and archives earlier wording verbatim under dated snapshots.

The owner checklist is complete. The v1.1 release commit is [c23065a](https://github.com/jkosem/IronSwan/commit/c23065a0fd0d81942cef14b9cb9d911b432c1cf1). [GitHub Actions](https://github.com/jkosem/IronSwan/actions/runs/45890601434) passed on main and all 14 tests passed on a fresh checkout.

## Historical v1.0 - A working web book

The original README identified the existing working template as v1: chapter pages rendered Markdown, with a cover and initial reading design. The historical baseline is [7a4a577](https://github.com/jkosem/IronSwan/commit/7a4a5775b6c09ba446e24a8bd9c7bdd1553d93ac), 20 October 2026, the last main revision before the November work and the base of PR #1.

A local Chromium check on v1.0 and v1.1 loaded the cover image and five contents links, opened Introduction, followed Next to Character Development and returned to the contents. External fonts were disabled for this check.
