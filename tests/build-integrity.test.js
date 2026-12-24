import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CALCULATORS } from "../src/data/calculators.js";
import { CALCULATORS_EN } from "../src/data/calculators-en.js";
import { REGIONAL_PAGES } from "../src/data/regional-pages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "..", "dist");
const ALL_ES_SLUGS = [...CALCULATORS.map((c) => c.slug), ...REGIONAL_PAGES.map((r) => r.slug)];
const ALL_EN_SLUGS = CALCULATORS_EN.map((c) => c.slug);

test("Build SSG genera todas las páginas ES + EN, regionales SEO, feeds RSS y assets requeridos", () => {
  const requiredFiles = [
    "index.html",
    "productos/index.html",
    "sobre-nosotros/index.html",
    "privacidad/index.html",
    "terminos/index.html",
    "contacto/index.html",
    "en/index.html",
    "en/products/index.html",
    "en/about/index.html",
    "en/privacy/index.html",
    "en/terms/index.html",
    "en/contact/index.html",
    "404.html",
    "sitemap.xml",
    "feed.xml",
    "feed-en.xml",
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
    ...ALL_ES_SLUGS.map((slug) => `calculadoras/${slug}/index.html`),
    ...ALL_EN_SLUGS.map((slug) => `en/calculators/${slug}/index.html`)
  ];

  for (const rel of requiredFiles) {
    const full = path.join(DIST, rel);
    assert.ok(fs.existsSync(full), `Falta archivo generado: ${rel}`);
    assert.ok(fs.statSync(full).size > 20, `Archivo vacío: ${rel}`);
  }
});

test("Las 30 páginas de calculadoras (24 ES + 6 EN) incluyen H1 único, canonical y JSON-LD válido", () => {
  const allPaths = [
    ...ALL_ES_SLUGS.map((s) => `calculadoras/${s}/index.html`),
    ...ALL_EN_SLUGS.map((s) => `en/calculators/${s}/index.html`)
  ];
  for (const rel of allPaths) {
    const html = fs.readFileSync(path.join(DIST, rel), "utf8");
    const h1Matches = html.match(/<h1[\s>]/g) || [];
    assert.equal(h1Matches.length, 1, `Debe haber exactamente 1 <h1> en ${rel}`);
    assert.ok(html.includes('rel="canonical"'), `Falta canonical en ${rel}`);
    assert.ok(html.includes('"@type":"FAQPage"'), `Falta FAQPage JSON-LD en ${rel}`);
    assert.ok(html.includes('"@type":"WebApplication"'), `Falta WebApplication JSON-LD en ${rel}`);

    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(scripts.length >= 3, `Debe haber al menos 3 bloques JSON-LD en ${rel}`);
    for (const m of scripts) {
      assert.doesNotThrow(() => JSON.parse(m[1]), `JSON-LD inválido en ${rel}`);
    }
  }
});

test("sitemap.xml, feed.xml, feed-en.xml y hreflang incluyen las 30 calculadoras ES + EN", () => {
  const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
  const feed = fs.readFileSync(path.join(DIST, "feed.xml"), "utf8");
  const feedEn = fs.readFileSync(path.join(DIST, "feed-en.xml"), "utf8");
  const homeEn = fs.readFileSync(path.join(DIST, "en/index.html"), "utf8");

  assert.ok(homeEn.includes('hreflang="es"'));
  assert.ok(homeEn.includes('hreflang="en"'));

  for (const slug of ALL_ES_SLUGS) {
    assert.ok(sitemap.includes(`/calculadoras/${slug}/`), `Falta ${slug} en sitemap.xml`);
    assert.ok(feed.includes(`/calculadoras/${slug}/`), `Falta ${slug} en feed.xml`);
  }
  for (const slug of ALL_EN_SLUGS) {
    assert.ok(sitemap.includes(`/en/calculators/${slug}/`), `Falta ${slug} en sitemap.xml`);
    assert.ok(feedEn.includes(`/en/calculators/${slug}/`), `Falta ${slug} en feed-en.xml`);
  }
});
