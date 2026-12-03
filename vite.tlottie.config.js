import { defineConfig } from "vite";
import { resolve } from "node:path";

const root = process.cwd();

export default defineConfig({
  root: resolve(root, "preview-src"),
  publicDir: false,
  base: "/vpn-preview-assets/",
  build: {
    outDir: resolve(root, "public/vpn-preview-assets"),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(root, "preview-src/index.html")
    }
  }
});
