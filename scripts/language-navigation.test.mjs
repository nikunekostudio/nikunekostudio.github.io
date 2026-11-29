import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const script = fs.readFileSync(new URL('../i18n.js', import.meta.url), 'utf8');

for (const lang of ['ja', 'en']) {
  test(`language navigation preserves fragments, media and other parameters (${lang})`, () => {
    const location = new URL('https://nikuneko.com/gallery/?ref=gallery');
    if (lang === 'en') location.searchParams.set('lang', 'en');
    const anchor = (href, download = false) => Object.assign(new URL(href, location), {
      download,
      getAttribute: () => href,
    });
    const links = [
      anchor('#style-soft'), anchor('images/art.png'), anchor('../games/?ref=gallery#list'),
      anchor('../shop/?lang=ja'), anchor('https://example.com/'), anchor('/snapshot.html', true),
    ];
    const original = links.map(link => link.href);
    let switcher, onHashChange;
    const document = {
      documentElement: {},
      title: '',
      body: {append(node) { switcher = node; }},
      head: {append() {}},
      createElement: () => ({setAttribute() {}}),
      createTreeWalker: () => ({nextNode: () => false}),
      querySelectorAll(selector) {
        if (selector === 'a[href]:not([download])') return links.filter(link => !link.download);
        if (selector === 'a[href]') return links;
        return [];
      },
    };
    vm.runInNewContext(script, {
      document, location, URL, URLSearchParams, NodeFilter: {SHOW_TEXT: 4},
      MutationObserver: class { observe() {} },
      window: {addEventListener(event, callback) { if (event === 'hashchange') onHashChange = callback; }},
    });
    for (const index of [0, 1, 3, 4, 5]) assert.equal(links[index].href, original[index]);
    assert.equal(links[2].searchParams.get('lang'), lang === 'en' ? 'en' : null);
    assert.equal(links[2].searchParams.get('ref'), 'gallery');
    assert.equal(links[2].hash, '#list');
    location.hash = '#style-pixel';
    onHashChange();
    const target = new URL(switcher.href);
    assert.equal(target.pathname, '/gallery/');
    assert.equal(target.searchParams.get('ref'), 'gallery');
    assert.equal(target.searchParams.get('lang'), lang === 'ja' ? 'en' : null);
    assert.equal(target.hash, location.hash);
  });
}
