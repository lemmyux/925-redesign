import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Source copied from the Figma "V1 Motion Prototype" code layer (node 1943:339).
// Builds into ../prototype/v1 so it is served at /v1/.
export default defineConfig({
  base: "/v1/",
  plugins: [react(), tailwindcss()],
  build: { outDir: path.resolve(__dirname, "../prototype/v1"), emptyOutDir: true },
});
