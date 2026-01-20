import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { crx } from "@crxjs/vite-plugin";
import svgr from "vite-plugin-svgr";
import path from "path";

import manifest from "./public/manifest.json";
import packageJson from "./package.json";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  const modifiedManifest = {
    ...manifest,
    version: packageJson.version,
    name: isDev ? "Beatific Extension (Dev)" : "Beatific Extension",
  };

  return {
    plugins: [react(), svgr(), crx({ manifest: modifiedManifest })],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    base: "./",
    server: {
      cors: true,
      port: 3000,
      proxy: {
        "/api": {
          target: "http://localhost:9000",
          changeOrigin: true,
          secure: false,
        },
      },
    },
    build: {
      outDir: "dist",
    },
  };
});
