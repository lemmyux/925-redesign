import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import fs from "node:fs";

// Every page shares one build; each route gets a copy of index.html so it loads on refresh.
const pages = fs.readdirSync(path.resolve(__dirname, "src/figma/pages")).map((f) => f.replace(/\.html$/, ""));
export const ROUTES = pages.map((slug) => slug.replace(/^(services|industries|case-studies|blog)-/, "$1/"));
const routeCopies = () => ({
  name: "route-copies",
  closeBundle() {
    const out = path.resolve(__dirname, "../prototype/v1");
    const html = fs.readFileSync(path.join(out, "index.html"));
    ROUTES.forEach((r) => {
      fs.mkdirSync(path.join(out, r), { recursive: true });
      fs.writeFileSync(path.join(out, r, "index.html"), html);
    });
  },
});

// Source copied from the Figma "V1 Motion Prototype" code layer (node 1943:339).
// Builds into ../prototype/v1 so it is served at /v1/.
export default defineConfig({
  base: "/v1/",
  plugins: [react(), tailwindcss(), routeCopies()],
  build: { outDir: path.resolve(__dirname, "../prototype/v1"), emptyOutDir: true },
});
