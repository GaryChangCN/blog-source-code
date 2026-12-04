'use strict';

hexo.extend.generator.register('notebook-search', function (locals) {
  const posts = locals.posts.sort('-date').map(post => ({
    title: post.title,
    url: '/' + post.path.replace(/^\/+/, ''),
    date: post.date.format('YYYY-MM-DD'),
    topics: post.tags.map(tag => tag.name).concat(post.categories.map(category => category.name))
  }));
  return { path: 'article-index.json', data: JSON.stringify(posts) };
});
