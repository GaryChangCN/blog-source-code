# Preview the refreshed blog

This is the Hexo **source** repository. GitHub Pages serves separately generated files from `GaryChangCN/garychangcn.github.io`; a merge here does not publish those files. Keep the published site intact until the preview is approved.

```sh
yarn install --frozen-lockfile
yarn hexo clean
yarn hexo generate --bail
node tools/check-site.cjs
python3 -m http.server 8000 --directory public
```

Open http://127.0.0.1:8000/. Try the project section, the article archive, searching for “viewport”, and the original `/2016/09/04/viewport/` URL. The published-route list freezes existing article links even when Hexo versions or build time zones differ. New posts still use the regular Hexo permalink template. The build preserves the custom-domain `CNAME`; deployment is a separate operation.
