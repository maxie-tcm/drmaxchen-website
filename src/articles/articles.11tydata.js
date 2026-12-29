export default {
  layout: "article.njk",
  tags: [],
  eleventyComputed: {
    // 未發布的文章不產生頁面
    permalink: (data) => (data.published ? `/articles/${data.page.fileSlug}/` : false),
  },
};
