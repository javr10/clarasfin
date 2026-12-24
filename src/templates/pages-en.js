/**
 * Renderizadores de páginas en inglés (/en/) para ClarasFin.
 * Incluyen hreflang hacia español, JSON-LD en inglés y enlaces a productos EN.
 */
import { SITE, MONETIZATION } from "../data/site.js";
import { CALCULATORS_EN } from "../data/calculators-en.js";
import { renderLayout, renderAdSlot, escapeHtml } from "./layout.js";
import { renderCalculatorFormFields } from "./forms.js";

function productHref(product) {
  return product.checkoutUrl && product.checkoutUrl.trim() ? product.checkoutUrl : product.url;
}

function productLinkAttrs(product) {
  return product.checkoutUrl && product.checkoutUrl.trim() ? ' target="_blank" rel="noopener noreferrer"' : "";
}

export function renderHomePageEn() {
  const cardsHtml = CALCULATORS_EN.map(
    (c) => `
      <a class="calc-card" href="/en/calculators/${c.slug}/">
        <span class="calc-card-cat">${escapeHtml(c.category)}</span>
        <h3>${escapeHtml(c.shortTitle)}</h3>
        <p>${escapeHtml(c.lead)}</p>
        <span class="calc-card-cta">Open calculator →</span>
      </a>
    `
  ).join("");

  const bundle = MONETIZATION.productsEn.bundleCompleto;

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <span class="eyebrow">Clear Finance · Free, Fast &amp; Private</span>
        <h1>Make smarter money &amp; pricing decisions in under 60 seconds.</h1>
        <p class="hero-lead">
          Zero sign-ups, transparent math, interactive SVG charts, and instant CSV/PDF export for investors, freelancers, and online store owners.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/en/calculators/compound-interest/">Compound Interest Calculator</a>
          <a class="btn btn-secondary" href="/en/calculators/freelance-rate/">Freelance Rate Calculator</a>
          <a class="btn btn-secondary" href="/en/products/">Pro Excel &amp; Sheets Kits</a>
        </div>
      </div>
    </section>

    <section class="section" id="calculators">
      <div class="container">
        <div class="section-header">
          <h2>Most popular free calculators</h2>
          <p>Switch currencies anytime in the top bar (USD, EUR, PEN, MXN, COP, CLP, ARS). Every simulation runs locally on your device.</p>
        </div>

        <div class="calc-grid">
          ${cardsHtml}
        </div>

        ${renderAdSlot("topBanner")}

        <aside class="promo-strip" aria-label="Downloadable templates">
          <div>
            <h3>Want to track everything monthly in Excel or Google Sheets? <span class="price-tag">${escapeHtml(bundle.price)}</span></h3>
            <p>${escapeHtml(bundle.shortPitch)}</p>
          </div>
          <div>
            <a class="btn btn-primary" href="${escapeHtml(productHref(bundle))}"${productLinkAttrs(bundle)}>${escapeHtml(bundle.ctaText)}</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="section" style="border-block-start: 1px solid var(--border); background: var(--surface);">
      <div class="container">
        <div class="section-header">
          <h2>Why professionals trust ${escapeHtml(SITE.name)}</h2>
        </div>
        <div class="calc-grid">
          <div class="panel">
            <h3>Transparent formulas</h3>
            <p>We clearly explain the math behind APR vs. APY, gross margin vs. markup, extra-principal amortization, and the 4% rule—no black boxes.</p>
          </div>
          <div class="panel">
            <h3>100% browser privacy</h3>
            <p>Your salary, debt balances, freelance rates, and investments stay on your own device. Nothing is uploaded or sold.</p>
          </div>
          <div class="panel">
            <h3>Built for action</h3>
            <p>Copy shareable links with your exact inputs, export full schedules to Excel CSV, or print clean PDF reports in one click.</p>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `${SITE.name} — Free Financial, Freelance & E-commerce Calculators`,
    description:
      "Free financial and business calculators: compound interest with inflation, loan early payoff savings, freelance hourly rate, profit margin & break-even, FIRE 4% rule, and 50/30/20 budget.",
    canonicalPath: "/en/",
    currentPath: "/en/",
    lang: "en",
    switchLangHref: "/",
    alternates: [
      { hreflang: "en", path: "/en/" },
      { hreflang: "es", path: "/" },
      { hreflang: "x-default", path: "/" }
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE.name,
        url: `${SITE.baseUrl.replace(/\/$/, "")}/en/`,
        inLanguage: "en",
        description: "Free financial, freelance pricing, and profit margin calculators."
      }
    ],
    bodyHtml
  });
}

