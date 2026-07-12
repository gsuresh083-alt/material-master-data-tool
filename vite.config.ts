import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the project from /<repo-name>/, so assets must be
// requested with that prefix. Locally (npm run dev / preview) the base stays "/".
export default defineConfig({
  base: process.env.GITHUB_PAGES ? "/material-master-data-tool/" : "/",
  plugins: [react()]
});
