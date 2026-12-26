import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://chrmod.net",
  output: "static",
  build: {
    format: "directory",
  },
  trailingSlash: "ignore",
  vite: {
    build: {
      // Without an explicit target Lightning CSS strips -webkit-backdrop-filter, which Safari < 18 needs.
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
});
