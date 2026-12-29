import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const productionOrigin = "https://mikehernandez-bit.github.io";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const basePath = (env.VITE_BASE_PATH || "/").trim();
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(basePath)) {
    throw new Error("VITE_BASE_PATH debe ser una ruta como / o /Portafolio/.");
  }
  const siteUrl = `${productionOrigin}${basePath}`;
  const siteMetadata = {
    name: "portfolio-site-metadata",
    transformIndexHtml(html) {
      return html.replaceAll(`${productionOrigin}/`, siteUrl);
    },
    generateBundle() {
      for (const fileName of ["robots.txt", "sitemap.xml"]) {
        const source = readFileSync(new URL(fileName, import.meta.url), "utf8")
          .replaceAll(`${productionOrigin}/`, siteUrl);
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };

  return {
    base: basePath,
    plugins: [react(), siteMetadata],
    // Vite publica assets/img como /img, también bajo la base configurada.
    publicDir: fileURLToPath(new URL("./assets", import.meta.url)),
  };
});
