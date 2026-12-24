/**
 * Controlador interactivo del cliente para ClarasFin.
 * - Navegación responsive con Popover API (+ carga condicional de polyfill).
 * - Selector de moneda y modo claro/oscuro persistente.
 * - Validación accesible (:user-invalid + ARIA live announcer).
 * - Enlace interactivo en vivo para las 6 calculadoras + URL compartible + Export CSV + Print PDF.
 */

import {
  calculateCompoundInterest,
  calculateLoanAmortization,
  calculateFreelanceRate,
  calculateMarginAndBreakEven,
  calculateFireNumber,
  calculateBudgetAndRealWage,
  buildCsv
} from "./finance-engine.js";
import { renderStackedBarChart, renderBreakdownBar } from "./charts.js";

const CURRENCIES = {
  PEN: { code: "PEN", symbol: "S/", locale: "es-PE", decimals: 2 },
  USD: { code: "USD", symbol: "$", locale: "en-US", decimals: 2 },
  MXN: { code: "MXN", symbol: "MX$", locale: "es-MX", decimals: 2 },
  COP: { code: "COP", symbol: "COP$", locale: "es-CO", decimals: 0 },
  EUR: { code: "EUR", symbol: "€", locale: "es-ES", decimals: 2 },
  CLP: { code: "CLP", symbol: "CLP$", locale: "es-CL", decimals: 0 },
  ARS: { code: "ARS", symbol: "AR$", locale: "es-AR", decimals: 0 }
};

let currentCurrencyCode = loadStoredCurrency();
let latestCsvData = { filename: "clarasfin.csv", headers: [], rows: [] };

function loadStoredCurrency() {
  const urlCur = new URLSearchParams(window.location.search).get("cur");
  if (urlCur && CURRENCIES[urlCur]) return urlCur;
  try {
    const saved = localStorage.getItem("clarasfin_currency");
    if (saved && CURRENCIES[saved]) return saved;
  } catch {}
  return "PEN";
}

function getCurrency() {
  return CURRENCIES[currentCurrencyCode] || CURRENCIES.PEN;
}

function formatMoney(amount, compact = false) {
  const cur = getCurrency();
  const num = Number(amount) || 0;
  if (compact && Math.abs(num) >= 1000) {
    const abs = Math.abs(num);
    const sign = num < 0 ? "-" : "";
    if (abs >= 1e6) return `${sign}${cur.symbol}${(abs / 1e6).toFixed(1)}M`;
    return `${sign}${cur.symbol}${(abs / 1e3).toFixed(1)}k`;
  }
  const formatted = new Intl.NumberFormat(cur.locale, {
    minimumFractionDigits: cur.decimals,
    maximumFractionDigits: cur.decimals
  }).format(num);
  return `${cur.symbol}\u00A0${formatted}`;
}

function formatPercent(val) {
  return `${Number(val || 0).toFixed(1)}%`;
}

function updateCurrencyPrefixes() {
  const cur = getCurrency();
  document.querySelectorAll("[data-currency-symbol]").forEach((el) => {
    el.textContent = cur.symbol;
  });
}

/* ==========================================================================
   1. Theme Toggle
   ========================================================================== */
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("clarasfin_theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
  } catch {}

  const syncLabel = () => {
    if (!btn) return;
    const isDark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.hasAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    btn.setAttribute("aria-pressed", String(isDark));
    btn.textContent = isDark ? "☀ Claro" : "☾ Oscuro";
  };

  syncLabel();
  btn?.addEventListener("click", () => {
    const currentlyDark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.hasAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = currentlyDark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("clarasfin_theme", next);
    } catch {}
    syncLabel();
  });
}

/* ==========================================================================
   2. Responsive Single-Tree Popover Navbar (Modern Web Guidance)
   ========================================================================== */
function initNavbar() {
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
  }

  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastMeasuredWidth = 0;

  const updateNavLayout = (force = false) => {
    const currentWidth = header.clientWidth;
    const isCurrentlyWide = header.classList.contains("is-wide");

    if (!force && !isCurrentlyWide && currentWidth <= lastMeasuredWidth) {
      return;
    }

    const wasOpen = menu.hasAttribute("popover") && menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fits = inner.scrollWidth <= inner.clientWidth + 1;
    lastMeasuredWidth = currentWidth;

    if (fits) {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {}
      }
    }

    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  const ro = new ResizeObserver(() => updateNavLayout(false));
  ro.observe(header);
  updateNavLayout(true);
}

