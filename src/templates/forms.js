/**
 * Definición declarativa de formularios accesibles para las 6 calculadoras.
 * Cada campo incluye hints por encima del input, atributos de validación HTML5
 * y mensajes de error vinculados por data-error (siguiendo Modern Web Guidance).
 */

function moneyField({ id, name, label, hint, value, min = 0, max = 1000000000, step = "any" }) {
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      ${hint ? `<span id="${id}-hint" class="field-hint">${hint}</span>` : ""}
      <div class="input-wrap">
        <span class="input-prefix" data-currency-symbol aria-hidden="true">S/</span>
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
      <div id="${id}-err" class="error-msg">Error: ingresa un monto numérico válido mayor o igual a ${min}.</div>
    </div>
  `;
}

function percentField({ id, name, label, hint, value, min = 0, max = 200, step = "0.1" }) {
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
      <div id="${id}-err" class="error-msg">Error: ingresa un porcentaje entre ${min}% y ${max}%.</div>
    </div>
  `;
}

function numberField({ id, name, label, hint, value, min = 0, max = 1000, step = "1", suffix = "" }) {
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
      <div id="${id}-err" class="error-msg">Error: ingresa un valor válido entre ${min} y ${max}.</div>
    </div>
  `;
}

export function renderCalculatorFormFields(slug) {
  switch (slug) {
    case "interes-compuesto":
      return `
        ${moneyField({ id: "ci-principal", name: "initialPrincipal", label: "Capital inicial", hint: "Monto con el que empiezas hoy", value: 5000 })}
        ${moneyField({ id: "ci-monthly", name: "monthlyContribution", label: "Aporte mensual recurrente", hint: "Lo que invertirás cada mes", value: 500 })}
        <div class="field-row-2">
          ${percentField({ id: "ci-rate", name: "annualRatePercent", label: "Tasa anual (TEA)", value: 8.5, max: 150 })}
          ${numberField({ id: "ci-years", name: "years", label: "Plazo (años)", value: 15, min: 1, max: 60, suffix: "a" })}
        </div>
        <div class="field-row-2">
          <div class="field">
            <label for="ci-compounding">Frecuencia capitalización</label>
            <select id="ci-compounding" name="compoundingPerYear">
              <option value="1" selected>TEA (Efectiva Anual)</option>
              <option value="12">TNA capitalizable mensual</option>
              <option value="4">TNA capitalizable trimestral</option>
            </select>
          </div>
          ${percentField({ id: "ci-inflation", name: "annualInflationPercent", label: "Inflación anual est.", value: 3, max: 100 })}
        </div>
      `;

    case "prestamos-hipotecas":
      return `
        ${moneyField({ id: "ln-amount", name: "loanAmount", label: "Monto del préstamo", hint: "Capital financiado por el banco", value: 50000, min: 1 })}
        <div class="field-row-2">
          ${percentField({ id: "ln-rate", name: "annualRatePercent", label: "Tasa anual (TEA/TCEA)", value: 12, max: 150 })}
          <div class="field">
            <label for="ln-ratetype">Tipo de tasa</label>
            <select id="ln-ratetype" name="rateType">
              <option value="TEA" selected>TEA (Efectiva)</option>
              <option value="TNA">TNA (Nominal)</option>
            </select>
          </div>
        </div>
        ${numberField({ id: "ln-months", name: "months", label: "Plazo en meses", hint: "Ej. 36 (3 años), 60 (5 años), 240 (20 años)", value: 60, min: 1, max: 480, suffix: "m" })}
        <hr style="border: 0; border-block-start: 1px solid var(--border); margin-block: 0.25rem;">
        ${moneyField({ id: "ln-extra", name: "extraMonthlyPayment", label: "Prepago extra mensual (opcional)", hint: "Abono adicional directo al capital cada mes", value: 200 })}
        <div class="field-row-2">
          ${moneyField({ id: "ln-lump", name: "lumpSumPayment", label: "Abono único extra", value: 0 })}
          ${numberField({ id: "ln-lumpmonth", name: "lumpSumMonth", label: "En el mes N°", value: 12, min: 1, max: 480 })}
        </div>
      `;

    case "tarifa-freelance":
      return `
        ${moneyField({ id: "fr-net", name: "desiredNetMonthlyIncome", label: "Ingreso neto mensual deseado", hint: "Lo que quieres llevarte limpio al bolsillo", value: 3000 })}
        ${moneyField({ id: "fr-exp", name: "monthlyBusinessExpenses", label: "Gastos fijos mensuales de operación", hint: "Software, internet, contador, equipo, coworking", value: 300 })}
        <div class="field-row-2">
          ${percentField({ id: "fr-tax", name: "taxReservePercent", label: "Reserva impuestos", value: 12, max: 65 })}
          ${percentField({ id: "fr-margin", name: "profitMarginPercent", label: "Margen reinversión", value: 15, max: 100 })}
        </div>
        <div class="field-row-2">
          ${numberField({ id: "fr-hours", name: "workHoursPerWeek", label: "Horas trabajadas/sem", value: 40, min: 5, max: 80, suffix: "h" })}
          ${percentField({ id: "fr-billable", name: "billableRatioPercent", label: "% tiempo facturable", value: 65, min: 15, max: 100 })}
        </div>
        <div class="field-row-2">
          ${numberField({ id: "fr-vac", name: "vacationWeeksPerYear", label: "Semanas vacaciones", value: 4, min: 0, max: 20, suffix: "sem" })}
          ${numberField({ id: "fr-sick", name: "sickAndHolidayDays", label: "Feriados / imprevistos", value: 10, min: 0, max: 60, suffix: "d" })}
        </div>
      `;

    case "margen-punto-equilibrio":
      return `
        <div class="field-row-2">
          ${moneyField({ id: "mg-cost", name: "unitCost", label: "Costo unitario", hint: "Compra/producción + empaque", value: 45 })}
          ${moneyField({ id: "mg-price", name: "sellingPrice", label: "Precio de venta", hint: "Precio que cobras al cliente", value: 120, min: 0.01 })}
        </div>
        <div class="field-row-2">
          ${percentField({ id: "mg-tax", name: "taxPercent", label: "Impuesto (IGV/IVA)", value: 18, max: 50 })}
          ${percentField({ id: "mg-fee", name: "variableFeePercent", label: "Comisión pasarela/mp", value: 4.5, max: 70 })}
        </div>
        <label class="checkbox-label">
          <input type="checkbox" id="mg-incl" name="priceIncludesTax" checked>
          <span>El precio de venta ya incluye IGV / IVA</span>
        </label>
        ${moneyField({ id: "mg-fixed", name: "monthlyFixedCosts", label: "Costos fijos mensuales del negocio", hint: "Alquiler, sueldos, software, pauta fija", value: 2800 })}
      `;

    case "libertad-financiera":
      return `
        ${moneyField({ id: "fi-exp", name: "monthlyExpenses", label: "Gastos mensuales objetivo al retirarte", hint: "Cuánto necesitas cada mes para vivir bien", value: 1800, min: 1 })}
        ${moneyField({ id: "fi-cur", name: "currentInvested", label: "Patrimonio invertido actual", hint: "ETFs, fondos, acciones, depósitos productivos", value: 15000 })}
        ${moneyField({ id: "fi-sav", name: "monthlySavings", label: "Aporte mensual para invertir", hint: "Lo que puedes destinar cada mes a tu cartera", value: 800 })}
        <div class="field-row-2">
          ${percentField({ id: "fi-ret", name: "expectedRealReturnPercent", label: "Retorno real anual", hint: "Descontando inflación", value: 6, max: 30 })}
          ${percentField({ id: "fi-swr", name: "safeWithdrawalRatePercent", label: "Tasa retiro segura", hint: "Regla estándar: 4%", value: 4, min: 1, max: 10 })}
        </div>
      `;

    case "presupuesto-sueldo":
      return `
        ${moneyField({ id: "bg-inc", name: "netMonthlyIncome", label: "Ingreso neto mensual", hint: "Sueldo o ingreso libre que entra a tu cuenta", value: 3500 })}
        <div class="field-row-2">
          ${numberField({ id: "bg-hrs", name: "workHoursPerWeek", label: "Horas trabajo / sem", value: 44, min: 1, max: 90, suffix: "h" })}
          ${numberField({ id: "bg-com", name: "commuteHoursPerWeek", label: "Horas traslado / sem", value: 6, min: 0, max: 40, suffix: "h" })}
        </div>
        ${moneyField({ id: "bg-wcost", name: "workRelatedMonthlyCosts", label: "Gastos por ir a trabajar / mes", hint: "Pasajes, gasolina, almuerzos fuera, ropa laboral", value: 350 })}
        <div class="field-row-2">
          ${percentField({ id: "bg-needs", name: "needsPercent", label: "% Necesidades", value: 50, max: 100 })}
          ${percentField({ id: "bg-wants", name: "wantsPercent", label: "% Deseos", value: 30, max: 100 })}
        </div>
        ${percentField({ id: "bg-sav", name: "savingsPercent", label: "% Ahorro e Inversión", value: 20, max: 100 })}
      `;

    default:
      return "";
  }
}
