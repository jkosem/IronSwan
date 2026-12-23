# Iron Swan design intent

An author should be able to put a book on a static host, correct a chapter and keep existing links working. A reader should be able to return to the saved paragraph or deliberately start a chapter again. A designer should be able to change the book's identity without maintaining a separate reader.

## Proposed v1.6 experiment

**Question** Can a designer restyle navigation without changing shared code or making the next chapter harder to find?

**Evidence** [Chapter navigation](js/chapter.js) writes arrows into link text. The [contents](js/toc-generator.js) supplies a separate arrow. This is a technical observation. We do not yet know how often designers need to change these symbols.

**Smallest comparison** Keep the current book as a control. In an isolated fictional copy, compare a different theme treatment for arrows with the same readable link names. Keep the supplied designs intact. Check a multiword heading, chapter order, visible focus, accessible names and keyboard navigation. If the difference needs no shared changes, document the simpler route.

**Before release** Use the full [roadmap scenarios](ROADMAP.md#how-to-tell-when-it-works). Try both themes on phone and desktop, with and without a cover. Check legacy URLs, Continue reading and a fresh chapter start. Observe whether a designer can make the change unaided. Record gaps separately from failures.

## Try the workflow

In a planning conversation, enter “I want a different arrow in my book. Plan a comparison without changing the reader yet.”

Expect a small experiment using the current design as a control, with a way to verify link names and keyboard use. A proposed feature stays out of the author guide.
