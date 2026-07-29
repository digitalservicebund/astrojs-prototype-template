// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://digitalservicebund.github.io",
  base: process.env.ASTRO_BASE ?? "/astrojs-prototype-template/",
  integrations: [react()],
});
