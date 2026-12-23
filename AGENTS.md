# Working on Iron Swan

Start with [design intent](DESIGN_INTENT.md), [project memory](IronSwan-Project-Memory.md) and the [roadmap](ROADMAP.md). Check current main, open PRs, releases, the author guide and changelog before relying on a handoff.

## Plan the change

- Identify the author or reader task. Check the existing behaviour and agree on the simplest design before implementation.
- Use a sample book for comparisons. Keep published books, artwork and deployment separate from the template.
- Preserve static hosting, plain files, both supplied themes and old links. Keep the reader free of build steps and runtime dependencies.

## Verify and hand off

Run `node --test tests/*.test.mjs` and the relevant [technical checks](IronSwan-Project-Memory.md#technical-checks). Exercise the full task, including keyboard and narrow screens for UI changes. Target WCAG 2.2 AA and enhanced contrast, focus and target sizes. Distinguish verified behaviour, observed use, reports and assumptions. Never infer comfort from a passing test.

Use the [PR template](.github/pull_request_template.md). Link a working preview or a [sample workflow](DESIGN_INTENT.md#try-the-workflow). Leave owner tasks unchecked. Keep evidence and gaps separate. Record the next safe step in the PR and durable decisions in project memory. Keep maintainer documents out of book archives.

Follow the [release rules](ROADMAP.md#review-and-release). Require passing checks and explicit owner approval before merging. Verify the tag and published release before recording a new version.
