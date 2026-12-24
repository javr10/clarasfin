/**
 * Controlador interactivo bilingüe (ES / EN) del cliente para ClarasFin.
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

const IS_EN = (document.documentElement.lang || "es").toLowerCase().startsWith("en");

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
  return IS_EN ? "USD" : "PEN";
}

function getCurrency() {
  return CURRENCIES[currentCurrencyCode] || (IS_EN ? CURRENCIES.USD : CURRENCIES.PEN);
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

/* 1. Theme Toggle */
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
    btn.textContent = isDark ? (IS_EN ? "☀ Light" : "☀ Claro") : (IS_EN ? "☾ Dark" : "☾ Oscuro");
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

/* 2. Responsive Single-Tree Popover Navbar */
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
    if (!force && !isCurrentlyWide && currentWidth <= lastMeasuredWidth) return;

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
        try { menu.showPopover(); } catch {}
      }
    }

    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  const ro = new ResizeObserver(() => updateNavLayout(false));
  ro.observe(header);
  updateNavLayout(true);
}

/* 3. Accessible Validation (:user-invalid + ARIA Sync) */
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
        setTimeout(() => { announcer.textContent = errNode.textContent.trim(); }, 250);
      }
    }
  };

  document.querySelectorAll("input, select").forEach((el) => el.setAttribute("aria-invalid", "false"));

  document.addEventListener("blur", (e) => {
    const el = e.target;
    if (!el.matches?.("input, select")) return;
    const st = dirty.get(el) || { interacted: false, blurred: false };
    st.blurred = true;
    dirty.set(el, st);
    sync(el, true);
  }, true);

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.matches?.("input, select")) return;
    const st = dirty.get(el) || { interacted: false, blurred: false };
    st.interacted = true;
    dirty.set(el, st);
    sync(el, false);
  });
}

/* 4. Calculator Controllers */
function readFormValues(form) {
  const data = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === "checkbox") data[el.name] = el.checked;
    else if (el.type === "number") data[el.name] = Number(el.value);
    else data[el.name] = el.value;
  }
  return data;
}

function hydrateFormFromUrl(form) {
  const params = new URLSearchParams(window.location.search);
  for (const el of form.elements) {
    if (!el.name || !params.has(el.name)) continue;
    const raw = params.get(el.name);
    if (el.type === "checkbox") el.checked = raw === "true" || raw === "1";
    else el.value = raw;
  }
}

