/**
 * Definición declarativa de formularios accesibles bilingües (ES / EN) para las 6 calculadoras.
 */

function moneyField({ id, name, label, hint, value, min = 0, max = 1000000000, step = "any", lang = "es" }) {
  const err =
    lang === "en"
      ? `Error: enter a valid amount greater than or equal to ${min}.`
      : `Error: ingresa un monto numérico válido mayor o igual a ${min}.`;
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      ${hint ? `<span id="${id}-hint" class="field-hint">${hint}</span>` : ""}
      <div class="input-wrap">
        <span class="input-prefix" data-currency-symbol aria-hidden="true">${lang === "en" ? "$" : "S/"}</span>
        <input
          type="number"
          id="${id}"
          name="${name}"
          class="has-prefix"
          value="${value}"
          min="${min}"
          max="${max}"
          step="${step}"
          required
          ${hint ? `aria-describedby="${id}-hint"` : ""}
          data-error="${id}-err"
        >
      </div>
      <div id="${id}-err" class="error-msg">${err}</div>
    </div>
  `;
}

function percentField({ id, name, label, hint, value, min = 0, max = 200, step = "0.1", lang = "es" }) {
  const err =
    lang === "en"
      ? `Error: enter a percentage between ${min}% and ${max}%.`
      : `Error: ingresa un porcentaje entre ${min}% y ${max}%.`;
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      ${hint ? `<span id="${id}-hint" class="field-hint">${hint}</span>` : ""}
      <div class="input-wrap">
        <input
          type="number"
          id="${id}"
          name="${name}"
          class="has-suffix"
          value="${value}"
          min="${min}"
          max="${max}"
          step="${step}"
          required
          ${hint ? `aria-describedby="${id}-hint"` : ""}
          data-error="${id}-err"
        >
        <span class="input-suffix" aria-hidden="true">%</span>
      </div>
      <div id="${id}-err" class="error-msg">${err}</div>
    </div>
  `;
}