/* ==========================================================================
   3. Accessible Validation (:user-invalid + ARIA Sync)
   ========================================================================== */
function initAccessibleValidation() {
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);

  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirty = new WeakMap();

  const linkError = (el, shown) => {
    const errId = el.dataset.error;
    if (!errId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errId);
    if (shown) ids.push(errId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const sync = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea")) return;
    let invalid = false;
    if (supportsUserInvalid) {
      invalid = el.matches(":user-invalid");
    } else {
      const st = dirty.get(el);
      invalid = Boolean(st?.blurred && st?.interacted && !el.validity.valid);
      el.classList.toggle("user-invalid-fallback", invalid);
    }

    el.setAttribute("aria-invalid", invalid ? "true" : "false");
    linkError(el, invalid);

    if (invalid && announce && el.dataset.error) {
      const errNode = document.getElementById(el.dataset.error);
      if (errNode) {
        announcer.textContent = "";
        setTimeout(() => {
          announcer.textContent = errNode.textContent.trim();
        }, 250);
      }
    }
  };

  document.querySelectorAll("input, select").forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  document.addEventListener(
    "blur",
    (e) => {
      const el = e.target;
      if (!el.matches?.("input, select")) return;
      const st = dirty.get(el) || { interacted: false, blurred: false };
      st.blurred = true;
      dirty.set(el, st);
      sync(el, true);
    },
    true
  );

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.matches?.("input, select")) return;
    const st = dirty.get(el) || { interacted: false, blurred: false };
    st.interacted = true;
    dirty.set(el, st);
    sync(el, false);
  });
}

/* ==========================================================================
   4. Calculator Controllers
   ========================================================================== */
function readFormValues(form) {
  const data = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === "checkbox") {
      data[el.name] = el.checked;
    } else if (el.type === "number") {
      data[el.name] = Number(el.value);
    } else {
      data[el.name] = el.value;
    }
  }
  return data;
}

function hydrateFormFromUrl(form) {
  const params = new URLSearchParams(window.location.search);
  for (const el of form.elements) {
    if (!el.name || !params.has(el.name)) continue;
    const raw = params.get(el.name);
    if (el.type === "checkbox") {
      el.checked = raw === "true" || raw === "1";
    } else {
      el.value = raw;
    }
  }
}

