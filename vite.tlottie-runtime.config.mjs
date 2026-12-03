import { defineConfig } from "vite";
import { resolve } from "node:path";
const root = process.cwd();
export default defineConfig({
  publicDir: false,
  base: "/tlottie-runtime/",
  build: {
    outDir: resolve(root, "public/tlottie-runtime"),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(root, "tlottie-runtime-src.js"),
      output: { format: "es", entryFileNames: "tlottie-runtime.js", chunkFileNames: "chunks/[name].js", assetFileNames: "assets/[name][extname]" }
    }
  }
});
