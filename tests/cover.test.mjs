import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<img [^>]*class="cover-image"[^>]*>\s*<script>([\s\S]*?)<\/script>/)[1];
const formats = ['webp', 'jpg', 'jpeg', 'png'];

for (const [index, format] of [...formats, null].entries()) {
  test('cover selection with ' + (format || 'no working image'), () => {
    const attempts = [];
    const cover = {
      hidden: true,
      removed: false,
      remove() { this.removed = true; },
      set src(path) {
        attempts.push(path);
        if (path === 'images/cover-image.' + format) this.onload();
        else this.onerror();
      }
    };
    runInNewContext(script, { document: { querySelector(selector) {
      assert.equal(selector, '.cover-image');
      return cover;
    } } });
    assert.deepEqual(attempts, formats.slice(0, index + 1).map(ext => 'images/cover-image.' + ext));
    assert.equal(cover.hidden, !format);
    assert.equal(cover.removed, !format);
  });
}