function numberField({ id, name, label, hint, value, min = 0, max = 1000, step = "1", suffix = "", lang = "es" }) {
  const err =
    lang === "en"
      ? `Error: enter a valid value between ${min} and ${max}.`
      : `Error: ingresa un valor válido entre ${min} y ${max}.`;
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      ${hint ? `<span id="${id}-hint" class="field-hint">${hint}</span>` : ""}
      <div class="input-wrap">
        <input
          type="number"
          id="${id}"
          name="${name}"
          ${suffix ? 'class="has-suffix"' : ""}
          value="${value}"
          min="${min}"
          max="${max}"
          step="${step}"
          required
          ${hint ? `aria-describedby="${id}-hint"` : ""}
          data-error="${id}-err"
        >
        ${suffix ? `<span class="input-suffix" aria-hidden="true">${suffix}</span>` : ""}
      </div>
      <div id="${id}-err" class="error-msg">${err}</div>
    </div>
  `;
}

export function renderCalculatorFormFields(slug, lang = "es") {
  const en = lang === "en";

  switch (slug) {
    case "interes-compuesto":
      return `
        ${moneyField({ id: "ci-principal", name: "initialPrincipal", label: en ? "Initial investment" : "Capital inicial", hint: en ? "Starting principal today" : "Monto con el que empiezas hoy", value: 5000, lang })}
        ${moneyField({ id: "ci-monthly", name: "monthlyContribution", label: en ? "Monthly contribution" : "Aporte mensual recurrente", hint: en ? "Amount added each month" : "Lo que invertirás cada mes", value: 500, lang })}
        <div class="field-row-2">
          ${percentField({ id: "ci-rate", name: "annualRatePercent", label: en ? "Annual return rate" : "Tasa anual (TEA)", value: 8.5, max: 150, lang })}
          ${numberField({ id: "ci-years", name: "years", label: en ? "Time horizon (years)" : "Plazo (años)", value: 15, min: 1, max: 60, suffix: en ? "y" : "a", lang })}
        </div>
        <div class="field-row-2">
          <div class="field">
            <label for="ci-compounding">${en ? "Compounding" : "Frecuencia capitalización"}</label>
            <select id="ci-compounding" name="compoundingPerYear">
              <option value="1" selected>${en ? "Effective Annual (APY)" : "TEA (Efectiva Anual)"}</option>
              <option value="12">${en ? "Nominal Monthly (APR)" : "TNA capitalizable mensual"}</option>
              <option value="4">${en ? "Nominal Quarterly" : "TNA capitalizable trimestral"}</option>
            </select>
          </div>
          ${percentField({ id: "ci-inflation", name: "annualInflationPercent", label: en ? "Est. annual inflation" : "Inflación anual est.", value: en ? 2.8 : 3, max: 100, lang })}
        </div>
      `;

    case "prestamos-hipotecas":
      return `
        ${moneyField({ id: "ln-amount", name: "loanAmount", label: en ? "Loan amount" : "Monto del préstamo", hint: en ? "Total principal borrowed" : "Capital financiado por el banco", value: en ? 250000 : 50000, min: 1, lang })}
        <div class="field-row-2">
          ${percentField({ id: "ln-rate", name: "annualRatePercent", label: en ? "Annual interest rate" : "Tasa anual (TEA/TCEA)", value: en ? 6.5 : 12, max: 150, lang })}
          <div class="field">
            <label for="ln-ratetype">${en ? "Rate convention" : "Tipo de tasa"}</label>
            <select id="ln-ratetype" name="rateType">
              <option value="TEA" ${en ? "" : "selected"}>${en ? "Effective Annual (EAR)" : "TEA (Efectiva)"}</option>
              <option value="TNA" ${en ? "selected" : ""}>${en ? "Nominal APR (US/EU)" : "TNA (Nominal)"}</option>
            </select>
          </div>
        </div>
        ${numberField({ id: "ln-months", name: "months", label: en ? "Loan term (months)" : "Plazo en meses", hint: en ? "e.g., 60 (5y), 180 (15y), 360 (30y)" : "Ej. 36 (3 años), 60 (5 años), 240 (20 años)", value: en ? 360 : 60, min: 1, max: 480, suffix: "m", lang })}
        <hr style="border: 0; border-block-start: 1px solid var(--border); margin-block: 0.25rem;">
        ${moneyField({ id: "ln-extra", name: "extraMonthlyPayment", label: en ? "Extra monthly principal (optional)" : "Prepago extra mensual (opcional)", hint: en ? "Added directly to principal every month" : "Abono adicional directo al capital cada mes", value: 200, lang })}
        <div class="field-row-2">
          ${moneyField({ id: "ln-lump", name: "lumpSumPayment", label: en ? "One-time lump sum" : "Abono único extra", value: 0, lang })}
          ${numberField({ id: "ln-lumpmonth", name: "lumpSumMonth", label: en ? "Applied at month #" : "En el mes N°", value: 12, min: 1, max: 480, lang })}
        </div>
      `;

    case "tarifa-freelance":
      return `
        ${moneyField({ id: "fr-net", name: "desiredNetMonthlyIncome", label: en ? "Target monthly take-home pay" : "Ingreso neto mensual deseado", hint: en ? "Net income after taxes and overhead" : "Lo que quieres llevarte limpio al bolsillo", value: en ? 6000 : 3000, lang })}
        ${moneyField({ id: "fr-exp", name: "monthlyBusinessExpenses", label: en ? "Monthly business overhead" : "Gastos fijos mensuales de operación", hint: en ? "Software, internet, accountant, hardware, insurance" : "Software, internet, contador, equipo, coworking", value: en ? 500 : 300, lang })}
        <div class="field-row-2">
          ${percentField({ id: "fr-tax", name: "taxReservePercent", label: en ? "Tax reserve" : "Reserva impuestos", value: en ? 25 : 12, max: 65, lang })}
          ${percentField({ id: "fr-margin", name: "profitMarginPercent", label: en ? "Business profit buffer" : "Margen reinversión", value: 15, max: 100, lang })}
        </div>
        <div class="field-row-2">
          ${numberField({ id: "fr-hours", name: "workHoursPerWeek", label: en ? "Work hours / week" : "Horas trabajadas/sem", value: 40, min: 5, max: 80, suffix: "h", lang })}
          ${percentField({ id: "fr-billable", name: "billableRatioPercent", label: en ? "Billable utilization" : "% tiempo facturable", value: 65, min: 15, max: 100, lang })}
        </div>
        <div class="field-row-2">
          ${numberField({ id: "fr-vac", name: "vacationWeeksPerYear", label: en ? "Vacation weeks / yr" : "Semanas vacaciones", value: 4, min: 0, max: 20, suffix: en ? "wk" : "sem", lang })}
          ${numberField({ id: "fr-sick", name: "sickAndHolidayDays", label: en ? "Holidays / sick days" : "Feriados / imprevistos", value: 10, min: 0, max: 60, suffix: "d", lang })}
        </div>
      `;

    case "margen-punto-equilibrio":
      return `
        <div class="field-row-2">
          ${moneyField({ id: "mg-cost", name: "unitCost", label: en ? "Unit cost (COGS)" : "Costo unitario", hint: en ? "Product + packaging + fulfillment" : "Compra/producción + empaque", value: en ? 22 : 45, lang })}
          ${moneyField({ id: "mg-price", name: "sellingPrice", label: en ? "Selling price" : "Precio de venta", hint: en ? "Price charged to customer" : "Precio que cobras al cliente", value: en ? 69 : 120, min: 0.01, lang })}
        </div>
        <div class="field-row-2">
          ${percentField({ id: "mg-tax", name: "taxPercent", label: en ? "VAT / Sales tax" : "Impuesto (IGV/IVA)", value: en ? 0 : 18, max: 50, lang })}
          ${percentField({ id: "mg-fee", name: "variableFeePercent", label: en ? "Payment / platform fee" : "Comisión pasarela/mp", value: en ? 3.5 : 4.5, max: 70, lang })}
        </div>
        <label class="checkbox-label">
          <input type="checkbox" id="mg-incl" name="priceIncludesTax" ${en ? "" : "checked"}>
          <span>${en ? "Selling price already includes VAT / Sales tax" : "El precio de venta ya incluye IGV / IVA"}</span>
        </label>
        ${moneyField({ id: "mg-fixed", name: "monthlyFixedCosts", label: en ? "Monthly fixed business costs" : "Costos fijos mensuales del negocio", hint: en ? "SaaS, rent, payroll, base marketing" : "Alquiler, sueldos, software, pauta fija", value: en ? 2500 : 2800, lang })}
      `;

    case "libertad-financiera":
      return `
        ${moneyField({ id: "fi-exp", name: "monthlyExpenses", label: en ? "Target monthly retirement spend" : "Gastos mensuales objetivo al retirarte", hint: en ? "Monthly living expenses in today's dollars" : "Cuánto necesitas cada mes para vivir bien", value: en ? 3500 : 1800, min: 1, lang })}
        ${moneyField({ id: "fi-cur", name: "currentInvested", label: en ? "Current invested portfolio" : "Patrimonio invertido actual", hint: en ? "Index funds, ETFs, retirement accounts" : "ETFs, fondos, acciones, depósitos productivos", value: en ? 50000 : 15000, lang })}
        ${moneyField({ id: "fi-sav", name: "monthlySavings", label: en ? "Monthly investment contribution" : "Aporte mensual para invertir", hint: en ? "Amount invested every month" : "Lo que puedes destinar cada mes a tu cartera", value: en ? 2000 : 800, lang })}
        <div class="field-row-2">
          ${percentField({ id: "fi-ret", name: "expectedRealReturnPercent", label: en ? "Expected real return" : "Retorno real anual", hint: en ? "After inflation" : "Descontando inflación", value: 6, max: 30, lang })}
          ${percentField({ id: "fi-swr", name: "safeWithdrawalRatePercent", label: en ? "Safe withdrawal rate" : "Tasa retiro segura", hint: en ? "Standard rule: 4%" : "Regla estándar: 4%", value: 4, min: 1, max: 10, lang })}
        </div>
      `;

    case "presupuesto-sueldo":
      return `
        ${moneyField({ id: "bg-inc", name: "netMonthlyIncome", label: en ? "Monthly take-home income" : "Ingreso neto mensual", hint: en ? "Net pay deposited after taxes" : "Sueldo o ingreso libre que entra a tu cuenta", value: en ? 4500 : 3500, lang })}
        <div class="field-row-2">
          ${numberField({ id: "bg-hrs", name: "workHoursPerWeek", label: en ? "Work hours / week" : "Horas trabajo / sem", value: en ? 40 : 44, min: 1, max: 90, suffix: "h", lang })}
          ${numberField({ id: "bg-com", name: "commuteHoursPerWeek", label: en ? "Commute hours / week" : "Horas traslado / sem", value: 6, min: 0, max: 40, suffix: "h", lang })}
        </div>
        ${moneyField({ id: "bg-wcost", name: "workRelatedMonthlyCosts", label: en ? "Monthly work-related costs" : "Gastos por ir a trabajar / mes", hint: en ? "Gas, transit, lunches out, work attire" : "Pasajes, gasolina, almuerzos fuera, ropa laboral", value: 350, lang })}
        <div class="field-row-2">
          ${percentField({ id: "bg-needs", name: "needsPercent", label: en ? "% Needs" : "% Necesidades", value: 50, max: 100, lang })}
          ${percentField({ id: "bg-wants", name: "wantsPercent", label: en ? "% Wants" : "% Deseos", value: 30, max: 100, lang })}
        </div>
        ${percentField({ id: "bg-sav", name: "savingsPercent", label: en ? "% Savings & Investing" : "% Ahorro e Inversión", value: 20, max: 100, lang })}
      `;

    default:
      return "";
  }
}
