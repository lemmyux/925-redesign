# Blog page in Framer

Copies of the code used on the blog main page (`/blog`, branch "Blog" in the 925 Studios Framer project). Framer holds the version in use.

The articles come from the CMS collection "Articles"; nothing in the CMS is changed. `BlogHero` sits in a CMS list limited to the newest article. `BlogCard` is repeated for every article, `withBlogList` (BlogList.tsx) shows the current six, and `BlogSearch` and `BlogPages` control it. Topics and industries are read from the titles, because the CMS has no categories.

## Article page

`/blog/:slug` is one template for every article; title, author, date, text and pictures come from the CMS. `ArticleHeader` shows the title, author, dates, cover and moving strip ("Picture from" switches the cover between project pictures and the CMS cover). `ArticleText` holds the share buttons and styles the CMS text beside it: summary box, quick answer, quotes, tables, numbered steps, contents links and FAQ. `ArticleMore` links the previous and next article. `ArticleParts` holds what they share.
