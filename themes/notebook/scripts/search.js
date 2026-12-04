'use strict';

// Prefer the historical date encoded in the pinned route over the build host's timezone.
function publishedDate(post) {
  const match = /^\/?(\d{4})\/(\d{2})\/(\d{2})\//.exec(post.path || '');
  return match ? match.slice(1).join('-') : post.date.format('YYYY-MM-DD');
}

hexo.extend.helper.register('notebook_date', publishedDate);

hexo.extend.generator.register('notebook-search', function (locals) {
  const posts = locals.posts.sort('-date').map(post => ({
    title: post.title,
    url: '/' + post.path.replace(/^\/+/, ''),
    date: publishedDate(post),
    topics: post.tags.map(tag => tag.name).concat(post.categories.map(category => category.name))
  }));
  return { path: 'article-index.json', data: JSON.stringify(posts) };
});
