// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://kamasheto.github.io",
  base: "/wsa-prototype/",
  integrations: [react()],
});
