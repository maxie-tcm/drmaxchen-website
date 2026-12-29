# 陳襄禎中醫師 個人網站

以 [Eleventy](https://www.11ty.dev/) 產生的靜態網站，用 [Pages CMS](https://pagescms.org) 當網頁後台。

- 文章：`src/articles/*.md`，`published: false` 的文章只在列表顯示「撰寫中」
- 醫師與診所資料：`src/_data/site.json`
- 各頁文案：`src/*.njk`
- 樣式：`src/css/style.css`

本機預覽：`npm install` 後執行 `npm start`。
部署：GitHub Pages。推到 `main`（或在後台儲存）後，`.github/workflows/deploy.yml` 會自動建置並發布。

所有文案須符合醫療法與醫療廣告規範：不保證療效、不放術前術後對比、不用誇大或比較用語、不寫優惠招攬。
