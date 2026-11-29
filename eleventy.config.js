export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addFilter("tel", (n) => "+1" + String(n).replace(/\D/g, ""));
  // True when one of a menu item's children (at any depth) is the current page.
  const hasUrl = (items, url) => (items || []).some((i) => i.url === url || hasUrl(i.children, url));
  eleventyConfig.addFilter("hasUrl", hasUrl);
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));
  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
