import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('games/index.html');
const source = read('games/game-filters.js');
const cards = [...html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)];
const categoryNames = [...html.matchAll(/data-category-filter="([^"]+)"/g)].map(match => match[1]);
const attribute = (text, name) => text.match(new RegExp(`${name}="([^"]*)"`))?.[1];
function element(dataset = {}) {
  return { dataset, hidden: false, textContent: '', attributes: {}, events: {},
    setAttribute(key, value) { this.attributes[key] = value; },
    addEventListener(key, callback) { this.events[key] = callback; },
    click() { this.events.click(); }, focus() { this.focused = true; } };
}
function setup(search = '') {
  const entries = cards.map(([_, attrs]) => element({ category: attribute(attrs, 'data-category'), themes: attribute(attrs, 'data-themes') }));
  const categories = categoryNames.map(categoryFilter => element({ categoryFilter }));
  const stock = element(), count = element(), empty = element(), reset = element(), group = element(), emptyText = element();
  const filters = element();
  filters.querySelectorAll = () => categories;
  filters.querySelector = selector => ({ '[data-stock-filter]': stock, '[data-filter-count]': count, '[role="group"]': group })[selector];
  empty.querySelector = () => emptyText;
  const document = {
    querySelector: selector => ({ '.game-filters': filters, '.game-filter-empty': empty, '[data-filter-reset]': reset })[selector],
    querySelectorAll: selector => selector === '#game-list > .game-entry' ? entries : [],
  };
  vm.runInNewContext(source, { document, location: { search }, URLSearchParams });
  return { entries, categories, stock, count, empty, reset, filters, emptyText, visible: () => entries.filter(entry => !entry.hidden).length };
}
test('static cards have unique links, supported categories and the published game order', () => {
  const published = new Map([
    ['oniku-quiz/', 'quiz'],
    ['nikuneko-company/', 'simulation'], ['oniku-adventure-2/', 'action'], ['nikuneko-puzzle/', 'puzzle'],
    ['oniku-mahjong/', 'table'], ['shooting-star-oniku-2/', 'action'], ['sumomo-love/', 'diagnosis'],
    ['kabukura225/', 'diagnosis'], ['orega-utta/', 'simulation'], ['tobe-oniku/', 'action'],
    ['hashire-oniku/', 'action'], ['ai-or-not/', 'quiz'], ['quiz/', 'quiz'],
  ]);
  const links = [];
  for (const [, attrs, body] of cards) {
    const link = body.match(/class="button" href="([^"?#]+)/)[1];
    const category = attribute(attrs, 'data-category');
    assert.ok(!/\bhidden\b/.test(attrs));
    assert.ok(categoryNames.includes(category));
    if (published.has(link)) assert.equal(category, published.get(link));
    links.push(link);
  }
  assert.equal(new Set(links).size, links.length);
  assert.deepEqual(links.filter(link => published.has(link)), [...published.keys()]);
  assert.match(html, /class="game-filters"[^>]*hidden/);
});
test('category counts, stock intersection, empty state and reset', () => {
  const ui = setup();
  assert.equal(ui.visible(), cards.length);
  ui.categories.forEach(button => {
    const category = button.dataset.categoryFilter;
    button.click();
    const expected = ui.entries.filter(entry => category === 'all' || entry.dataset.category === category);
    assert.deepEqual(ui.entries.filter(entry => !entry.hidden), expected);
    assert.equal(button.attributes['aria-pressed'], 'true');
    assert.equal(ui.categories.filter(button => button.attributes['aria-pressed'] === 'true').length, 1);
  });
  const stocks = ui.entries.filter(entry => (entry.dataset.themes || '').split(/\s+/).includes('stocks'));
  ui.categories[0].click(); ui.stock.click(); assert.equal(ui.visible(), stocks.length);
  ui.categories.find(button => button.dataset.categoryFilter === 'quiz').click();
  assert.deepEqual(ui.entries.filter(entry => !entry.hidden), stocks.filter(entry => entry.dataset.category === 'quiz'));
  ui.categories.find(button => button.dataset.categoryFilter === 'action').click();
  assert.equal(ui.visible(), 0); assert.equal(ui.empty.hidden, false);
  ui.reset.click(); assert.equal(ui.visible(), cards.length); assert.equal(ui.empty.hidden, true);
  assert.equal(ui.stock.attributes['aria-pressed'], 'false'); assert.equal(ui.categories[0].focused, true);
  assert.equal(ui.count.textContent, `${cards.length}作品中 ${cards.length}作品を表示`);
});
test('English mode announces counts and empty results in English', () => {
  const ui = setup('?lang=en');
  assert.equal(ui.count.textContent, `${cards.length} of ${cards.length} games`);
  assert.equal(ui.filters.attributes['aria-label'], 'Filter games');
  assert.equal(ui.emptyText.textContent, 'No games match these filters yet.');
});
