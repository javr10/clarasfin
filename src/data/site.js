/**
 * Configuración central de ClarasFin.
 * Edita únicamente este archivo para personalizar tu dominio, ID de Google AdSense,
 * enlaces de Gumroad/Payhip (Proyecto 2) y enlaces de afiliados éticos.
 */

export const SITE = {
  name: "ClarasFin",
  tagline: "Calculadoras financieras, freelance y de negocio claras, rápidas y gratuitas",
  baseUrl: "https://javr10.github.io/clarasfin",
  // Prefijo de ruta para GitHub Pages de proyecto (/clarasfin). Déjalo en "" si usas dominio propio o Cloudflare Pages.
  basePath: "/clarasfin",
  locale: "es_PE",
  lang: "es",
  contactEmail: "clarasfin@gmail.com",
  googleSiteVerification: "hMR-4CmDJmvjwDO6w7OrE7vDGyKC-zw9hig5lKeiPV0",
  author: "Equipo ClarasFin",
  year: 2026,
  // Parámetros fiscales de referencia (actualizables en 10 segundos cada año)
  taxReference: {
    peruUit2026: 5350, // Valor de referencia referencial (actualizar según DS anual del MEF)
    peru4taRetentionRate: 0.08,
    peru4taMonthlyExemptFactor: 1500, // Tope por recibo individual para retención 8%
    peruIgv: 18,
    mexicoIva: 16,
    colombiaIva: 19,
    chileIva: 19,
    espanaIva: 21,
    argentinaIva: 21
  }
};

