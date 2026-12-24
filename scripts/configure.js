#!/usr/bin/env node
/**
 * Configurador de 1 comando para poner ClarasFin en piloto automático.
 * Uso ejemplo:
 *   node scripts/configure.js \
 *     --url "https://tuusuario.github.io/clarasfin" \
 *     --email "tucorreo@gmail.com" \
 *     --finanzas "https://payhip.com/b/xxxx" \
 *     --freelance "https://payhip.com/b/yyyy" \
 *     --bundle "https://payhip.com/b/zzzz" \
 *     --adsense "ca-pub-1234567890123456"
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_FILE = path.resolve(__dirname, "..", "src", "data", "site.js");

const args = process.argv.slice(2);
function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1].trim() : null;
}

const url = getArg("--url");
const email = getArg("--email");
const finanzas = getArg("--finanzas");
const freelance = getArg("--freelance");
const bundle = getArg("--bundle");
const finanzasEn = getArg("--finanzas-en");
const freelanceEn = getArg("--freelance-en");
const bundleEn = getArg("--bundle-en");
const adsense = getArg("--adsense");

if (!url && !email && !finanzas && !freelance && !bundle && !finanzasEn && !freelanceEn && !bundleEn && !adsense) {
  console.log(`Uso:
  node scripts/configure.js \\
    --url "https://javr10.github.io/clarasfin" \\
    --email "clarasfin@gmail.com" \\
    --finanzas "https://..." --freelance "https://..." --bundle "https://..." \\
    [--finanzas-en "https://..."] [--freelance-en "https://..."] [--bundle-en "https://..."] \\
    [--adsense "ca-pub-XXXXXXXXXXXXXXXX"]`);
  process.exit(0);
}

let content = fs.readFileSync(SITE_FILE, "utf8");

function replaceKeyValue(src, pattern, replacement) {
  if (!pattern.test(src)) {
    throw new Error(`No se encontró el patrón esperado en site.js: ${pattern}`);
  }
  return src.replace(pattern, replacement);
}

if (url) content = replaceKeyValue(content, /baseUrl:\s*"[^"]*"/, `baseUrl: ${JSON.stringify(url.replace(/\/$/, ""))}`);
if (email) content = replaceKeyValue(content, /contactEmail:\s*"[^"]*"/, `contactEmail: ${JSON.stringify(email)}`);
if (finanzas) content = replaceKeyValue(content, /(id:\s*"finanzas-pro"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(finanzas)}`);
if (freelance) content = replaceKeyValue(content, /(id:\s*"freelance-os"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(freelance)}`);
if (bundle) content = replaceKeyValue(content, /(id:\s*"bundle-completo"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(bundle)}`);
if (finanzasEn) content = replaceKeyValue(content, /(id:\s*"finance-pro-en"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(finanzasEn)}`);
if (freelanceEn) content = replaceKeyValue(content, /(id:\s*"freelance-os-en"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(freelanceEn)}`);
if (bundleEn) content = replaceKeyValue(content, /(id:\s*"complete-bundle-en"[\s\S]*?checkoutUrl:\s*)"[^"]*"/, `$1${JSON.stringify(bundleEn)}`);
if (adsense) {
  content = replaceKeyValue(content, /(adsense:\s*\{\s*enabled:\s*)(false|true)/, `$1true`);
  content = replaceKeyValue(content, /clientId:\s*"[^"]*"/, `clientId: ${JSON.stringify(adsense)}`);
}

fs.writeFileSync(SITE_FILE, content, "utf8");
console.log("✓ site.js actualizado. Ejecuta 'npm run check' para reconstruir y validar todo el sitio.");