function renderTable(container, { caption, headers, rows }) {
  if (!container) return;
  const theadHtml = headers.map((h) => `<th scope="col">${h}</th>`).join("");
  const tbodyHtml = rows
    .map((row) => {
      const cells = row
        .map((cell, idx) => {
          if (idx === 0) return `<th scope="row">${cell}</th>`;
          return `<td data-label="${headers[idx]}">${cell}</td>`;
        })
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");

  container.innerHTML = `
    <div tabindex="0" role="region" aria-label="${caption}" class="table-wrapper">
      <table class="data-table">
        <caption>${caption}</caption>
        <thead><tr>${theadHtml}</tr></thead>
        <tbody>${tbodyHtml}</tbody>
      </table>
    </div>
  `;
}

const RENDERERS = {
  "interes-compuesto"(values, ui) {
    const res = calculateCompoundInterest(values);
    ui.heroLabel.textContent = `Capital acumulado en ${Math.round(values.years || 1)} años`;
    ui.heroValue.textContent = formatMoney(res.finalBalance);
    ui.heroSub.textContent = `Poder adquisitivo real (ajustado por inflación): ${formatMoney(res.realFinalBalance)}`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">Total aportado</span><span class="kpi-value">${formatMoney(res.totalContributed)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">Intereses generados</span><span class="kpi-value">${formatMoney(res.totalInterest)}</span></div>
      <div class="kpi-item"><span class="kpi-label">% de tu saldo que es interés</span><span class="kpi-value">${formatPercent(res.interestSharePercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Tasa efectiva anual</span><span class="kpi-value">${formatPercent(res.effectiveAnnualRatePercent)}</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: "Evolución del capital: Aportes vs. Interés compuesto",
      ariaDesc: "Gráfico de barras apiladas mostrando aportes acumulados, intereses generados y saldo real descontando inflación",
      data: res.schedule.map((row) => ({
        label: `Año ${row.year}`,
        partA: row.totalContributed,
        partB: row.totalInterest,
        lineValue: row.realBalance
      })),
      labelA: "Capital aportado",
      labelB: "Intereses",
      labelLine: "Valor real (con inflación)",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = ["Año", "Aportado acum.", "Interés del año", "Interés acum.", "Saldo nominal", "Valor real"];
    const rows = res.schedule.map((r) => [
      `Año ${r.year}`,
      formatMoney(r.totalContributed),
      formatMoney(r.yearInterest),
      formatMoney(r.totalInterest),
      formatMoney(r.balance),
      formatMoney(r.realBalance)
    ]);

    renderTable(ui.table, { caption: "Proyección año por año", headers, rows });
    latestCsvData = {
      filename: "clarasfin-interes-compuesto.csv",
      headers,
      rows: res.schedule.map((r) => [r.year, r.totalContributed, r.yearInterest, r.totalInterest, r.balance, r.realBalance])
    };
  },

  "prestamos-hipotecas"(values, ui) {
    const res = calculateLoanAmortization(values);
    ui.heroLabel.textContent = "Cuota mensual fija estimada";
    ui.heroValue.textContent = formatMoney(res.baseMonthlyPayment);
    ui.heroSub.textContent =
      res.interestSaved > 0
        ? `Con tus prepagos ahorras ${formatMoney(res.interestSaved)} en intereses y terminas ${res.monthsSaved} meses antes.`
        : `Plazo total: ${res.finalMonths} meses (${(res.finalMonths / 12).toFixed(1)} años). Prueba agregar un prepago para ver cuánto ahorras.`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">Total intereses a pagar</span><span class="kpi-value">${formatMoney(res.finalTotalInterest)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Monto total pagado</span><span class="kpi-value">${formatMoney(res.finalTotalPaid)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">Ahorro por prepago</span><span class="kpi-value">${formatMoney(res.interestSaved)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Meses ahorrados</span><span class="kpi-value">${res.monthsSaved} meses</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: "Pago anual: Capital amortizado vs. Intereses",
      ariaDesc: "Desglose anual de cuánto dinero se va a capital y cuánto a intereses",
      data: res.yearlySummary.map((y) => ({
        label: `Año ${y.year}`,
        partA: y.principal,
        partB: y.interest
      })),
      labelA: "Capital amortizado",
      labelB: "Intereses pagados",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = ["Año", "Pagado en el año", "Capital amortizado", "Intereses", "Saldo pendiente"];
    const rows = res.yearlySummary.map((y) => [
      `Año ${y.year}`,
      formatMoney(y.totalPayment),
      formatMoney(y.principal),
      formatMoney(y.interest),
      formatMoney(y.endBalance)
    ]);

    renderTable(ui.table, { caption: "Resumen anual de amortización (exporta CSV para ver todas las cuotas mensuales)", headers, rows });
    latestCsvData = {
      filename: "clarasfin-amortizacion-prestamo.csv",
      headers: ["Mes", "Cuota Total", "Capital", "Interés", "Prepago Extra", "Saldo Pendiente"],
      rows: res.rows.map((r) => [r.month, r.payment, r.principalPaid, r.interest, r.extraPaid, r.balance])
    };
  },

  "tarifa-freelance"(values, ui) {
    const res = calculateFreelanceRate(values);
    ui.heroLabel.textContent = "Tarifa recomendada por hora facturable";
    ui.heroValue.textContent = `${formatMoney(res.recommendedHourlyRate)} / h`;
    ui.heroSub.textContent = `Tu piso mínimo para no perder dinero es ${formatMoney(res.minimumHourlyRate)} / h (${res.billableHoursMonth.toFixed(0)} h facturables/mes).`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">Tarifa por día (8h)</span><span class="kpi-value">${formatMoney(res.dayRate)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Retainer semanal</span><span class="kpi-value">${formatMoney(res.weeklyRetainer)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">Facturación mensual meta</span><span class="kpi-value">${formatMoney(res.monthlyGrossTarget)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Reserva impuestos / mes</span><span class="kpi-value">${formatMoney(res.estimatedMonthlyTax)}</span></div>
    `;

    const monthlyMargin = Math.max(0, res.monthlyGrossTarget - (values.desiredNetMonthlyIncome || 0) - (values.monthlyBusinessExpenses || 0) - res.estimatedMonthlyTax);
    renderBreakdownBar(ui.chart, {
      title: "A dónde va cada mes de tu facturación objetivo",
      segments: [
        { label: "Ingreso neto para ti", value: values.desiredNetMonthlyIncome || 0, toneClass: "tone-primary" },
        { label: "Gastos de operación", value: values.monthlyBusinessExpenses || 0, toneClass: "tone-blue" },
        { label: "Reserva de impuestos", value: res.estimatedMonthlyTax, toneClass: "tone-accent" },
        { label: "Colchón / margen de negocio", value: monthlyMargin, toneClass: "tone-muted" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = ["Formato de cobro", "Tarifa Mínima", "Tarifa Recomendada", "Horas estimadas"];
    const rows = [
      ["Por hora", formatMoney(res.minimumHourlyRate), formatMoney(res.recommendedHourlyRate), "1 h"],
      ["Jornada (1 día)", formatMoney(res.minimumHourlyRate * 8), formatMoney(res.dayRate), "8 h"],
      ["Proyecto pequeño (20h)", formatMoney(res.minimumHourlyRate * 20), formatMoney(res.recommendedHourlyRate * 20), "20 h"],
      ["Proyecto mediano (60h)", formatMoney(res.minimumHourlyRate * 60), formatMoney(res.recommendedHourlyRate * 60), "60 h"],
      ["Facturación anual", formatMoney(res.minimumAnnualRevenue), formatMoney(res.recommendedAnnualRevenue), `${res.billableHoursYear} h`]
    ];

    renderTable(ui.table, { caption: "Tabla rápida de referencia para cotizaciones", headers, rows });
    latestCsvData = {
      filename: "clarasfin-tarifa-freelance.csv",
      headers,
      rows
    };
  },

  "margen-punto-equilibrio"(values, ui) {
    const res = calculateMarginAndBreakEven(values);
    const profitable = res.netProfitPerUnit > 0;
    ui.heroLabel.textContent = "Utilidad neta por unidad vendida";
    ui.heroValue.textContent = formatMoney(res.netProfitPerUnit);
    ui.heroSub.textContent = profitable
      ? `Margen bruto real: ${formatPercent(res.grossMarginPercent)} · Markup sobre costo: ${formatPercent(res.markupPercent)}`
      : "Alerta: a este precio estás vendiendo a pérdida tras descontar impuesto y comisiones.";

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">Precio final cliente</span><span class="kpi-value">${formatMoney(res.finalCustomerPrice)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Impuesto (IGV/IVA)</span><span class="kpi-value">${formatMoney(res.taxAmount)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">Punto de equilibrio</span><span class="kpi-value">${res.breakEvenUnits !== null ? `${res.breakEvenUnits} uds/mes` : "No alcanza"}</span></div>
      <div class="kpi-item"><span class="kpi-label">Ventas para equilibrio</span><span class="kpi-value">${res.breakEvenRevenue !== null ? formatMoney(res.breakEvenRevenue) : "—"}</span></div>
    `;

    renderBreakdownBar(ui.chart, {
      title: "Descomposición del precio final que paga tu cliente",
      segments: [
        { label: "Utilidad neta", value: Math.max(0, res.netProfitPerUnit), toneClass: "tone-primary" },
        { label: "Costo del producto", value: values.unitCost || 0, toneClass: "tone-blue" },
        { label: "Comisión pasarela", value: res.feeAmount, toneClass: "tone-accent" },
        { label: "Impuesto (IGV/IVA)", value: res.taxAmount, toneClass: "tone-muted" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = ["Margen objetivo", "Precio final sugerido", "Utilidad por unidad", "Unidades para equilibrio"];
    const rows = res.scenarios.map((s) => [
      `${s.targetMargin}%`,
      s.suggestedFinalPrice !== null ? formatMoney(s.suggestedFinalPrice) : "No viable",
      s.profitPerUnit !== null ? formatMoney(s.profitPerUnit) : "—",
      s.unitsForBreakEven !== null ? `${s.unitsForBreakEven} uds` : "—"
    ]);

    renderTable(ui.table, { caption: "Escenarios de precio según margen objetivo", headers, rows });
    latestCsvData = {
      filename: "clarasfin-margen-equilibrio.csv",
      headers,
      rows
    };
  },

  "libertad-financiera"(values, ui) {
    const res = calculateFireNumber(values);
    ui.heroLabel.textContent = "Tu Número de Libertad Financiera (FIRE)";
    ui.heroValue.textContent = formatMoney(res.fireNumber);
    ui.heroSub.textContent = res.reachable
      ? `Alcanzarías la meta en ${res.yearsToFire} años (${res.monthsToFire} meses) manteniendo tu aporte mensual.`
      : "Con el aporte y retorno actuales supera los 80 años. Prueba elevar el aporte mensual o reducir gastos objetivo.";

    ui.kpis.innerHTML = `
      <div class="kpi-item highlight"><span class="kpi-label">Progreso actual</span><span class="kpi-value">${formatPercent(res.progressPercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Renta pasiva actual/mes</span><span class="kpi-value">${formatMoney(res.currentPassiveMonthly)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Tasa de ahorro implícita</span><span class="kpi-value">${formatPercent(res.savingsRatePercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Gastos anuales cubiertos</span><span class="kpi-value">${formatMoney(res.annualExpenses)}</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: "Camino hacia tu Número FIRE",
      ariaDesc: "Crecimiento anual del patrimonio invertido comparado contra tu meta FIRE",
      data: res.timeline.map((t) => ({
        label: `Año ${t.year}`,
        partA: Math.min(t.balance, t.target),
        partB: Math.max(0, t.balance - t.target),
        lineValue: t.target
      })),
      labelA: "Patrimonio invertido",
      labelB: "Excedente sobre meta",
      labelLine: "Meta FIRE",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = ["Año", "Patrimonio invertido", "Renta pasiva mensual", "% de tu meta"];
    const rows = res.timeline.map((t) => [
      `Año ${t.year}`,
      formatMoney(t.balance),
      formatMoney(t.passiveMonthlyIncome),
      formatPercent(Math.min(100, (t.balance / (t.target || 1)) * 100))
    ]);

    renderTable(ui.table, { caption: "Hitos anuales hacia la independencia financiera", headers, rows });
    latestCsvData = {
      filename: "clarasfin-libertad-financiera.csv",
      headers,
      rows: res.timeline.map((t) => [t.year, t.balance, t.passiveMonthlyIncome, ((t.balance / (t.target || 1)) * 100).toFixed(1)])
    };
  },

  "presupuesto-sueldo"(values, ui) {
    const res = calculateBudgetAndRealWage(values);
    ui.heroLabel.textContent = "Tu sueldo real por hora (incluyendo traslados y gastos)";
    ui.heroValue.textContent = `${formatMoney(res.realHourlyWage)} / h`;
    ui.heroSub.textContent = `Tu pago nominal es ${formatMoney(res.nominalHourlyWage)} / h, pero traslados y gastos reducen tu valor real en ${formatPercent(res.hiddenCostPercent)}.`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">Necesidades (${res.normalizedPercents.needs}%)</span><span class="kpi-value">${formatMoney(res.needsAmount)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Deseos (${res.normalizedPercents.wants}%)</span><span class="kpi-value">${formatMoney(res.wantsAmount)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">Ahorro e Inversión (${res.normalizedPercents.savings}%)</span><span class="kpi-value">${formatMoney(res.savingsAmount)}</span></div>
      <div class="kpi-item"><span class="kpi-label">Fondo emergencia (6m)</span><span class="kpi-value">${formatMoney(res.emergencyFund6Months)}</span></div>
    `;

    renderBreakdownBar(ui.chart, {
      title: "Distribución mensual de tu ingreso neto",
      segments: [
        { label: `Necesidades (${res.normalizedPercents.needs}%)`, value: res.needsAmount, toneClass: "tone-blue" },
        { label: `Deseos (${res.normalizedPercents.wants}%)`, value: res.wantsAmount, toneClass: "tone-accent" },
        { label: `Ahorro e Inversión (${res.normalizedPercents.savings}%)`, value: res.savingsAmount, toneClass: "tone-primary" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = ["Categoría / Meta", "Monto mensual", "Proyección anual / Meta"];
    const rows = [
      [`Necesidades esenciales (${res.normalizedPercents.needs}%)`, formatMoney(res.needsAmount), formatMoney(res.needsAmount * 12)],
      [`Estilo de vida y deseos (${res.normalizedPercents.wants}%)`, formatMoney(res.wantsAmount), formatMoney(res.wantsAmount * 12)],
      [`Ahorro e inversión (${res.normalizedPercents.savings}%)`, formatMoney(res.savingsAmount), formatMoney(res.annualSavings)],
      ["Fondo de emergencia mínimo (3 meses)", "—", formatMoney(res.emergencyFund3Months)],
      ["Fondo de emergencia ideal (6 meses)", "—", formatMoney(res.emergencyFund6Months)],
      ["Fondo de emergencia blindado (12 meses)", "—", formatMoney(res.emergencyFund12Months)]
    ];

    renderTable(ui.table, { caption: "Plan financiero y colchón de emergencia", headers, rows });
    latestCsvData = {
      filename: "clarasfin-presupuesto-50-30-20.csv",
      headers,
      rows
    };
  }
};

function initCalculatorPage() {
  const form = document.getElementById("calc-form");
  if (!form) return;

  const slug = form.dataset.calculator;
  const renderFn = RENDERERS[slug];
  if (!renderFn) return;

  // Aplicar moneda local preconfigurada en páginas regionales si el usuario no pasó ?cur=
  const pageCurrency = form.dataset.defaultCurrency;
  const urlCur = new URLSearchParams(window.location.search).get("cur");
  if (!urlCur && pageCurrency && CURRENCIES[pageCurrency]) {
    currentCurrencyCode = pageCurrency;
    const sel = document.getElementById("currency-select");
    if (sel) sel.value = currentCurrencyCode;
  }

  // Aplicar valores iniciales preconfigurados por país antes de parámetros URL
  if (form.dataset.initialValues) {
    try {
      const initVals = JSON.parse(form.dataset.initialValues);
      Object.entries(initVals).forEach(([name, val]) => {
        const input = form.elements.namedItem(name);
        if (!input) return;
        if (input.type === "checkbox") input.checked = Boolean(val);
        else input.value = String(val);
      });
    } catch {}
  }

  const ui = {
    heroLabel: document.getElementById("kpi-hero-label"),
    heroValue: document.getElementById("kpi-hero-value"),
    heroSub: document.getElementById("kpi-hero-sub"),
    kpis: document.getElementById("kpi-grid"),
    chart: document.getElementById("calc-chart"),
    table: document.getElementById("calc-table")
  };

  hydrateFormFromUrl(form);
  updateCurrencyPrefixes();

  const recalculate = () => {
    const vals = readFormValues(form);
    renderFn(vals, ui);
  };

  form.addEventListener("input", recalculate);
  form.addEventListener("change", recalculate);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    recalculate();
  });

  // Preset buttons
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      try {
        const presetValues = JSON.parse(btn.dataset.preset || "{}");
        Object.entries(presetValues).forEach(([name, val]) => {
          const input = form.elements.namedItem(name);
          if (!input) return;
          if (input.type === "checkbox") input.checked = Boolean(val);
          else input.value = String(val);
        });
        document.querySelectorAll(".preset-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        recalculate();
      } catch {}
    });
  });

  // Shareable URL button
  const shareBtn = document.getElementById("btn-share");
  const feedback = document.getElementById("copy-feedback");
  shareBtn?.addEventListener("click", async () => {
    const vals = readFormValues(form);
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("cur", currentCurrencyCode);
    Object.entries(vals).forEach(([k, v]) => url.searchParams.set(k, String(v)));
    try {
      await navigator.clipboard.writeText(url.toString());
      if (feedback) {
        feedback.textContent = "Enlace copiado con tus datos.";
        setTimeout(() => (feedback.textContent = ""), 3000);
      }
    } catch {
      window.history.replaceState({}, "", url.toString());
      if (feedback) {
        feedback.textContent = "URL actualizada en tu navegador.";
        setTimeout(() => (feedback.textContent = ""), 3000);
      }
    }
  });

  // Export CSV button
  document.getElementById("btn-csv")?.addEventListener("click", () => {
    const csv = buildCsv(latestCsvData.headers, latestCsvData.rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = latestCsvData.filename;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Print / PDF button
  document.getElementById("btn-print")?.addEventListener("click", () => {
    window.print();
  });

  // Re-render when global currency changes
  window.addEventListener("clarasfin:currency-change", () => {
    updateCurrencyPrefixes();
    recalculate();
  });

  recalculate();
}

function initCurrencySelector() {
  const select = document.getElementById("currency-select");
  if (!select) return;
  select.value = currentCurrencyCode;
  select.addEventListener("change", () => {
    currentCurrencyCode = select.value;
    try {
      localStorage.setItem("clarasfin_currency", currentCurrencyCode);
    } catch {}
    window.dispatchEvent(new CustomEvent("clarasfin:currency-change"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavbar();
  initCurrencySelector();
  initAccessibleValidation();
  initCalculatorPage();
});
