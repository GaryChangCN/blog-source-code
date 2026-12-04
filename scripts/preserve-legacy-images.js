'use strict';

const fs = require('fs');
const path = require('path');

// Keep old shared preview and theme image URLs valid without shipping the old UI.
const images = ['avatar.png', 'logo.svg', 'thumbnail.svg', 'og_image.png', 'favicon.svg'];
hexo.extend.generator.register('notebook-compat-images', function () {
  return images.map(name => ({
    path: 'images/' + name,
    data: fs.readFileSync(path.join(hexo.base_dir, 'themes', 'icarus', 'source', 'images', name))
  }));
});