export function withBase(path) {
  if (!path) return SITE.basePath || "/";
  if (/^https?:\/\//.test(path) || path.startsWith("mailto:") || path.startsWith("#")) return path;
  const prefix = (SITE.basePath || "").replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${prefix}${clean}`;
}

export const CURRENCIES = {
  PEN: { code: "PEN", symbol: "S/", locale: "es-PE", name: "Sol peruano (S/)", decimals: 2 },
  USD: { code: "USD", symbol: "$", locale: "en-US", name: "Dólar estadounidense ($)", decimals: 2 },
  MXN: { code: "MXN", symbol: "MX$", locale: "es-MX", name: "Peso mexicano (MX$)", decimals: 2 },
  COP: { code: "COP", symbol: "COP$", locale: "es-CO", name: "Peso colombiano (COP$)", decimals: 0 },
  EUR: { code: "EUR", symbol: "€", locale: "es-ES", name: "Euro (€)", decimals: 2 },
  CLP: { code: "CLP", symbol: "CLP$", locale: "es-CL", name: "Peso chileno (CLP$)", decimals: 0 },
  ARS: { code: "ARS", symbol: "AR$", locale: "es-AR", name: "Peso argentino (AR$)", decimals: 0 }
};

/**
 * Configuración de monetización pasiva ($0 inversión inicial).
 * 1) Publicidad: Cuando Google AdSense apruebe tu sitio, pega tu ca-pub-XXXX aquí y cambia enabled a true.
 * 2) Productos propios (Proyecto 2): Pega tus links gratuitos de Gumroad / Payhip / Hotmart.
 * 3) Afiliados éticos: Regístrate gratis en programas de afiliados y actualiza las URLs.
 */
export const MONETIZATION = {
  adsense: {
    enabled: false,
    clientId: "ca-pub-0000000000000000", // Reemplazar al aprobar AdSense
    slots: {
      topBanner: "1111111111",
      inArticle: "2222222222",
      sidebar: "3333333333"
    }
  },
  products: {
    // Mientras publicas en Gumroad/Payhip, estos apuntan a /productos/ (tu página de ventas integrada).
    // Al publicar tus archivos ZIP en Gumroad/Payhip, cambia checkoutUrl por tu enlace directo de pago.
    finanzasPro: {
      id: "finanzas-pro",
      title: "Plantilla FinanzasPro 2026 (Excel + Google Sheets)",
      price: "$9 USD",
      shortPitch: "Controla ingresos, regla 50/30/20, deudas y patrimonio neto con dashboard automático y gráficos.",
      ctaText: "Ver Plantilla FinanzasPro",
      url: "/productos/#finanzas-pro",
      checkoutUrl: "https://payhip.com/b/QhIkW" // Ej: "https://tuusuario.gumroad.com/l/finanzas-pro-2026"
    },
    freelanceOS: {
      id: "freelance-os",
      title: "Sistema Freelance OS Pro + Generador de Cotizaciones PDF",
      price: "$15 USD",
      shortPitch: "Calcula tus tarifas, gestiona clientes/cobros, reserva impuestos y emite cotizaciones PDF sin suscripciones.",
      ctaText: "Ver Sistema Freelance OS",
      url: "/productos/#freelance-os",
      checkoutUrl: "https://payhip.com/b/w6OVv" // Ej: "https://tuusuario.gumroad.com/l/freelance-os-pro"
    },
    bundleCompleto: {
      id: "bundle-completo",
      title: "Bundle Completo Finanzas + Freelance + Guía PDF",
      price: "$19 USD",
      compareAt: "$29 USD",
      shortPitch: "Incluye ambas plantillas Excel/Sheets, el generador offline de cotizaciones PDF y la Guía Práctica de 12 páginas.",
      ctaText: "Obtener el Bundle Completo",
      url: "/productos/#bundle-completo",
      checkoutUrl: "https://payhip.com/b/vkHoc" // Ej: "https://tuusuario.gumroad.com/l/bundle-finanzas-freelance"
    }
  },
  affiliates: {
    disclosure: "Transparencia: algunos enlaces recomendados pueden ser de afiliado. Si te registras mediante ellos, podemos recibir una comisión sin ningún costo adicional para ti.",
    partners: {
      remesas: {
        name: "Wise / Cuenta Multimoneda",
        description: "Recibe pagos de clientes en USD o EUR con tipo de cambio real y bajas comisiones.",
        url: "https://wise.com/",
        badge: "Freelance internacional"
      },
      inversion: {
        name: "Brókers regulados para ETFs",
        description: "Compara plataformas reguladas (como Interactive Brokers o Hapi en LATAM) para invertir a largo plazo.",
        url: "https://www.interactivebrokers.com/",
        badge: "Inversión largo plazo"
      },
      ecommerce: {
        name: "Tiendanube / Shopify",
        description: "Crea tu tienda online y controla márgenes, comisiones e impuestos desde un solo lugar.",
        url: "https://www.shopify.com/",
        badge: "Emprendimiento"
      }
    }
  },
  productsEn: {
    finanzasPro: {
      id: "finance-pro-en",
      title: "FinancePro 2026 Master Template (Excel + Google Sheets)",
      price: "$12 USD",
      shortPitch: "Track income, 50/30/20 budget, Snowball vs. Avalanche debt payoff, and net worth with an automated dashboard.",
      ctaText: "Get FinancePro Template",
      url: "/en/products/#finance-pro-en",
      checkoutUrl: "https://payhip.com/b/NpQZL" // Paste Payhip/Gumroad EN checkout URL here
    },
    freelanceOS: {
      id: "freelance-os-en",
      title: "Freelance OS Pro + Offline PDF Invoice & Quote Generator",
      price: "$19 USD",
      shortPitch: "Price projects profitably, manage clients & invoices, track tax reserves, and export PDF quotes offline—no subscriptions.",
      ctaText: "Get Freelance OS Pro",
      url: "/en/products/#freelance-os-en",
      checkoutUrl: "https://payhip.com/b/CuBcV" // Paste Payhip/Gumroad EN checkout URL here
    },
    bundleCompleto: {
      id: "complete-bundle-en",
      title: "Complete Bundle: FinancePro + Freelance OS + PDF Guide",
      price: "$29 USD",
      compareAt: "$41 USD",
      shortPitch: "Includes both Excel/Google Sheets systems, the offline PDF quote/invoice app, and the 2026 Finance & Freelance Pricing Guide.",
      ctaText: "Get the Complete Bundle",
      url: "/en/products/#complete-bundle-en",
      checkoutUrl: "https://payhip.com/b/EMqxL" // Paste Payhip/Gumroad EN checkout URL here
    }
  },
  affiliatesEn: {
    disclosure: "Disclosure: some recommended links may be affiliate links. If you sign up through them, we may earn a small commission at zero extra cost to you.",
    partners: {
      remesas: {
        name: "Wise Multi-Currency Account",
        description: "Receive USD, EUR, and GBP client payments with real mid-market exchange rates and low transfer fees.",
        url: "https://wise.com/",
        badge: "Global Freelancers"
      },
      inversion: {
        name: "Low-Cost Regulated ETF Brokers",
        description: "Compare regulated global brokers (such as Interactive Brokers) for long-term low-fee index investing.",
        url: "https://www.interactivebrokers.com/",
        badge: "Long-Term Investing"
      },
      ecommerce: {
        name: "Shopify Online Store",
        description: "Launch an e-commerce store and monitor gross margins, payment fees, and taxes in one place.",
        url: "https://www.shopify.com/",
        badge: "E-commerce"
      }
    }
  }
};
