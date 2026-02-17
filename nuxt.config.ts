/* eslint-disable no-relative-import-paths/no-relative-import-paths */

import "./app/lib/env/client-env";
import "./app/lib/env/server-env";

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  future: {
    compatibilityVersion: 5,
  },
  devtools: { enabled: true },
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxt/image",
    "@nuxt/icon",
    "@nuxt/a11y",
    "shadcn-nuxt",
    "@nuxtjs/color-mode",
    "nuxt-csurf",
    "nuxt-maplibre",
    "@pinia/nuxt",
  ],
  eslint: {
    config: {
      typescript: {
        strict: true,
      },
    },
  },
  nitro: {
    preset: "bun",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["./app/assets/css/main.css"],
  icon: {
    mode: "svg",
    cssLayer: "base",
  },
});
