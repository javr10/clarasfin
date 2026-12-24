/**
 * Generador de Sitio Estático (SSG) de ClarasFin.
 * Genera páginas HTML pre-renderizadas 100% independientes para SEO,
 * sitemap.xml, robots.txt, ads.txt, _headers, favicon y og-card.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, MONETIZATION, withBase } from "../src/data/site.js";
import { CALCULATORS, CALCULATOR_MAP } from "../src/data/calculators.js";
import { CALCULATORS_EN } from "../src/data/calculators-en.js";
import { REGIONAL_PAGES } from "../src/data/regional-pages.js";
import { renderLayout, renderAdSlot, escapeHtml } from "../src/templates/layout.js";
import { renderCalculatorFormFields } from "../src/templates/forms.js";
import { renderHomePageEn, renderCalculatorPageEn, renderProductsPageEn, renderLegalPageEn } from "../src/templates/pages-en.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function applyBasePathHtml(html) {
  const prefix = (SITE.basePath || "").replace(/\/$/, "");
  if (!prefix) return html;
  return html.replace(/(href|src)="\/(?!\/)/g, (_, attr) => `${attr}="${prefix}/`);
}

function writeOut(relPath, content) {
  const fullPath = path.join(DIST, relPath);
  ensureDir(path.dirname(fullPath));
  const finalContent = relPath.endsWith(".html") ? applyBasePathHtml(content) : content;
  fs.writeFileSync(fullPath, finalContent, "utf8");
}

function copyAsset(srcRel, destRel) {
  const dest = path.join(DIST, destRel);
  ensureDir(path.dirname(dest));
  fs.copyFileSync(path.join(ROOT, srcRel), dest);
}

function productHref(product) {
  return product.checkoutUrl && product.checkoutUrl.trim() ? product.checkoutUrl : product.url;
}

function productLinkAttrs(product) {
  return product.checkoutUrl && product.checkoutUrl.trim() ? ' target="_blank" rel="noopener noreferrer"' : "";
}

function renderHomePage() {
  const cardsHtml = CALCULATORS.map(
    (c) => `
      <a class="calc-card" href="/calculadoras/${c.slug}/">
        <span class="calc-card-cat">${escapeHtml(c.category)}</span>
        <h3>${escapeHtml(c.shortTitle)}</h3>
        <p>${escapeHtml(c.lead)}</p>
        <span class="calc-card-cta">Abrir calculadora →</span>
      </a>
    `
  ).join("");

  const bundle = MONETIZATION.products.bundleCompleto;

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <span class="eyebrow">Finanzas claras · Perú, Latinoamérica y España</span>
        <h1>Toma mejores decisiones con tu dinero en menos de 60 segundos.</h1>
        <p class="hero-lead">
          Calculadoras financieras, freelance y de negocio sin registros, sin letra pequeña y con gráficos claros. Cambia tu moneda arriba y exporta tus resultados a Excel o PDF cuando quieras.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/calculadoras/interes-compuesto/">Simular Interés Compuesto</a>
          <a class="btn btn-secondary" href="/calculadoras/tarifa-freelance/">Calcular Tarifa Freelance</a>
          <a class="btn btn-secondary" href="/productos/">Ver Plantillas Pro Excel/Sheets</a>
        </div>
      </div>
    </section>

    <section class="section" id="calculadoras">
      <div class="container">
        <div class="section-header">
          <h2>Calculadoras gratuitas más usadas</h2>
          <p>Elige una herramienta. Todas funcionan al instante en tu navegador con soporte multimoneda (S/, $, MX$, COP$, €, CLP$, AR$).</p>
        </div>

        <div class="calc-grid">
          ${cardsHtml}
        </div>

        ${renderAdSlot("topBanner")}

        <aside class="promo-strip" aria-label="Plantillas descargables">
          <div>
            <h3>¿Quieres llevar el control mes a mes en Excel o Google Sheets? <span class="price-tag">${escapeHtml(bundle.price)}</span></h3>
            <p>${escapeHtml(bundle.shortPitch)}</p>
          </div>
          <div>
            <a class="btn btn-primary" href="${escapeHtml(productHref(bundle))}"${productLinkAttrs(bundle)}>${escapeHtml(bundle.ctaText)}</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="section" style="border-block-start: 1px solid var(--border);">
      <div class="container">
        <div class="section-header">
          <h2>Calculadoras configuradas por país e impuestos locales</h2>
          <p>Accede directamente a versiones preconfiguradas con la moneda e impuestos (IGV/IVA) de Perú, México, Colombia, España, Chile y LATAM en USD.</p>
        </div>
        <div class="calc-grid">
          ${REGIONAL_PAGES.map(
            (r) => `
            <a class="calc-card" style="padding: 1rem 1.15rem;" href="/calculadoras/${r.slug}/">
              <span class="calc-card-cat">${escapeHtml(r.country)} · ${escapeHtml(r.defaultCurrency)}</span>
              <h3 style="font-size: 1.04rem; margin-block-end: 0.35rem;">${escapeHtml(r.shortTitle)}</h3>
              <span class="calc-card-cta">Abrir simulación →</span>
            </a>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <section class="section" style="border-block-start: 1px solid var(--border); background: var(--surface);">
      <div class="container">
        <div class="section-header">
          <h2>Por qué miles de personas usan ${escapeHtml(SITE.name)}</h2>
        </div>
        <div class="calc-grid">
          <div class="panel">
            <h3>Matemática transparente</h3>
            <p>Explicamos la fórmula exacta detrás de cada cálculo (TEA vs TNA, margen vs markup, sistema francés y regla del 4%) para que entiendas tus números y no dependas de cajas negras.</p>
          </div>
          <div class="panel">
            <h3>Privacidad absoluta</h3>
            <p>Tus sueldos, deudas, tarifas y ahorros se procesan únicamente en tu propio navegador. No guardamos ni vendemos tus datos financieros.</p>
          </div>
          <div class="panel">
            <h3>Exportación real</h3>
            <p>Comparte cualquier simulación mediante enlace directo, descarga la tabla completa en CSV compatible con Excel o imprime un reporte limpio en PDF.</p>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `${SITE.name} — Calculadoras Financieras, Freelance y de Negocio Gratis`,
    description:
      "Calculadoras financieras gratuitas para Latinoamérica y España: interés compuesto, préstamos con prepago, tarifa freelance, margen con IGV/IVA, libertad financiera y presupuesto 50/30/20.",
    canonicalPath: "/",
    currentPath: "/",
    switchLangHref: "/en/",
    alternates: [
      { hreflang: "es", path: "/" },
      { hreflang: "en", path: "/en/" },
      { hreflang: "x-default", path: "/" }
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.baseUrl,
        inLanguage: "es",
        description: SITE.tagline
      }
    ],
    bodyHtml
  });
}

function renderCalculatorPage(baseCalc, regional = null) {
  const calc = regional
    ? {
        ...baseCalc,
        slug: regional.slug,
        engineSlug: baseCalc.slug,
        shortTitle: regional.shortTitle,
        category: `${baseCalc.category} · ${regional.country}`,
        title: regional.title,
        metaTitle: regional.metaTitle,
        metaDescription: regional.metaDescription,
        lead: regional.lead,
        defaultCurrency: regional.defaultCurrency,
        initialValues: regional.initialValues,
        localNote: regional.localNote
      }
    : { ...baseCalc, engineSlug: baseCalc.slug };

  const product = MONETIZATION.products[calc.productKey] || MONETIZATION.products.bundleCompleto;
  const affiliate = MONETIZATION.affiliates.partners[calc.affiliateKey];
  const related = CALCULATORS.filter((c) => c.slug !== calc.engineSlug);
  const canonicalPath = `/calculadoras/${calc.slug}/`;

  const presetsHtml = calc.presets
    .map(
      (p) =>
        `<button type="button" class="preset-btn" aria-pressed="false" data-preset='${escapeHtml(JSON.stringify(p.values))}'>${escapeHtml(p.label)}</button>`
    )
    .join("");

  const faqHtml = calc.faqs
    .map(
      (f) => `
      <details>
        <summary>${escapeHtml(f.q)}</summary>
        <div class="faq-answer"><p>${escapeHtml(f.a)}</p></div>
      </details>
    `
    )
    .join("");

  const affiliateHtml = affiliate
    ? `
      <aside class="affiliate-box" aria-label="Herramienta recomendada">
        <span class="eyebrow">${escapeHtml(affiliate.badge)}</span>
        <h3 style="margin-block-end: 0.35rem;">${escapeHtml(affiliate.name)}</h3>
        <p style="margin-block-end: 0.75rem; font-size: 0.92rem;">${escapeHtml(affiliate.description)}</p>
        <a class="btn btn-secondary btn-sm" href="${escapeHtml(affiliate.url)}" target="_blank" rel="sponsored noopener noreferrer">Conocer opción →</a>
        <p class="affiliate-meta">${escapeHtml(MONETIZATION.affiliates.disclosure)}</p>
      </aside>
    `
    : "";

  const localNoteHtml = calc.localNote
    ? `<div class="panel" style="margin-block-end: 1.25rem; border-inline-start: 4px solid var(--brand);"><h2 style="font-size: 1.15rem; margin-block-end: 0.4rem;">Contexto local (${escapeHtml(regional.country)})</h2><p style="margin-block-end: 0;">${escapeHtml(calc.localNote)}</p></div>`
    : "";

  const formExtraAttrs = [
    calc.defaultCurrency ? `data-default-currency="${escapeHtml(calc.defaultCurrency)}"` : "",
    calc.initialValues ? `data-initial-values='${escapeHtml(JSON.stringify(calc.initialValues))}'` : ""
  ]
    .filter(Boolean)
    .join(" ");

  const bodyHtml = `
    <section class="hero" style="padding-block: 1.75rem 1.5rem;">
      <div class="container">
        <nav aria-label="Ruta de navegación">
          <ol class="breadcrumb">
            <li><a href="/">Inicio</a></li>
            <li><a href="/#calculadoras">Calculadoras</a></li>
            <li aria-current="page">${escapeHtml(calc.shortTitle)}</li>
          </ol>
        </nav>
        <span class="eyebrow">${escapeHtml(calc.category)}</span>
        <h1>${escapeHtml(calc.title)}</h1>
        <p class="hero-lead" style="margin-block-end: 0;">${escapeHtml(calc.lead)}</p>
      </div>
    </section>

    <div class="container">
      <div class="calc-workspace">
        <section class="panel" aria-label="Parámetros de entrada">
          <div class="panel-title">1. Ingresa tus datos</div>
          <div class="presets-row" role="group" aria-label="Escenarios rápidos">
            ${presetsHtml}
          </div>
          <form id="calc-form" data-calculator="${escapeHtml(calc.engineSlug)}" ${formExtraAttrs} class="field-grid" novalidate>
            ${renderCalculatorFormFields(calc.engineSlug)}
          </form>
        </section>

        <section class="results-stack" aria-label="Resultados en vivo" aria-live="polite">
          <div class="panel results-stack">
            <div class="panel-title" style="margin-block-end: 0;">2. Resultados instantáneos</div>

            <div class="kpi-hero">
              <div id="kpi-hero-label" class="kpi-hero-label">Resultado principal</div>
              <div id="kpi-hero-value" class="kpi-hero-value">—</div>
              <p id="kpi-hero-sub" class="kpi-hero-sub"></p>
            </div>

            <div id="kpi-grid" class="kpi-grid"></div>

            <div class="toolbar-actions">
              <button id="btn-share" type="button" class="btn btn-secondary btn-sm">Copiar enlace con datos</button>
              <button id="btn-csv" type="button" class="btn btn-secondary btn-sm">Exportar CSV (Excel)</button>
              <button id="btn-print" type="button" class="btn btn-secondary btn-sm">Imprimir / PDF</button>
              <span id="copy-feedback" class="copy-feedback" role="status"></span>
            </div>

            <div id="calc-chart" class="chart-box"></div>
          </div>

          <div id="calc-table"></div>
        </section>
      </div>

      ${renderAdSlot("inArticle")}

      <aside class="promo-strip" aria-label="Plantilla profesional recomendada">
        <div>
          <h3>${escapeHtml(product.title)} <span class="price-tag">${escapeHtml(product.price)}</span></h3>
          <p>${escapeHtml(product.shortPitch)}</p>
        </div>
        <div>
          <a class="btn btn-primary" href="${escapeHtml(productHref(product))}"${productLinkAttrs(product)}>${escapeHtml(product.ctaText)}</a>
        </div>
      </aside>

      <div class="editorial-grid">
        <div>
          ${localNoteHtml}
          <article class="prose">
            ${calc.guideHtml}
          </article>

          <section class="accordion" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Preguntas frecuentes</h2>
            ${faqHtml}
          </section>
        </div>

        <aside class="results-stack">
          <div class="sidebar-card">
            <div class="panel-title">Otras calculadoras</div>
            <ul class="sidebar-list">
              ${related.map((r) => `<li><a href="/calculadoras/${r.slug}/">${escapeHtml(r.shortTitle)} — <span class="muted">${escapeHtml(r.category)}</span></a></li>`).join("")}
            </ul>
          </div>
          ${affiliateHtml}
          ${renderAdSlot("sidebar")}
        </aside>
      </div>
    </div>
  `;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: calc.title,
      url: `${SITE.baseUrl.replace(/\/$/, "")}${canonicalPath}`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      inLanguage: "es",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE.baseUrl.replace(/\/$/, "")}/` },
        { "@type": "ListItem", position: 2, name: calc.shortTitle, item: `${SITE.baseUrl.replace(/\/$/, "")}${canonicalPath}` }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: calc.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    }
  ];

  return renderLayout({
    title: calc.metaTitle,
    description: calc.metaDescription,
    canonicalPath,
    currentPath: canonicalPath,
    jsonLd,
    bodyHtml
  });
}

function renderProductsPage() {
  const { finanzasPro, freelanceOS, bundleCompleto } = MONETIZATION.products;

  const ctaButton = (prod, primary = false) => {
    const hasCheckout = Boolean(prod.checkoutUrl && prod.checkoutUrl.trim());
    const href = hasCheckout ? prod.checkoutUrl : "/contacto/";
    const label = hasCheckout ? `${prod.ctaText} (${prod.price})` : `Comprar / Solicitar acceso (${prod.price})`;
    const ext = hasCheckout ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="btn ${primary ? "btn-primary" : "btn-secondary"}" href="${escapeHtml(href)}"${ext}>${escapeHtml(label)}</a>`;
  };

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <span class="eyebrow">Herramientas descargables · Pago único sin suscripciones</span>
        <h1>Lleva tus finanzas y negocio freelance en piloto automático.</h1>
        <p class="hero-lead">
          Plantillas profesionales diseñadas sin macros riesgosas (100% compatibles con Excel, Google Sheets y LibreOffice) más utilidades offline listas para usar desde el minuto uno.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="product-grid">
          <article class="product-card" id="finanzas-pro">
            <span class="calc-card-cat">Finanzas Personales</span>
            <h2>${escapeHtml(finanzasPro.title)}</h2>
            <div class="product-price">${escapeHtml(finanzasPro.price)}</div>
            <p>${escapeHtml(finanzasPro.shortPitch)}</p>
            <ul class="feature-list">
              <li>Dashboard anual automático con gráficos nativos</li>
              <li>Registro inteligente de ingresos y gastos con desplegables</li>
              <li>Comparativa automática Regla 50/30/20 vs tu gasto real</li>
              <li>Planificador de deudas (Bola de Nieve y Avalancha)</li>
              <li>Control de fondo de emergencia, metas y patrimonio neto</li>
              <li>Compatible con Excel, Google Sheets y cualquier moneda</li>
            </ul>
            ${ctaButton(finanzasPro, false)}
          </article>

          <article class="product-card featured" id="bundle-completo">
            <span class="calc-card-cat">Más Popular · Ahorra 34%</span>
            <h2>${escapeHtml(bundleCompleto.title)}</h2>
            <div class="product-price">${escapeHtml(bundleCompleto.price)} <span class="product-compare">${escapeHtml(bundleCompleto.compareAt)}</span></div>
            <p>${escapeHtml(bundleCompleto.shortPitch)}</p>
            <ul class="feature-list">
              <li>Incluye Plantilla FinanzasPro 2026 completa (6 hojas)</li>
              <li>Incluye Sistema Freelance OS Pro completo (6 hojas)</li>
              <li>Generador Offline de Cotizaciones y Recibos PDF (HTML)</li>
              <li>Guía Práctica PDF de 12 páginas (Finanzas + Negociación de Tarifas)</li>
              <li>Plantillas de correos de cobro y alcance de servicios</li>
              <li>Acceso de por vida y actualizaciones gratuitas</li>
            </ul>
            ${ctaButton(bundleCompleto, true)}
          </article>

          <article class="product-card" id="freelance-os">
            <span class="calc-card-cat">Freelancers y Consultores</span>
            <h2>${escapeHtml(freelanceOS.title)}</h2>
            <div class="product-price">${escapeHtml(freelanceOS.price)}</div>
            <p>${escapeHtml(freelanceOS.shortPitch)}</p>
            <ul class="feature-list">
              <li>Panel ejecutivo con ingresos cobrados, pendientes y utilidad neta</li>
              <li>Calculadora integrada de tarifa hora y por proyecto</li>
              <li>Mini-CRM de prospectos y seguimiento de proyectos</li>
              <li>Control de gastos deducibles y reserva automática de impuestos</li>
              <li>Bonus: Generador Offline de Cotizaciones y Recibos PDF</li>
              <li>Sin pagos mensuales, 100% tuyo para siempre</li>
            </ul>
            ${ctaButton(freelanceOS, false)}
          </article>
        </div>

        <section class="accordion" aria-labelledby="prod-faq">
          <h2 id="prod-faq">Preguntas sobre los kits digitales</h2>
          <details>
            <summary>¿Necesito Microsoft Excel de pago para usar las plantillas?</summary>
            <div class="faq-answer"><p>No. Todos los archivos <code>.xlsx</code> están construidos con fórmulas estándar sin macros VBA, por lo que funcionan igual de bien en Google Sheets (gratis), LibreOffice Calc (gratis) y Microsoft Excel.</p></div>
          </details>
          <details>
            <summary>¿Funcionan con la moneda de mi país?</summary>
            <div class="faq-answer"><p>Sí. En menos de 10 segundos puedes cambiar el formato de moneda a Soles (S/), Dólares ($), Pesos mexicanos, colombianos, chilenos, argentinos o Euros. Incluimos instrucciones paso a paso dentro de la hoja Guía Rápida.</p></div>
          </details>
          <details>
            <summary>¿Cómo funciona el Generador Offline de Cotizaciones PDF?</summary>
            <div class="faq-answer"><p>Es un archivo HTML autocontenido que abres haciendo doble clic en Chrome, Edge, Firefox o Safari (incluso sin internet). Guardas tus datos y logo en tu propio equipo, agregas los servicios e impuestos y exportas un PDF impecable para tu cliente.</p></div>
          </details>
        </section>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Plantillas Excel, Google Sheets y Freelance OS | ${SITE.name}`,
    description:
      "Descarga plantillas profesionales de finanzas personales 50/30/20, sistema Freelance OS y generador offline de cotizaciones PDF sin suscripciones.",
    canonicalPath: "/productos/",
    currentPath: "/productos/",
    bodyHtml
  });
}

function renderLegalPage({ slug, title, description, contentHtml }) {
  const canonicalPath = `/${slug}/`;
  const bodyHtml = `
    <section class="section">
      <div class="container">
        <article class="prose">
          <span class="eyebrow">${escapeHtml(SITE.name)}</span>
          <h1>${escapeHtml(title)}</h1>
          ${contentHtml}
        </article>
      </div>
    </section>
  `;
  return renderLayout({
    title: `${title} | ${SITE.name}`,
    description,
    canonicalPath,
    currentPath: canonicalPath,
    bodyHtml
  });
}

function buildStaticMetaFiles() {
  const base = SITE.baseUrl.replace(/\/$/, "");
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    "/",
    ...CALCULATORS.map((c) => `/calculadoras/${c.slug}/`),
    ...REGIONAL_PAGES.map((r) => `/calculadoras/${r.slug}/`),
    "/productos/",
    "/sobre-nosotros/",
    "/privacidad/",
    "/terminos/",
    "/contacto/",
    "/en/",
    ...CALCULATORS_EN.map((c) => `/en/calculators/${c.slug}/`),
    "/en/products/",
    "/en/about/",
    "/en/privacy/",
    "/en/terms/",
    "/en/contact/"
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${base}${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u === "/" || u === "/en/" || u.includes("/calculadoras/") || u.includes("/calculators/") ? "monthly" : "yearly"}</changefreq>
    <priority>${u === "/" || u === "/en/" ? "1.0" : u.includes("/calculadoras/") || u.includes("/calculators/") ? "0.9" : "0.6"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  writeOut("sitemap.xml", sitemap);

  // RSS 2.0 Feed (ES) para sindicación automática
  const feedItems = [
    ...CALCULATORS.map((c) => ({ title: c.title, link: `${base}/calculadoras/${c.slug}/`, desc: c.metaDescription })),
    ...REGIONAL_PAGES.map((r) => ({ title: r.title, link: `${base}/calculadoras/${r.slug}/`, desc: r.metaDescription }))
  ];
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeHtml(SITE.name)} — Calculadoras Financieras y Freelance</title>
    <link>${base}/</link>
    <description>${escapeHtml(SITE.tagline)}</description>
    <language>es</language>
${feedItems
  .map(
    (item) => `    <item>
      <title>${escapeHtml(item.title)}</title>
      <link>${escapeHtml(item.link)}</link>
      <guid>${escapeHtml(item.link)}</guid>
      <description>${escapeHtml(item.desc)}</description>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;
  writeOut("feed.xml", rssXml);

  // RSS 2.0 Feed (EN) for Pinterest / Buffer / IFTTT auto-syndication
  const rssEnXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeHtml(SITE.name)} — Free Financial &amp; Freelance Calculators</title>
    <link>${base}/en/</link>
    <description>Free financial, freelance pricing, and profit margin calculators.</description>
    <language>en</language>
${CALCULATORS_EN.map(
  (c) => `    <item>
      <title>${escapeHtml(c.title)}</title>
      <link>${base}/en/calculators/${c.slug}/</link>
      <guid>${base}/en/calculators/${c.slug}/</guid>
      <description>${escapeHtml(c.metaDescription)}</description>
    </item>`
).join("\n")}
  </channel>
</rss>
`;
  writeOut("feed-en.xml", rssEnXml);

  writeOut(
    "robots.txt",
    `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
  );

  // ads.txt listo para completar con tu Publisher ID de Google AdSense
  const pubId = MONETIZATION.adsense.clientId.replace(/^ca-/, "");
  writeOut(
    "ads.txt",
    MONETIZATION.adsense.enabled
      ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
      : `# Reemplaza con tu línea oficial de Google AdSense al recibir aprobación:\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`
  );

  // _headers para Cloudflare Pages / Netlify (seguridad y caché rápida)
  writeOut(
    "_headers",
    `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`
  );

  writeOut(
    "manifest.webmanifest",
    JSON.stringify(
      {
        name: SITE.name,
        short_name: SITE.name,
        description: SITE.tagline,
        start_url: withBase("/"),
        display: "standalone",
        background_color: "#f8f7f4",
        theme_color: "#0d6e52"
      },
      null,
      2
    )
  );

  // Favicon vectorial nítido
  writeOut(
    "favicon.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0d6e52"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,monospace" font-weight="700" font-size="28">CF</text>
</svg>`
  );

  // OpenGraph social card SVG
  writeOut(
    "og-card.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f8f7f4"/>
  <rect x="0" y="0" width="1200" height="14" fill="#0d6e52"/>
  <rect x="80" y="90" width="72" height="72" rx="16" fill="#0d6e52"/>
  <text x="116" y="138" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="700" font-size="32">CF</text>
  <text x="176" y="140" fill="#14191f" font-family="Georgia,serif" font-weight="700" font-size="44">${escapeHtml(SITE.name)}</text>
  <text x="80" y="275" fill="#14191f" font-family="Georgia,serif" font-weight="700" font-size="60">Calculadoras Financieras</text>
  <text x="80" y="348" fill="#0d6e52" font-family="Georgia,serif" font-weight="700" font-size="60">y Freelance Gratuitas</text>
  <text x="80" y="430" fill="#47525e" font-family="sans-serif" font-size="30">Interés compuesto · Préstamos y prepago · Tarifa freelance · Margen IGV/IVA · FIRE</text>
  <rect x="80" y="495" width="380" height="58" rx="10" fill="#0d6e52"/>
  <text x="270" y="533" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="24">100% Gratis · Sin Registro</text>
</svg>`
  );
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(DIST);

  // Copiar assets estáticos
  copyAsset("src/styles/main.css", "assets/css/main.css");
  copyAsset("src/scripts/finance-engine.js", "assets/js/finance-engine.js");
  copyAsset("src/scripts/charts.js", "assets/js/charts.js");
  copyAsset("src/scripts/app.js", "assets/js/app.js");

  // Portada
  writeOut("index.html", renderHomePage());

  // 6 Páginas SEO base de calculadoras
  for (const calc of CALCULATORS) {
    writeOut(`calculadoras/${calc.slug}/index.html`, renderCalculatorPage(calc));
  }

  // 18 Páginas SEO programáticas por país (Perú, México, Colombia, España, Chile, USD)
  for (const reg of REGIONAL_PAGES) {
    const baseCalc = CALCULATOR_MAP[reg.baseCalculator];
    if (baseCalc) {
      writeOut(`calculadoras/${reg.slug}/index.html`, renderCalculatorPage(baseCalc, reg));
    }
  }

  // Página de Productos Digitales (Proyecto 2 funnel)
  writeOut("productos/index.html", renderProductsPage());

  // Páginas Institucionales y Legales (requisito clave para AdSense y confianza)
  writeOut(
    "sobre-nosotros/index.html",
    renderLegalPage({
      slug: "sobre-nosotros",
      title: `Sobre ${SITE.name}`,
      description: `Conoce la misión y metodología transparente detrás de las calculadoras financieras de ${SITE.name}.`,
      contentHtml: `
        <p><strong>${escapeHtml(SITE.name)}</strong> nació con un objetivo simple: ofrecer herramientas financieras, de tarifas freelance y de emprendimiento tan rápidas y precisas como una hoja de cálculo profesional, pero accesibles desde cualquier celular o computadora sin instalar nada ni crear cuentas.</p>
        <h2>Nuestra metodología</h2>
        <p>Todas nuestras calculadoras utilizan fórmulas financieras estándar (sistema francés de amortización, capitalización compuesta con conversión exacta TEA/TNA, cálculo de margen neto descontando impuestos sobre ventas y la regla de retiro del 4%). Cada página documenta sus supuestos y permite exportar las tablas a CSV para auditar cada cifra en Excel o Google Sheets.</p>
        <h2>Modelo de sostenibilidad</h2>
        <p>Mantenemos las calculadoras 100% gratuitas gracias a la venta de nuestras <a href="/productos/">plantillas profesionales descargables</a>, publicidad discreta y enlaces recomendados transparentes.</p>
      `
    })
  );

  writeOut(
    "privacidad/index.html",
    renderLegalPage({
      slug: "privacidad",
      title: "Política de Privacidad",
      description: `Política de privacidad y tratamiento de datos de ${SITE.name}.`,
      contentHtml: `
        <p><em>Última actualización: ${SITE.year}.</em></p>
        <h2>1. Tus cálculos son privados</h2>
        <p>Todos los montos, ingresos, tasas y simulaciones que ingresas en ${escapeHtml(SITE.name)} se procesan localmente en tu navegador mediante JavaScript. No almacenamos tus datos financieros personales en ninguna base de datos ni los compartimos con terceros.</p>
        <h2>2. Preferencias locales (localStorage)</h2>
        <p>Usamos el almacenamiento local de tu navegador únicamente para recordar tu moneda seleccionada y tu preferencia de modo claro u oscuro.</p>
        <h2>3. Publicidad y enlaces de afiliados</h2>
        <p>Este sitio puede mostrar anuncios de terceros (como Google AdSense) que emplean cookies conforme a las políticas de Google para ofrecer anuncios relevantes. Asimismo, algunos enlaces a servicios financieros o de software pueden ser enlaces de afiliado claramente identificados, sin costo adicional para ti.</p>
        <h2>4. Contacto</h2>
        <p>Si tienes preguntas sobre esta política, puedes escribirnos a través de nuestra página de <a href="/contacto/">contacto</a>.</p>
      `
    })
  );

  writeOut(
    "terminos/index.html",
    renderLegalPage({
      slug: "terminos",
      title: "Términos de Uso y Aviso Legal",
      description: `Términos de uso, exención de responsabilidad financiera y derechos de autor de ${SITE.name}.`,
      contentHtml: `
        <h2>1. Carácter informativo y educativo</h2>
        <p>Las calculadoras, gráficos, guías y plantillas ofrecidas en ${escapeHtml(SITE.name)} tienen fines estrictamente educativos e informativos. No constituyen asesoría financiera, tributaria, contable ni legal personalizada.</p>
        <h2>2. Exactitud de las simulaciones</h2>
        <p>Aunque auditamos nuestras fórmulas con pruebas automatizadas, las condiciones finales de un crédito bancario, inversión o declaración tributaria dependen de comisiones, seguros, tipos de cambio y normativas vigentes de cada entidad y país. Verifica siempre los valores finales con tu entidad financiera o contador colegiado.</p>
        <h2>3. Propiedad intelectual</h2>
        <p>El diseño, textos educativos y productos descargables de ${escapeHtml(SITE.name)} son propiedad de sus autores. Las plantillas adquiridas otorgan licencia de uso personal o para tu propio negocio y no pueden revenderse ni redistribuirse públicamente.</p>
      `
    })
  );

  writeOut(
    "contacto/index.html",
    renderLegalPage({
      slug: "contacto",
      title: "Contacto y Sugerencias",
      description: `Comunícate con el equipo de ${SITE.name} para soporte de plantillas, correcciones o nuevas calculadoras.`,
      contentHtml: `
        <p>¿Encontraste algún detalle por mejorar, quieres sugerir una nueva calculadora para tu país o necesitas ayuda con alguna de nuestras plantillas?</p>
        <div class="panel" style="margin-block: 1.5rem;">
          <h3>Correo de atención</h3>
          <p style="margin-block-end: 0.5rem;">Escríbenos directamente a: <strong><a href="mailto:${escapeHtml(SITE.contactEmail)}">${escapeHtml(SITE.contactEmail)}</a></strong></p>
          <p class="muted" style="margin-block-end: 0; font-size: 0.88rem;">Respondemos consultas de soporte, sugerencias de nuevas calculadoras y colaboraciones en un plazo de 24 a 48 horas hábiles.</p>
        </div>
        <h2>Soporte de Plantillas Pro</h2>
        <p>Si adquiriste FinanzasPro 2026 o Freelance OS Pro en Gumroad o Payhip, incluye el correo de compra en tu mensaje y responderemos en un plazo máximo de 48 horas hábiles.</p>
      `
    })
  );

  // Página 404
  writeOut(
    "404.html",
    renderLegalPage({
      slug: "404",
      title: "Página no encontrada (404)",
      description: "La página solicitada no existe.",
      contentHtml: `
        <p>No encontramos la ruta que estabas buscando. Puedes volver al inicio o elegir una de nuestras calculadoras gratuitas:</p>
        <p><a class="btn btn-primary" href="/">Ir al inicio de ${escapeHtml(SITE.name)}</a></p>
      `
    })
  );

  // Sección completa en Inglés (/en/) para mercado global USD
  writeOut("en/index.html", renderHomePageEn());
  for (const calcEn of CALCULATORS_EN) {
    writeOut(`en/calculators/${calcEn.slug}/index.html`, renderCalculatorPageEn(calcEn));
  }
  writeOut("en/products/index.html", renderProductsPageEn());
  writeOut(
    "en/about/index.html",
    renderLegalPageEn({
      slug: "about",
      esSlug: "sobre-nosotros",
      title: `About ${SITE.name}`,
      description: `Learn about the mission and transparent formulas behind ${SITE.name}'s free financial calculators.`,
      contentHtml: `
        <p><strong>${escapeHtml(SITE.name)}</strong> builds fast, privacy-first financial, freelance pricing, and profit margin calculators that run 100% locally in your browser without accounts or paywalls.</p>
        <h2>How we stay free</h2>
        <p>Our online calculators are supported by optional <a href="/en/products/">downloadable Excel &amp; Google Sheets systems</a>, clearly labeled affiliate recommendations, and unobtrusive display ads.</p>
      `
    })
  );
  writeOut(
    "en/privacy/index.html",
    renderLegalPageEn({
      slug: "privacy",
      esSlug: "privacidad",
      title: "Privacy Policy",
      description: `Privacy policy and browser-only data processing statement for ${SITE.name}.`,
      contentHtml: `
        <p><em>Last updated: ${SITE.year}.</em></p>
        <h2>1. Local browser calculations</h2>
        <p>Every salary, loan, tax rate, and investment figure you enter into ${escapeHtml(SITE.name)} is processed strictly inside your browser via JavaScript. We do not collect, store, or sell your personal financial inputs.</p>
        <h2>2. Local preferences</h2>
        <p>We use browser <code>localStorage</code> solely to remember your selected currency and light/dark theme preference.</p>
        <h2>3. Advertising &amp; affiliates</h2>
        <p>Third-party ad networks (such as Google AdSense) may use cookies per their policies, and clearly marked outbound partner links may earn us a referral commission at no extra cost to you.</p>
      `
    })
  );
  writeOut(
    "en/terms/index.html",
    renderLegalPageEn({
      slug: "terms",
      esSlug: "terminos",
      title: "Terms of Use & Financial Disclaimer",
      description: `Terms of use and educational disclaimer for ${SITE.name}.`,
      contentHtml: `
        <h2>1. Educational purposes only</h2>
        <p>All calculators, charts, guides, and downloadable templates on ${escapeHtml(SITE.name)} are provided strictly for educational and informational planning. Nothing here constitutes personalized legal, tax, accounting, or investment advice.</p>
        <h2>2. Template license</h2>
        <p>Purchased templates grant a lifetime personal and internal business-use license and may not be resold or redistributed publicly.</p>
      `
    })
  );
  writeOut(
    "en/contact/index.html",
    renderLegalPageEn({
      slug: "contact",
      esSlug: "contacto",
      title: "Contact & Template Support",
      description: `Contact ${SITE.name} for template support, calculator suggestions, or partnerships.`,
      contentHtml: `
        <p>Have a question about one of our Excel/Google Sheets kits or want to suggest a new calculator?</p>
        <div class="panel" style="margin-block: 1.5rem;">
          <h3>Support Email</h3>
          <p style="margin-block-end: 0.5rem;">Email us directly at: <strong><a href="mailto:${escapeHtml(SITE.contactEmail)}">${escapeHtml(SITE.contactEmail)}</a></strong></p>
          <p class="muted" style="margin-block-end: 0; font-size: 0.88rem;">We typically reply within 24–48 business hours.</p>
        </div>
      `
    })
  );

  buildStaticMetaFiles();
  console.log(`✓ ClarasFin bilingüe generado en ${DIST} (${CALCULATORS.length} ES + ${REGIONAL_PAGES.length} regionales + ${CALCULATORS_EN.length} EN = ${CALCULATORS.length + REGIONAL_PAGES.length + CALCULATORS_EN.length} calculadoras SEO).`);
}

build();
