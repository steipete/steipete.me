// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { indexableSitemap, serializeSitemapItem } from "./src/utils/sitemap";
import { unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import { remarkEmbeds } from "./src/utils/remarkEmbeds.mjs";
import { remarkLazyLoadImages } from "./src/utils/remarkLazyLoadImages.mjs";
import { SITE } from "./src/config";
import { AstroPWAIntegration } from "@vite-pwa/astro";

export default defineConfig({
  site: SITE.website,
  trailingSlash: "never",
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
        remarkLazyLoadImages,
        remarkEmbeds,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      wrap: true,
    },
  },
  integrations: [
    mdx(),
    indexableSitemap({
      filter: (page) => SITE.showArchives || new URL(page).pathname !== "/archives",
      serialize: (item) => serializeSitemapItem(item),
    }),
    AstroPWAIntegration({
      registerType: "autoUpdate",
      // Both manifest sizes use the same avatar. Cache the file once.
      includeManifestIcons: false,
      manifest: {
        name: "Peter Steinberger",
        short_name: "steipete",
        description:
          "AI-powered tools from Swift roots to web frontiers. Everything I build is open source.",
        theme_color: "#006cac",
        background_color: "#fdfdfd",
        display: "standalone",
        orientation: "portrait",
        scope: "/",
        start_url: "/",
        icons: [
          {
            src: "favicon.ico",
            sizes: "48x48",
            type: "image/x-icon",
          },
          {
            src: "peter-avatar.jpg",
            sizes: "192x192",
            type: "image/jpeg",
            purpose: "any",
          },
          {
            src: "peter-avatar.jpg",
            sizes: "512x512",
            type: "image/jpeg",
            purpose: "any maskable",
          },
        ],
      },
      generateSW: {
        navigateFallback: null,
        globPatterns: [
          "fonts/*.woff",
          "toggle-theme.js",
          "registerSW.js",
          "favicon.ico",
          "peter-avatar.jpg",
        ],
        runtimeCaching: [
          {
            // Keep hashed assets used by saved HTML across precache updates.
            urlPattern: ({ sameOrigin, url }) =>
              sameOrigin && /^\/_astro\/.*\.(?:css|js)$/.test(url.pathname),
            handler: "CacheFirst",
            options: {
              cacheName: "page-assets",
              expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            // Keep content negotiation on the server and cache visited HTML for offline reading.
            urlPattern: ({ sameOrigin, request, url }) =>
              sameOrigin &&
              !/^(?:www\.)?steipete\.md$/.test(url.hostname) &&
              /^\/(?:$|about$|posts(?:\/|$)|tags(?:\/|$)|page\/)/.test(url.pathname) &&
              !/\.(?:md|png)$/i.test(url.pathname) &&
              !request.headers.get("accept")?.toLowerCase().includes("text/markdown"),
            handler: "NetworkFirst",
            options: {
              cacheName: "visited-pages",
              // Use the same headerless key as URL-based eviction. Astro transitions and
              // reloads send different Accept headers for the same HTML document.
              plugins: [{ cacheKeyWillBeUsed: async ({ request }) => request.url }],
              expiration: { maxEntries: 50, maxAgeSeconds: 7 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "images-cache",
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        suppressWarnings: true,
        navigateFallbackAllowlist: [/^\//],
      },
      experimental: {
        directoryAndTrailingSlashHandler: true,
      },
    }),
  ],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
});