function renderTable(container, { caption, headers, rows }) {
  if (!container) return;
  const theadHtml = headers.map((h) => `<th scope="col">${h}</th>`).join("");
  const tbodyHtml = rows
    .map((row) => {
      const cells = row
        .map((cell, idx) => (idx === 0 ? `<th scope="row">${cell}</th>` : `<td data-label="${headers[idx]}">${cell}</td>`))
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
    const yrs = Math.round(values.years || 1);
    const yrPrefix = IS_EN ? "Yr" : "Año";

    ui.heroLabel.textContent = IS_EN ? `Projected balance in ${yrs} years` : `Capital acumulado en ${yrs} años`;
    ui.heroValue.textContent = formatMoney(res.finalBalance);
    ui.heroSub.textContent = IS_EN
      ? `Real inflation-adjusted purchasing power: ${formatMoney(res.realFinalBalance)}`
      : `Poder adquisitivo real (ajustado por inflación): ${formatMoney(res.realFinalBalance)}`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Total contributed" : "Total aportado"}</span><span class="kpi-value">${formatMoney(res.totalContributed)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Interest earned" : "Intereses generados"}</span><span class="kpi-value">${formatMoney(res.totalInterest)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "% from interest" : "% de tu saldo que es interés"}</span><span class="kpi-value">${formatPercent(res.interestSharePercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Effective annual rate" : "Tasa efectiva anual"}</span><span class="kpi-value">${formatPercent(res.effectiveAnnualRatePercent)}</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: IS_EN ? "Portfolio Growth: Contributions vs. Compound Interest" : "Evolución del capital: Aportes vs. Interés compuesto",
      ariaDesc: IS_EN ? "Stacked bar chart comparing contributions, compound interest, and inflation-adjusted value" : "Gráfico de barras apiladas mostrando aportes acumulados, intereses generados y saldo real descontando inflación",
      data: res.schedule.map((row) => ({
        label: `${yrPrefix} ${row.year}`,
        partA: row.totalContributed,
        partB: row.totalInterest,
        lineValue: row.realBalance
      })),
      labelA: IS_EN ? "Contributions" : "Capital aportado",
      labelB: IS_EN ? "Interest" : "Intereses",
      labelLine: IS_EN ? "Real value (inflation-adj.)" : "Valor real (con inflación)",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = IS_EN
      ? ["Year", "Contributed", "Annual Int.", "Total Int.", "Nominal Bal.", "Real Value"]
      : ["Año", "Aportado acum.", "Interés del año", "Interés acum.", "Saldo nominal", "Valor real"];
    const rows = res.schedule.map((r) => [
      `${yrPrefix} ${r.year}`,
      formatMoney(r.totalContributed),
      formatMoney(r.yearInterest),
      formatMoney(r.totalInterest),
      formatMoney(r.balance),
      formatMoney(r.realBalance)
    ]);

    renderTable(ui.table, { caption: IS_EN ? "Year-by-year projection" : "Proyección año por año", headers, rows });
    latestCsvData = {
      filename: IS_EN ? "clarasfin-compound-interest.csv" : "clarasfin-interes-compuesto.csv",
      headers,
      rows: res.schedule.map((r) => [r.year, r.totalContributed, r.yearInterest, r.totalInterest, r.balance, r.realBalance])
    };
  },

  "prestamos-hipotecas"(values, ui) {
    const res = calculateLoanAmortization(values);
    const yrPrefix = IS_EN ? "Yr" : "Año";

    ui.heroLabel.textContent = IS_EN ? "Estimated fixed monthly payment" : "Cuota mensual fija estimada";
    ui.heroValue.textContent = formatMoney(res.baseMonthlyPayment);
    ui.heroSub.textContent =
      res.interestSaved > 0
        ? (IS_EN
            ? `Extra payments save you ${formatMoney(res.interestSaved)} in interest and pay off the loan ${res.monthsSaved} months earlier.`
            : `Con tus prepagos ahorras ${formatMoney(res.interestSaved)} en intereses y terminas ${res.monthsSaved} meses antes.`)
        : (IS_EN
            ? `Total term: ${res.finalMonths} months (${(res.finalMonths / 12).toFixed(1)} years). Add an extra payment to see your savings.`
            : `Plazo total: ${res.finalMonths} meses (${(res.finalMonths / 12).toFixed(1)} años). Prueba agregar un prepago para ver cuánto ahorras.`);

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Total interest paid" : "Total intereses a pagar"}</span><span class="kpi-value">${formatMoney(res.finalTotalInterest)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Total amount paid" : "Monto total pagado"}</span><span class="kpi-value">${formatMoney(res.finalTotalPaid)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Interest saved" : "Ahorro por prepago"}</span><span class="kpi-value">${formatMoney(res.interestSaved)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Months shaved off" : "Meses ahorrados"}</span><span class="kpi-value">${res.monthsSaved} ${IS_EN ? "mo" : "meses"}</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: IS_EN ? "Annual Payments: Principal vs. Interest" : "Pago anual: Capital amortizado vs. Intereses",
      ariaDesc: IS_EN ? "Annual breakdown of principal paid versus interest paid" : "Desglose anual de cuánto dinero se va a capital y cuánto a intereses",
      data: res.yearlySummary.map((y) => ({
        label: `${yrPrefix} ${y.year}`,
        partA: y.principal,
        partB: y.interest
      })),
      labelA: IS_EN ? "Principal paid" : "Capital amortizado",
      labelB: IS_EN ? "Interest paid" : "Intereses pagados",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = IS_EN
      ? ["Year", "Paid in Year", "Principal", "Interest", "Ending Balance"]
      : ["Año", "Pagado en el año", "Capital amortizado", "Intereses", "Saldo pendiente"];
    const rows = res.yearlySummary.map((y) => [
      `${yrPrefix} ${y.year}`,
      formatMoney(y.totalPayment),
      formatMoney(y.principal),
      formatMoney(y.interest),
      formatMoney(y.endBalance)
    ]);

    renderTable(ui.table, {
      caption: IS_EN ? "Annual amortization summary (export CSV for full monthly schedule)" : "Resumen anual de amortización (exporta CSV para ver todas las cuotas mensuales)",
      headers,
      rows
    });
    latestCsvData = {
      filename: IS_EN ? "clarasfin-loan-amortization.csv" : "clarasfin-amortizacion-prestamo.csv",
      headers: IS_EN ? ["Month", "Payment", "Principal", "Interest", "Extra Principal", "Ending Balance"] : ["Mes", "Cuota Total", "Capital", "Interés", "Prepago Extra", "Saldo Pendiente"],
      rows: res.rows.map((r) => [r.month, r.payment, r.principalPaid, r.interest, r.extraPaid, r.balance])
    };
  },

  "tarifa-freelance"(values, ui) {
    const res = calculateFreelanceRate(values);
    ui.heroLabel.textContent = IS_EN ? "Recommended billable hourly rate" : "Tarifa recomendada por hora facturable";
    ui.heroValue.textContent = `${formatMoney(res.recommendedHourlyRate)} / h`;
    ui.heroSub.textContent = IS_EN
      ? `Your non-negotiable floor rate is ${formatMoney(res.minimumHourlyRate)} / h (${res.billableHoursMonth.toFixed(0)} billable hrs/mo).`
      : `Tu piso mínimo para no perder dinero es ${formatMoney(res.minimumHourlyRate)} / h (${res.billableHoursMonth.toFixed(0)} h facturables/mes).`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Day rate (8h)" : "Tarifa por día (8h)"}</span><span class="kpi-value">${formatMoney(res.dayRate)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Weekly retainer" : "Retainer semanal"}</span><span class="kpi-value">${formatMoney(res.weeklyRetainer)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Monthly gross target" : "Facturación mensual meta"}</span><span class="kpi-value">${formatMoney(res.monthlyGrossTarget)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Tax reserve / mo" : "Reserva impuestos / mes"}</span><span class="kpi-value">${formatMoney(res.estimatedMonthlyTax)}</span></div>
    `;

    const monthlyMargin = Math.max(0, res.monthlyGrossTarget - (values.desiredNetMonthlyIncome || 0) - (values.monthlyBusinessExpenses || 0) - res.estimatedMonthlyTax);
    renderBreakdownBar(ui.chart, {
      title: IS_EN ? "Where your target monthly revenue goes" : "A dónde va cada mes de tu facturación objetivo",
      segments: [
        { label: IS_EN ? "Net take-home pay" : "Ingreso neto para ti", value: values.desiredNetMonthlyIncome || 0, toneClass: "tone-primary" },
        { label: IS_EN ? "Business overhead" : "Gastos de operación", value: values.monthlyBusinessExpenses || 0, toneClass: "tone-blue" },
        { label: IS_EN ? "Tax reserve" : "Reserva de impuestos", value: res.estimatedMonthlyTax, toneClass: "tone-accent" },
        { label: IS_EN ? "Profit / buffer" : "Colchón / margen de negocio", value: monthlyMargin, toneClass: "tone-muted" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = IS_EN
      ? ["Pricing Tier", "Floor Rate", "Recommended", "Est. Hours"]
      : ["Formato de cobro", "Tarifa Mínima", "Tarifa Recomendada", "Horas estimadas"];
    const rows = [
      [IS_EN ? "Hourly" : "Por hora", formatMoney(res.minimumHourlyRate), formatMoney(res.recommendedHourlyRate), "1 h"],
      [IS_EN ? "Full day (8h)" : "Jornada (1 día)", formatMoney(res.minimumHourlyRate * 8), formatMoney(res.dayRate), "8 h"],
      [IS_EN ? "Small project (20h)" : "Proyecto pequeño (20h)", formatMoney(res.minimumHourlyRate * 20), formatMoney(res.recommendedHourlyRate * 20), "20 h"],
      [IS_EN ? "Medium project (60h)" : "Proyecto mediano (60h)", formatMoney(res.minimumHourlyRate * 60), formatMoney(res.recommendedHourlyRate * 60), "60 h"],
      [IS_EN ? "Annual revenue" : "Facturación anual", formatMoney(res.minimumAnnualRevenue), formatMoney(res.recommendedAnnualRevenue), `${res.billableHoursYear} h`]
    ];

    renderTable(ui.table, { caption: IS_EN ? "Quick quote pricing reference" : "Tabla rápida de referencia para cotizaciones", headers, rows });
    latestCsvData = { filename: IS_EN ? "clarasfin-freelance-rate.csv" : "clarasfin-tarifa-freelance.csv", headers, rows };
  },

  "margen-punto-equilibrio"(values, ui) {
    const res = calculateMarginAndBreakEven(values);
    const profitable = res.netProfitPerUnit > 0;
    ui.heroLabel.textContent = IS_EN ? "Net profit per unit sold" : "Utilidad neta por unidad vendida";
    ui.heroValue.textContent = formatMoney(res.netProfitPerUnit);
    ui.heroSub.textContent = profitable
      ? (IS_EN
          ? `True gross margin: ${formatPercent(res.grossMarginPercent)} · Markup on cost: ${formatPercent(res.markupPercent)}`
          : `Margen bruto real: ${formatPercent(res.grossMarginPercent)} · Markup sobre costo: ${formatPercent(res.markupPercent)}`)
      : (IS_EN
          ? "Warning: you are losing money at this price after taxes and payment fees."
          : "Alerta: a este precio estás vendiendo a pérdida tras descontar impuesto y comisiones.");

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Checkout price" : "Precio final cliente"}</span><span class="kpi-value">${formatMoney(res.finalCustomerPrice)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "VAT / Sales tax" : "Impuesto (IGV/IVA)"}</span><span class="kpi-value">${formatMoney(res.taxAmount)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Break-even point" : "Punto de equilibrio"}</span><span class="kpi-value">${res.breakEvenUnits !== null ? `${res.breakEvenUnits} ${IS_EN ? "units/mo" : "uds/mes"}` : (IS_EN ? "Unreachable" : "No alcanza")}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Break-even revenue" : "Ventas para equilibrio"}</span><span class="kpi-value">${res.breakEvenRevenue !== null ? formatMoney(res.breakEvenRevenue) : "—"}</span></div>
    `;

    renderBreakdownBar(ui.chart, {
      title: IS_EN ? "Breakdown of customer checkout price" : "Descomposición del precio final que paga tu cliente",
      segments: [
        { label: IS_EN ? "Net profit" : "Utilidad neta", value: Math.max(0, res.netProfitPerUnit), toneClass: "tone-primary" },
        { label: IS_EN ? "Product cost (COGS)" : "Costo del producto", value: values.unitCost || 0, toneClass: "tone-blue" },
        { label: IS_EN ? "Payment fee" : "Comisión pasarela", value: res.feeAmount, toneClass: "tone-accent" },
        { label: IS_EN ? "VAT / Tax" : "Impuesto (IGV/IVA)", value: res.taxAmount, toneClass: "tone-muted" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = IS_EN
      ? ["Target Margin", "Suggested Price", "Profit / Unit", "Break-Even Units"]
      : ["Margen objetivo", "Precio final sugerido", "Utilidad por unidad", "Unidades para equilibrio"];
    const rows = res.scenarios.map((s) => [
      `${s.targetMargin}%`,
      s.suggestedFinalPrice !== null ? formatMoney(s.suggestedFinalPrice) : (IS_EN ? "Not viable" : "No viable"),
      s.profitPerUnit !== null ? formatMoney(s.profitPerUnit) : "—",
      s.unitsForBreakEven !== null ? `${s.unitsForBreakEven} ${IS_EN ? "units" : "uds"}` : "—"
    ]);

    renderTable(ui.table, { caption: IS_EN ? "Pricing scenarios by target gross margin" : "Escenarios de precio según margen objetivo", headers, rows });
    latestCsvData = { filename: IS_EN ? "clarasfin-profit-margin.csv" : "clarasfin-margen-equilibrio.csv", headers, rows };
  },

  "libertad-financiera"(values, ui) {
    const res = calculateFireNumber(values);
    const yrPrefix = IS_EN ? "Yr" : "Año";
    ui.heroLabel.textContent = IS_EN ? "Your FIRE Target Number" : "Tu Número de Libertad Financiera (FIRE)";
    ui.heroValue.textContent = formatMoney(res.fireNumber);
    ui.heroSub.textContent = res.reachable
      ? (IS_EN
          ? `Estimated time to financial independence: ${res.yearsToFire} years (${res.monthsToFire} months).`
          : `Alcanzarías la meta en ${res.yearsToFire} años (${res.monthsToFire} meses) manteniendo tu aporte mensual.`)
      : (IS_EN
          ? "Exceeds 80 years at current contribution/return. Try increasing monthly savings or lowering target spend."
          : "Con el aporte y retorno actuales supera los 80 años. Prueba elevar el aporte mensual o reducir gastos objetivo.");

    ui.kpis.innerHTML = `
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Current progress" : "Progreso actual"}</span><span class="kpi-value">${formatPercent(res.progressPercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Current passive/mo" : "Renta pasiva actual/mes"}</span><span class="kpi-value">${formatMoney(res.currentPassiveMonthly)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Implied savings rate" : "Tasa de ahorro implícita"}</span><span class="kpi-value">${formatPercent(res.savingsRatePercent)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Annual spend covered" : "Gastos anuales cubiertos"}</span><span class="kpi-value">${formatMoney(res.annualExpenses)}</span></div>
    `;

    renderStackedBarChart(ui.chart, {
      title: IS_EN ? "Path to Your FIRE Number" : "Camino hacia tu Número FIRE",
      ariaDesc: IS_EN ? "Annual portfolio growth compared against your FIRE target" : "Crecimiento anual del patrimonio invertido comparado contra tu meta FIRE",
      data: res.timeline.map((t) => ({
        label: `${yrPrefix} ${t.year}`,
        partA: Math.min(t.balance, t.target),
        partB: Math.max(0, t.balance - t.target),
        lineValue: t.target
      })),
      labelA: IS_EN ? "Invested portfolio" : "Patrimonio invertido",
      labelB: IS_EN ? "Surplus above target" : "Excedente sobre meta",
      labelLine: IS_EN ? "FIRE Target" : "Meta FIRE",
      formatVal: (v) => formatMoney(v, true)
    });

    const headers = IS_EN
      ? ["Year", "Invested Portfolio", "Monthly Passive Inc.", "% of Goal"]
      : ["Año", "Patrimonio invertido", "Renta pasiva mensual", "% de tu meta"];
    const rows = res.timeline.map((t) => [
      `${yrPrefix} ${t.year}`,
      formatMoney(t.balance),
      formatMoney(t.passiveMonthlyIncome),
      formatPercent(Math.min(100, (t.balance / (t.target || 1)) * 100))
    ]);

    renderTable(ui.table, { caption: IS_EN ? "Annual FIRE milestones" : "Hitos anuales hacia la independencia financiera", headers, rows });
    latestCsvData = {
      filename: IS_EN ? "clarasfin-fire-plan.csv" : "clarasfin-libertad-financiera.csv",
      headers,
      rows: res.timeline.map((t) => [t.year, t.balance, t.passiveMonthlyIncome, ((t.balance / (t.target || 1)) * 100).toFixed(1)])
    };
  },

  "presupuesto-sueldo"(values, ui) {
    const res = calculateBudgetAndRealWage(values);
    ui.heroLabel.textContent = IS_EN ? "Your Real Hourly Wage (after commute & work costs)" : "Tu sueldo real por hora (incluyendo traslados y gastos)";
    ui.heroValue.textContent = `${formatMoney(res.realHourlyWage)} / h`;
    ui.heroSub.textContent = IS_EN
      ? `Nominal hourly pay is ${formatMoney(res.nominalHourlyWage)} / h, but commuting and work costs cut it by ${formatPercent(res.hiddenCostPercent)}.`
      : `Tu pago nominal es ${formatMoney(res.nominalHourlyWage)} / h, pero traslados y gastos reducen tu valor real en ${formatPercent(res.hiddenCostPercent)}.`;

    ui.kpis.innerHTML = `
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Needs" : "Necesidades"} (${res.normalizedPercents.needs}%)</span><span class="kpi-value">${formatMoney(res.needsAmount)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "Wants" : "Deseos"} (${res.normalizedPercents.wants}%)</span><span class="kpi-value">${formatMoney(res.wantsAmount)}</span></div>
      <div class="kpi-item highlight"><span class="kpi-label">${IS_EN ? "Savings" : "Ahorro e Inversión"} (${res.normalizedPercents.savings}%)</span><span class="kpi-value">${formatMoney(res.savingsAmount)}</span></div>
      <div class="kpi-item"><span class="kpi-label">${IS_EN ? "6-mo Emergency Fund" : "Fondo emergencia (6m)"}</span><span class="kpi-value">${formatMoney(res.emergencyFund6Months)}</span></div>
    `;

    renderBreakdownBar(ui.chart, {
      title: IS_EN ? "Monthly take-home income split" : "Distribución mensual de tu ingreso neto",
      segments: [
        { label: `${IS_EN ? "Needs" : "Necesidades"} (${res.normalizedPercents.needs}%)`, value: res.needsAmount, toneClass: "tone-blue" },
        { label: `${IS_EN ? "Wants" : "Deseos"} (${res.normalizedPercents.wants}%)`, value: res.wantsAmount, toneClass: "tone-accent" },
        { label: `${IS_EN ? "Savings & Investing" : "Ahorro e Inversión"} (${res.normalizedPercents.savings}%)`, value: res.savingsAmount, toneClass: "tone-primary" }
      ],
      formatVal: (v) => formatMoney(v)
    });

    const headers = IS_EN
      ? ["Category / Milestone", "Monthly Amount", "Annual / Target"]
      : ["Categoría / Meta", "Monto mensual", "Proyección anual / Meta"];
    const rows = [
      [`${IS_EN ? "Essential Needs" : "Necesidades esenciales"} (${res.normalizedPercents.needs}%)`, formatMoney(res.needsAmount), formatMoney(res.needsAmount * 12)],
      [`${IS_EN ? "Lifestyle & Wants" : "Estilo de vida y deseos"} (${res.normalizedPercents.wants}%)`, formatMoney(res.wantsAmount), formatMoney(res.wantsAmount * 12)],
      [`${IS_EN ? "Savings & Investing" : "Ahorro e inversión"} (${res.normalizedPercents.savings}%)`, formatMoney(res.savingsAmount), formatMoney(res.annualSavings)],
      [IS_EN ? "Minimum Emergency Fund (3 months)" : "Fondo de emergencia mínimo (3 meses)", "—", formatMoney(res.emergencyFund3Months)],
      [IS_EN ? "Target Emergency Fund (6 months)" : "Fondo de emergencia ideal (6 meses)", "—", formatMoney(res.emergencyFund6Months)],
      [IS_EN ? "Bulletproof Emergency Fund (12 months)" : "Fondo de emergencia blindado (12 meses)", "—", formatMoney(res.emergencyFund12Months)]
    ];

    renderTable(ui.table, { caption: IS_EN ? "Budget plan and emergency fund targets" : "Plan financiero y colchón de emergencia", headers, rows });
    latestCsvData = { filename: IS_EN ? "clarasfin-50-30-20-budget.csv" : "clarasfin-presupuesto-50-30-20.csv", headers, rows };
  }
};

function initCalculatorPage() {
  const form = document.getElementById("calc-form");
  if (!form) return;

  const slug = form.dataset.calculator;
  const renderFn = RENDERERS[slug];
  if (!renderFn) return;

  const pageCurrency = form.dataset.defaultCurrency;
  const urlCur = new URLSearchParams(window.location.search).get("cur");
  if (!urlCur && pageCurrency && CURRENCIES[pageCurrency]) {
    currentCurrencyCode = pageCurrency;
    const sel = document.getElementById("currency-select");
    if (sel) sel.value = currentCurrencyCode;
  }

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

  const recalculate = () => renderFn(readFormValues(form), ui);

  form.addEventListener("input", recalculate);
  form.addEventListener("change", recalculate);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    recalculate();
  });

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
        feedback.textContent = IS_EN ? "Shareable link copied!" : "Enlace copiado con tus datos.";
        setTimeout(() => (feedback.textContent = ""), 3000);
      }
    } catch {
      window.history.replaceState({}, "", url.toString());
      if (feedback) {
        feedback.textContent = IS_EN ? "URL updated in address bar." : "URL actualizada en tu navegador.";
        setTimeout(() => (feedback.textContent = ""), 3000);
      }
    }
  });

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

  document.getElementById("btn-print")?.addEventListener("click", () => window.print());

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
