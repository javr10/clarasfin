/**
 * Plantilla HTML semántica base bilingüe (ES / EN) de ClarasFin:
 * SEO, OpenGraph, hreflang, JSON-LD, navegación popover, selector de moneda,
 * selector ES/EN y modo claro/oscuro.
 */
import { SITE, CURRENCIES, MONETIZATION } from "../data/site.js";
import { CALCULATORS } from "../data/calculators.js";
import { CALCULATORS_EN } from "../data/calculators-en.js";

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCurrencyOptions() {
  return Object.values(CURRENCIES)
    .map((c) => `<option value="${c.code}">${c.code} (${c.symbol})</option>`)
    .join("");
}

function renderNavLinks(currentPath, lang) {
  const links =
    lang === "en"
      ? [
          { href: "/en/", label: "Home" },
          ...CALCULATORS_EN.slice(0, 4).map((c) => ({
            href: `/en/calculators/${c.slug}/`,
            label: c.shortTitle
          })),
          { href: "/en/products/", label: "Pro Templates" }
        ]
      : [
          { href: "/", label: "Inicio" },
          ...CALCULATORS.slice(0, 4).map((c) => ({
            href: `/calculadoras/${c.slug}/`,
            label: c.shortTitle
          })),
          { href: "/productos/", label: "Plantillas Pro" }
        ];

  return links
    .map((item) => {
      const current = item.href === currentPath ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${current}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("");
}

function renderAdsenseScript() {
  if (!MONETIZATION.adsense.enabled || !MONETIZATION.adsense.clientId) return "";
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(MONETIZATION.adsense.clientId)}" crossorigin="anonymous"></script>`;
}

export function renderAdSlot(slotKey) {
  if (!MONETIZATION.adsense.enabled) {
    return `<div class="ad-slot" data-ad-slot="${escapeHtml(slotKey)}" hidden></div>`;
  }
  const slotId = MONETIZATION.adsense.slots[slotKey] || "";
  return `
    <div class="ad-slot" aria-label="Advertisement">
      <ins class="adsbygoogle"
        style="display:block"
        data-ad-client="${escapeHtml(MONETIZATION.adsense.clientId)}"
        data-ad-slot="${escapeHtml(slotId)}"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  `;
}

export function renderLayout({
  title,
  description,
  canonicalPath = "/",
  currentPath = "/",
  lang = "es",
  switchLangHref = null,
  alternates = [],
  jsonLd = [],
  bodyHtml = ""
}) {
  const en = lang === "en";
  const base = SITE.baseUrl.replace(/\/$/, "");
  const canonicalUrl = `${base}${canonicalPath}`;
  const structuredScripts = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");

  const hreflangLinks = alternates
    .map((a) => `<link rel="alternate" hreflang="${escapeHtml(a.hreflang)}" href="${escapeHtml(`${base}${a.path}`)}">`)
    .join("\n  ");

  const langToggleHref = switchLangHref || (en ? "/" : "/en/");
  const langToggleLabel = en ? "ES" : "EN";
  const langToggleAria = en ? "Cambiar a Español" : "Switch to English";
  const homeHref = en ? "/en/" : "/";

  const footerCalcs = en
    ? CALCULATORS_EN.map((c) => `<li><a href="/en/calculators/${c.slug}/">${escapeHtml(c.shortTitle)}</a></li>`).join("")
    : CALCULATORS.map((c) => `<li><a href="/calculadoras/${c.slug}/">${escapeHtml(c.shortTitle)}</a></li>`).join("");

  const footerLegal = en
    ? `
      <li><a href="/en/products/">Excel Templates &amp; Freelance OS</a></li>
      <li><a href="/en/about/">About Us</a></li>
      <li><a href="/en/privacy/">Privacy Policy</a></li>
      <li><a href="/en/terms/">Terms &amp; Disclaimer</a></li>
      <li><a href="/en/contact/">Contact</a></li>
    `
    : `
      <li><a href="/productos/">Plantillas Excel y Freelance OS</a></li>
      <li><a href="/sobre-nosotros/">Sobre nosotros</a></li>
      <li><a href="/privacidad/">Política de privacidad</a></li>
      <li><a href="/terminos/">Términos de uso y aviso legal</a></li>
      <li><a href="/contacto/">Contacto</a></li>
    `;

  return `<!DOCTYPE html>
<html lang="${en ? "en" : "es"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${SITE.googleSiteVerification ? `<meta name="google-site-verification" content="${escapeHtml(SITE.googleSiteVerification)}">` : ""}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  ${hreflangLinks}
  <meta name="theme-color" content="#0d6e52">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/manifest.webmanifest">

  <!-- Open Graph / Social -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${en ? "en_US" : SITE.locale}">
  <meta property="og:site_name" content="${escapeHtml(SITE.name)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${base}/og-card.svg">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Editorial financial typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="/assets/css/main.css">
  ${renderAdsenseScript()}
  ${structuredScripts}
</head>
<body>
  <a class="skip-link" href="#main-content">${en ? "Skip to main content" : "Saltar al contenido principal"}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="site-logo" href="${homeHref}">
        <span class="logo-mark" aria-hidden="true">CF</span>
        <span>${escapeHtml(SITE.name)}</span>
      </a>

      <nav class="site-nav" aria-label="${en ? "Primary navigation" : "Navegación principal"}">
        <button
          class="icon-btn menu-button"
          type="button"
          popovertarget="site-menu"
          popovertargetaction="toggle"
          aria-controls="site-menu"
        >
          <span aria-hidden="true">☰</span>
          <span>${en ? "Menu" : "Menú"}</span>
        </button>

        <ul id="site-menu" class="site-menu" popover="auto">
          ${renderNavLinks(currentPath, lang)}
        </ul>
      </nav>

      <div class="header-controls">
        <a class="icon-btn" href="${langToggleHref}" hreflang="${en ? "es" : "en"}" aria-label="${langToggleAria}" style="text-decoration:none;">
          ${langToggleLabel}
        </a>
        <label class="visually-hidden" for="currency-select">${en ? "Currency" : "Moneda"}</label>
        <select id="currency-select" class="currency-select" aria-label="${en ? "Select currency" : "Seleccionar moneda"}">
          ${renderCurrencyOptions()}
        </select>
        <button id="theme-toggle" class="icon-btn" type="button" aria-pressed="false" aria-label="${en ? "Toggle dark or light mode" : "Cambiar modo claro u oscuro"}">
          ${en ? "☾ Dark" : "☾ Oscuro"}
        </button>
      </div>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="site-logo" href="${homeHref}">
            <span class="logo-mark" aria-hidden="true">CF</span>
            <span>${escapeHtml(SITE.name)}</span>
          </a>
          <p style="margin-block-start: 0.75rem; max-inline-size: 38ch; font-size: 0.9rem;">
            ${
              en
                ? "100% free, fast, and transparent financial, freelance, and business calculators. All calculations run locally in your browser—your financial numbers are never stored or shared."
                : "Herramientas financieras, freelance y de negocio 100% gratuitas, rápidas y transparentes. Tus datos se calculan en tu navegador y nunca se envían a servidores externos."
            }
          </p>
        </div>

        <div>
          <div class="footer-heading">${en ? "Calculators" : "Calculadoras"}</div>
          <ul class="footer-links">
            ${footerCalcs}
          </ul>
        </div>

        <div>
          <div class="footer-heading">${en ? "Resources & Legal" : "Recursos y Legal"}</div>
          <ul class="footer-links">
            ${footerLegal}
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${SITE.year} ${escapeHtml(SITE.name)}. ${
          en
            ? "Educational financial calculators for reference only; not personalized tax or investment advice."
            : "Calculadoras educativas de referencia financiera; no constituyen asesoría fiscal ni de inversión personalizada."
        }</span>
        <span>${en ? "100% processed on your device." : "100% procesado en tu dispositivo."}</span>
      </div>
    </div>
  </footer>

  <script type="module" src="/assets/js/app.js"></script>
</body>
</html>`;
}
