import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CALCULATORS } from "../src/data/calculators.js";
import { REGIONAL_PAGES } from "../src/data/regional-pages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "..", "dist");
const ALL_SLUGS = [...CALCULATORS.map((c) => c.slug), ...REGIONAL_PAGES.map((r) => r.slug)];

test("Build SSG genera todas las páginas HTML, regionales SEO, feed RSS y assets requeridos", () => {
  const requiredFiles = [
    "index.html",
    "productos/index.html",
    "sobre-nosotros/index.html",
    "privacidad/index.html",
    "terminos/index.html",
    "contacto/index.html",
    "404.html",
    "sitemap.xml",
    "feed.xml",
    "robots.txt",
    "ads.txt",
    "_headers",
    "favicon.svg",
    "og-card.svg",
    "manifest.webmanifest",
    "assets/css/main.css",
    "assets/js/app.js",
    "assets/js/finance-engine.js",
    "assets/js/charts.js",
    ...ALL_SLUGS.map((slug) => `calculadoras/${slug}/index.html`)
  ];

  for (const rel of requiredFiles) {
    const full = path.join(DIST, rel);
    assert.ok(fs.existsSync(full), `Falta archivo generado: ${rel}`);
    assert.ok(fs.statSync(full).size > 20, `Archivo vacío: ${rel}`);
  }
});

test("Las 24 páginas de calculadoras incluyen H1 único, canonical y JSON-LD válido", () => {
  for (const slug of ALL_SLUGS) {
    const html = fs.readFileSync(path.join(DIST, `calculadoras/${slug}/index.html`), "utf8");
    const h1Matches = html.match(/<h1[\s>]/g) || [];
    assert.equal(h1Matches.length, 1, `Debe haber exactamente 1 <h1> en ${slug}`);
    assert.ok(html.includes('rel="canonical"'), `Falta canonical en ${slug}`);
    assert.ok(html.includes('"@type":"FAQPage"'), `Falta FAQPage JSON-LD en ${slug}`);
    assert.ok(html.includes('"@type":"WebApplication"'), `Falta WebApplication JSON-LD en ${slug}`);

    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(scripts.length >= 3, `Debe haber al menos 3 bloques JSON-LD en ${slug}`);
    for (const m of scripts) {
      assert.doesNotThrow(() => JSON.parse(m[1]), `JSON-LD inválido en ${slug}`);
    }
  }
});

test("sitemap.xml y feed.xml incluyen las 24 calculadoras y páginas legales", () => {
  const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
  const feed = fs.readFileSync(path.join(DIST, "feed.xml"), "utf8");
  for (const slug of ALL_SLUGS) {
    assert.ok(sitemap.includes(`/calculadoras/${slug}/`), `Falta ${slug} en sitemap.xml`);
    assert.ok(feed.includes(`/calculadoras/${slug}/`), `Falta ${slug} en feed.xml`);
  }
  assert.ok(sitemap.includes("/productos/"));
  assert.ok(sitemap.includes("/privacidad/"));
});
