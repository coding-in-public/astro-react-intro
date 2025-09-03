// @ts-check

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import mdx from "@astrojs/mdx";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://mysite.com",
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), mdx()],
  adapter: vercel(),
});
