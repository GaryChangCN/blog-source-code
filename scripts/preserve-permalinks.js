'use strict';

// The site's 2020 build used a different date parser/timezone. Pin already
// published routes instead of letting a newer Hexo or build host rename them.
const published = require('../published-permalinks.json');

hexo.extend.filter.register('post_permalink', function (generatedPath) {
  const match = String(generatedPath).match(/^\/?\d{4}\/\d{2}\/\d{2}\/([^/]+)\/?$/);
  if (!match || !Object.prototype.hasOwnProperty.call(published, match[1])) {
    return generatedPath;
  }
  return published[match[1]];
}, 20);
