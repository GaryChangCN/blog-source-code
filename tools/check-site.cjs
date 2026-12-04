'use strict';

// Run after Hexo generation: node tools/check-site.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..', 'public');
const pinned = require('../published-permalinks.json');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
for (const url of Object.values(pinned)) {
  assert(read(url + 'index.html').includes('href="https://garychang.cn/' + encodeURI(url) + '"'), 'Missing or renamed article: ' + url);
}
const index = JSON.parse(read('article-index.json'));
for (const url of Object.values(pinned)) assert(index.some(post => post.url === '/' + url), 'Search entry missing: ' + url);
assert.equal(read('CNAME').trim(), 'garychang.cn');
for (const route of ['', 'about/', 'search/', 'archives/', 'archives/page/2/', 'categories/', 'tags/']) {
  assert(read(route + 'index.html').includes('notebook.css'));
}
console.log('Verified', Object.keys(pinned).length, 'published article links, search index, and navigation routes.');
