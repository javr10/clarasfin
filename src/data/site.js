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
  }
};
