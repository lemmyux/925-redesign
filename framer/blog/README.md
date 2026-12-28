# Blog page in Framer

Copies of the code used on the blog main page (`/blog`, branch "Blog" in the 925 Studios Framer project). Framer holds the version in use.

The articles come from the CMS collection "Articles"; nothing in the CMS is changed. `BlogHero` sits in a CMS list limited to the newest article. `BlogCard` is repeated for every article, `withBlogList` (BlogList.tsx) shows the current six, and `BlogSearch` and `BlogPages` control it. Topics and industries are read from the titles, because the CMS has no categories.
