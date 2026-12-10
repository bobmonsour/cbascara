import { readFileSync } from "node:fs";
import Image, { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy({ "src/fonts": "fonts" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });

  // Inline a built file's contents into a page (used for the production CSS,
  // which `npm run build` compiles to _site/css/main.css before Eleventy runs,
  // and for the small nav script). Avoids render-blocking requests.
  eleventyConfig.addShortcode("inlineFile", (path) => readFileSync(path, "utf8").trim());

  // Shortcode to place confetti only on formsuccess page
  eleventyConfig.addShortcode("formSuccessConfetti", function (value) {
    if (value === "form-success") {
      return `<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script><script src="/js/confetti.js"></script>`;
    }
    return "";
  });

  // Open Graph image: resize the page's front-matter `image` (in src/img) to a
  // 1200px-wide JPEG and return its URL. The HTML image transform renames
  // images, so /img/<original name> would not exist in the build.
  eleventyConfig.addAsyncFilter("ogImage", async (file) => {
    const metadata = await Image(`src/img/${file || "typicalsession.jpg"}`, {
      widths: [1200],
      formats: ["jpeg"],
      outputDir: "_site/img/",
      urlPath: "/img/",
    });
    return metadata.jpeg[0].url;
  });

  // Add & configure image transformation plugin
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    extensions: "html",
    outputDir: "/img/",
    cacheOptions: {
      duration: "*",
      directory: ".cache",
      removeUrlQueryParams: false,
    },
    formats: ["avif", "webp", "jpeg"],
    widths: [300, 450, 600, 750, 900, 1200],
    defaultAttributes: {
      loading: "lazy",
      sizes: "100vw",
      decoding: "async",
    },
  });

  // Shortcode for the current year
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  return {
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
  };
}
