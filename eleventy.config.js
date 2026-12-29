import { HtmlBasePlugin } from "@11ty/eleventy";

// 網址由 GitHub Actions 依 GitHub Pages 設定帶入，之後換成自己的網域會自動跟著變
const siteUrl = (process.env.SITE_URL || "http://localhost:8080").replace(/\/$/, "");
const pathPrefix = `${process.env.BASE_PATH || ""}/`;

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin); // 讓 /css、/images 等連結在子路徑下也能用
  cfg.addGlobalData("siteUrl", siteUrl);
  cfg.addPassthroughCopy("src/css");
  cfg.addPassthroughCopy("src/images");

  // 已發布的排前面，再依日期新到舊
  cfg.addCollection("articles", (api) =>
    api.getFilteredByGlob("src/articles/*.md")
      .sort((a, b) => !!b.data.published - !!a.data.published || b.date - a.date)
  );
  cfg.addFilter("limit", (list, n) => list.slice(0, n));
  cfg.addFilter("twDate", (d) => {
    const x = new Date(d);
    return `${x.getUTCFullYear()} 年 ${x.getUTCMonth() + 1} 月 ${x.getUTCDate()} 日`;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix,
    markdownTemplateEngine: false, // 文章內文不當成程式碼解析，後台怎麼打都不會壞
    htmlTemplateEngine: "njk",
  };
}
