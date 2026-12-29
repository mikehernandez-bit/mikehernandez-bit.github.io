import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "dist");
const failures = [];

async function listFiles(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const name = `${prefix}${entry.name}`;
    return entry.isDirectory()
      ? listFiles(path.join(directory, entry.name), `${name}/`)
      : [name];
  }));
  return files.flat();
}

try {
  // Comparar nombres exactos detecta errores que Windows oculta y Linux rechaza.
  const files = new Set(await listFiles(output));
  const html = await readFile(path.join(output, "index.html"), "utf8");
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
  if (!canonical) throw new Error("Falta la URL canónica del sitio.");
  const siteUrl = new URL(canonical[1]);
  const base = siteUrl.pathname;

  function requireFile(file, origin) {
    if (!files.has(file)) failures.push(`${origin}: falta dist/${file}`);
  }

  function verifyUrl(reference, origin) {
    if (/^(?:data:|mailto:|tel:|#)/i.test(reference)) return;
    const url = new URL(reference, siteUrl);
    if (url.origin !== siteUrl.origin) return;
    if (!url.pathname.startsWith(base)) {
      failures.push(`${origin}: ${reference} no respeta la base ${base}`);
      return;
    }
    requireFile(decodeURIComponent(url.pathname.slice(base.length)) || "index.html", origin);
  }

  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    verifyUrl(match[1], "index.html");
  }
  for (const match of html.matchAll(/<meta[^>]+(?:property|name)="(?:og:image|twitter:image)"[^>]+content="([^"]+)"/g)) {
    verifyUrl(match[1], "imagen social");
  }

  const structuredData = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!structuredData) failures.push("Faltan los datos estructurados JSON-LD.");
  else JSON.parse(structuredData[1]);

  for (const name of ["robots.txt", "sitemap.xml"]) requireFile(name, "SEO");
  const robots = await readFile(path.join(output, "robots.txt"), "utf8");
  const sitemap = await readFile(path.join(output, "sitemap.xml"), "utf8");
  const sitemapUrl = robots.match(/^Sitemap:\s*(.+)$/m)?.[1].trim();
  if (!sitemapUrl) failures.push("robots.txt no declara un sitemap.");
  else verifyUrl(sitemapUrl, "robots.txt");
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) verifyUrl(match[1], "sitemap.xml");

  let assetCount = 0;
  for (const name of await listFiles(path.join(root, "src"))) {
    if (!/\.[cm]?[jt]sx?$/.test(name)) continue;
    const source = await readFile(path.join(root, "src", name), "utf8");
    for (const match of source.matchAll(/["'`](\/(?:img|docs|certs)\/[^"'`]+)["'`]/g)) {
      requireFile(decodeURIComponent(match[1].slice(1)), `src/${name}`);
      assetCount += 1;
    }
  }

  if (failures.length) throw new Error(failures.join("\n"));
  console.log(`Build verificado: HTML, SEO, JSON-LD y ${assetCount} referencias a recursos. Base: ${base}`);
} catch (error) {
  console.error(`La verificación del build falló:\n${error.message}`);
  process.exitCode = 1;
}
