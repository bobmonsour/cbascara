import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("robots.txt");

  // Shortcode to place confetti only on formsuccess page
  eleventyConfig.addShortcode("formSuccessConfetti", function (value) {
    if (value === "form-success") {
      return `<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script><script src="/js/confetti.js"></script>`;
    }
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
    formats: ["webp", "jpeg"],
    widths: [300, 600, 900, 1200],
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
