// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import pkg from "./package.json";

export default defineConfig({
  site: "https://digitalservicebund.github.io",
  base: "/wsa-prototype/",
  outDir: `./dist/${pkg.config.distDir}`,
  integrations: [react()],
});