export function renderCalculatorPageEn(calc) {
  const product = MONETIZATION.productsEn[calc.productKey] || MONETIZATION.productsEn.bundleCompleto;
  const affiliate = MONETIZATION.affiliatesEn.partners[calc.affiliateKey];
  const related = CALCULATORS_EN.filter((c) => c.slug !== calc.slug);
  const canonicalPath = `/en/calculators/${calc.slug}/`;
  const esPath = `/calculadoras/${calc.esSlug}/`;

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
      <aside class="affiliate-box" aria-label="Recommended tool">
        <span class="eyebrow">${escapeHtml(affiliate.badge)}</span>
        <h3 style="margin-block-end: 0.35rem;">${escapeHtml(affiliate.name)}</h3>
        <p style="margin-block-end: 0.75rem; font-size: 0.92rem;">${escapeHtml(affiliate.description)}</p>
        <a class="btn btn-secondary btn-sm" href="${escapeHtml(affiliate.url)}" target="_blank" rel="sponsored noopener noreferrer">Explore option →</a>
        <p class="affiliate-meta">${escapeHtml(MONETIZATION.affiliatesEn.disclosure)}</p>
      </aside>
    `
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
        <nav aria-label="Breadcrumb">
          <ol class="breadcrumb">
            <li><a href="/en/">Home</a></li>
            <li><a href="/en/#calculators">Calculators</a></li>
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
        <section class="panel" aria-label="Calculator inputs">
          <div class="panel-title">1. Enter your numbers</div>
          <div class="presets-row" role="group" aria-label="Quick presets">
            ${presetsHtml}
          </div>
          <form id="calc-form" data-calculator="${escapeHtml(calc.engineSlug)}" ${formExtraAttrs} class="field-grid" novalidate>
            ${renderCalculatorFormFields(calc.engineSlug, "en")}
          </form>
        </section>

        <section class="results-stack" aria-label="Live results" aria-live="polite">
          <div class="panel results-stack">
            <div class="panel-title" style="margin-block-end: 0;">2. Instant results</div>

            <div class="kpi-hero">
              <div id="kpi-hero-label" class="kpi-hero-label">Primary result</div>
              <div id="kpi-hero-value" class="kpi-hero-value">—</div>
              <p id="kpi-hero-sub" class="kpi-hero-sub"></p>
            </div>

            <div id="kpi-grid" class="kpi-grid"></div>

            <div class="toolbar-actions">
              <button id="btn-share" type="button" class="btn btn-secondary btn-sm">Copy shareable link</button>
              <button id="btn-csv" type="button" class="btn btn-secondary btn-sm">Export CSV (Excel)</button>
              <button id="btn-print" type="button" class="btn btn-secondary btn-sm">Print / Save PDF</button>
              <span id="copy-feedback" class="copy-feedback" role="status"></span>
            </div>

            <div id="calc-chart" class="chart-box"></div>
          </div>

          <div id="calc-table"></div>
        </section>
      </div>

      ${renderAdSlot("inArticle")}

      <aside class="promo-strip" aria-label="Recommended downloadable template">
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
          <article class="prose">
            ${calc.guideHtml}
          </article>

          <section class="accordion" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently Asked Questions</h2>
            ${faqHtml}
          </section>
        </div>

        <aside class="results-stack">
          <div class="sidebar-card">
            <div class="panel-title">More calculators</div>
            <ul class="sidebar-list">
              ${related.map((r) => `<li><a href="/en/calculators/${r.slug}/">${escapeHtml(r.shortTitle)} — <span class="muted">${escapeHtml(r.category)}</span></a></li>`).join("")}
            </ul>
          </div>
          ${affiliateHtml}
          ${renderAdSlot("sidebar")}
        </aside>
      </div>
    </div>
  `;

  const base = SITE.baseUrl.replace(/\/$/, "");
  return renderLayout({
    title: calc.metaTitle,
    description: calc.metaDescription,
    canonicalPath,
    currentPath: canonicalPath,
    lang: "en",
    switchLangHref: esPath,
    alternates: [
      { hreflang: "en", path: canonicalPath },
      { hreflang: "es", path: esPath },
      { hreflang: "x-default", path: canonicalPath }
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: calc.title,
        url: `${base}${canonicalPath}`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        inLanguage: "en",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/en/` },
          { "@type": "ListItem", position: 2, name: calc.shortTitle, item: `${base}${canonicalPath}` }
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
    ],
    bodyHtml
  });
}

export function renderProductsPageEn() {
  const { finanzasPro, freelanceOS, bundleCompleto } = MONETIZATION.productsEn;

  const ctaButton = (prod, primary = false) => {
    const hasCheckout = Boolean(prod.checkoutUrl && prod.checkoutUrl.trim());
    const href = hasCheckout ? prod.checkoutUrl : "/en/contact/";
    const label = hasCheckout ? `${prod.ctaText} (${prod.price})` : `Get Instant Access (${prod.price})`;
    const ext = hasCheckout ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="btn ${primary ? "btn-primary" : "btn-secondary"}" href="${escapeHtml(href)}"${ext}>${escapeHtml(label)}</a>`;
  };

  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <span class="eyebrow">Downloadable Systems · One-Time Payment, Zero Subscriptions</span>
        <h1>Run your personal finances &amp; freelance business on autopilot.</h1>
        <p class="hero-lead">
          Macro-free spreadsheets built to work seamlessly in Microsoft Excel, Google Sheets (free), and LibreOffice—plus an offline HTML PDF Invoice &amp; Quote Generator.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="product-grid">
          <article class="product-card" id="finance-pro-en">
            <span class="calc-card-cat">Personal Finance</span>
            <h2>${escapeHtml(finanzasPro.title)}</h2>
            <div class="product-price">${escapeHtml(finanzasPro.price)}</div>
            <p>${escapeHtml(finanzasPro.shortPitch)}</p>
            <ul class="feature-list">
              <li>Automated annual Dashboard with 2 native charts</li>
              <li>Smart Income &amp; Expense ledger with dropdowns</li>
              <li>Live 50/30/20 target vs. actual tracker</li>
              <li>Debt Payoff Planner (Snowball vs. Avalanche ranking)</li>
              <li>Emergency fund, savings goals &amp; Net Worth balance sheet</li>
              <li>Works with USD, EUR, GBP, CAD, AUD &amp; any currency</li>
            </ul>
            ${ctaButton(finanzasPro, false)}
          </article>

          <article class="product-card featured" id="complete-bundle-en">
            <span class="calc-card-cat">Most Popular · Save 29%</span>
            <h2>${escapeHtml(bundleCompleto.title)}</h2>
            <div class="product-price">${escapeHtml(bundleCompleto.price)} <span class="product-compare">${escapeHtml(bundleCompleto.compareAt)}</span></div>
            <p>${escapeHtml(bundleCompleto.shortPitch)}</p>
            <ul class="feature-list">
              <li>Full FinancePro 2026 Spreadsheet System (6 sheets)</li>
              <li>Full Freelance OS Pro 2026 System (6 sheets)</li>
              <li>Offline HTML PDF Invoice &amp; Quote Generator (no SaaS fees)</li>
              <li>2026 Finance &amp; Freelance Pricing PDF Guide + scripts</li>
              <li>1-page Freelance Scope Agreement &amp; collection emails</li>
              <li>Lifetime access with zero recurring fees</li>
            </ul>
            ${ctaButton(bundleCompleto, true)}
          </article>

          <article class="product-card" id="freelance-os-en">
            <span class="calc-card-cat">Freelancers &amp; Consultants</span>
            <h2>${escapeHtml(freelanceOS.title)}</h2>
            <div class="product-price">${escapeHtml(freelanceOS.price)}</div>
            <p>${escapeHtml(freelanceOS.shortPitch)}</p>
            <ul class="feature-list">
              <li>Executive Dashboard: collected, overdue, tax reserve &amp; net profit</li>
              <li>Built-in Freelance Hourly, Day &amp; Project Rate Calculator</li>
              <li>Lightweight Client CRM &amp; weighted pipeline forecast</li>
              <li>Project, billable hours &amp; invoice status tracker</li>
              <li>BONUS: Offline PDF Invoice &amp; Quote Generator (with logo)</li>
              <li>Pay once, own forever</li>
            </ul>
            ${ctaButton(freelanceOS, false)}
          </article>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Excel, Google Sheets & Freelance OS Templates | ${SITE.name}`,
    description:
      "Download macro-free personal finance 50/30/20 spreadsheets, Freelance OS Pro CRM & tax tracker, and an offline PDF invoice/quote generator.",
    canonicalPath: "/en/products/",
    currentPath: "/en/products/",
    lang: "en",
    switchLangHref: "/productos/",
    alternates: [
      { hreflang: "en", path: "/en/products/" },
      { hreflang: "es", path: "/productos/" },
      { hreflang: "x-default", path: "/en/products/" }
    ],
    bodyHtml
  });
}

export function renderLegalPageEn({ slug, esSlug, title, description, contentHtml }) {
  const canonicalPath = `/en/${slug}/`;
  const esPath = `/${esSlug}/`;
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
    lang: "en",
    switchLangHref: esPath,
    alternates: [
      { hreflang: "en", path: canonicalPath },
      { hreflang: "es", path: esPath }
    ],
    bodyHtml
  });
}
