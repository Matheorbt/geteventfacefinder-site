import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Pages are emitted as /path.html and served at /path (no trailing slash) by Cloudflare static assets.
export default defineConfig({
  site: "https://geteventfacefinder.com",
  trailingSlash: "never",
  build: { format: "file" },
  // Astro 7 defaults to "jsx", which drops whitespace between inline elements; keep the Astro 5 output.
  compressHTML: true,
  // Astro 7 minifies CSS with Lightning CSS, which rewrites output for modern browsers only (e.g. media query range
  // syntax, unsupported before Safari 16.4). Keep the browser targets of Vite's previous default.
  vite: { build: { cssTarget: ["chrome87", "edge88", "firefox78", "safari14"] } },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      i18n: { defaultLocale: "en", locales: { en: "en", fr: "fr" } },
    }),
  ],
});
