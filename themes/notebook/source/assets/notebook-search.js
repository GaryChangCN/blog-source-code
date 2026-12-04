(() => {
  const form = document.querySelector('#article-search');
  const input = document.querySelector('#q');
  const status = document.querySelector('#search-status');
  const results = document.querySelector('#search-results');
  if (!form || !window.fetch) return;
  const archiveURL = new URL('../archives/', document.baseURI);
  let index, request;
  const terms = text => text.normalize('NFKC').toLowerCase().trim().split(/\s+/u).filter(Boolean);
  const load = () => request || (request = fetch(form.dataset.index).then(response => {
    if (!response.ok) throw new Error('index unavailable');
    return response.json();
  }).then(data => index = data).catch(error => { request = null; throw error; }));
  async function search() {
    const query = input.value;
    const words = terms(query);
    results.replaceChildren();
    if (!words.length) { status.textContent = '输入关键词开始搜索。'; return; }
    try {
      status.textContent = '搜索中…';
      const posts = index || await load();
      if (query !== input.value) return;
      const matches = posts.filter(post => {
        const haystack = [post.title, ...post.topics].join(' ').normalize('NFKC').toLowerCase();
        return words.every(word => haystack.includes(word));
      });
      status.textContent = matches.length ? '找到 ' + matches.length + ' 篇文章。' : '没有找到匹配文章，试试其他关键词。';
      for (const post of matches) {
        const href = new URL(post.url, location.origin);
        if (href.origin !== location.origin) continue;
        const row = document.createElement('li');
        const date = document.createElement('time');
        date.dateTime = post.date;
        date.textContent = post.date;
        const link = document.createElement('a');
        link.className = 'post-title';
        link.href = href.href;
        link.textContent = post.title;
        row.append(date, link);
        results.append(row);
      }
    } catch {
      status.textContent = '暂时无法读取搜索索引。';
      const fallback = document.createElement('a');
      fallback.href = archiveURL.href;
      fallback.textContent = '浏览文章归档';
      status.append(' ', fallback);
    }
  }
  form.hidden = false;
  form.addEventListener('submit', event => { event.preventDefault(); search(); });
  input.addEventListener('input', () => { if (index || !input.value.trim()) search(); });
})();
