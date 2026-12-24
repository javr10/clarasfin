/**
 * Motor matemático puro de ClarasFin.
 * Compatible con Node.js (pruebas unitarias) y navegador (ES Modules sin dependencias).
 */

export function round2(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function clampNumber(value, min, max, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(Math.max(num, min), max);
}

/**
 * 1. Calculadora de Interés Compuesto e Inversiones (con ajuste opcional por inflación).
 */
export function calculateCompoundInterest({
  initialPrincipal = 5000,
  monthlyContribution = 500,
  annualRatePercent = 8,
  years = 15,
  compoundingPerYear = 12,
  annualInflationPercent = 3
} = {}) {
  const P = clampNumber(initialPrincipal, 0, 1e12, 0);
  const PMT = clampNumber(monthlyContribution, 0, 1e10, 0);
  const r = clampNumber(annualRatePercent, 0, 200, 0) / 100;
  const t = Math.round(clampNumber(years, 1, 80, 1));
  const n = clampNumber(compoundingPerYear, 1, 365, 12);
  const inf = clampNumber(annualInflationPercent, 0, 100, 0) / 100;

  // Tasa efectiva mensual equivalente desde tasa nominal o efectiva anual:
  // Usamos tasa efectiva anual (TEA) estándar en LATAM: i_m = (1 + r)^(1/12) - 1 cuando n=12,
  // o capitalización nominal r/n compuesta n veces al año convertida a factor mensual.
  const effectiveAnnualRate = n === 1 ? r : Math.pow(1 + r / n, n) - 1;
  const monthlyRate = Math.pow(1 + effectiveAnnualRate, 1 / 12) - 1;

  let balance = P;
  let totalContributed = P;
  const schedule = [];

  for (let year = 1; year <= t; year++) {
    let yearInterest = 0;
    let yearContribution = 0;

    for (let month = 1; month <= 12; month++) {
      const interestThisMonth = balance * monthlyRate;
      balance += interestThisMonth + PMT;
      yearInterest += interestThisMonth;
      yearContribution += PMT;
      totalContributed += PMT;
    }

    const totalInterest = balance - totalContributed;
    const realBalance = inf > 0 ? balance / Math.pow(1 + inf, year) : balance;

    schedule.push({
      year,
      totalContributed: round2(totalContributed),
      yearContribution: round2(yearContribution),
      yearInterest: round2(yearInterest),
      totalInterest: round2(totalInterest),
      balance: round2(balance),
      realBalance: round2(realBalance)
    });
  }

  const finalBalance = round2(balance);
  const finalContributed = round2(totalContributed);
  const finalInterest = round2(balance - totalContributed);
  const finalRealBalance = round2(inf > 0 ? balance / Math.pow(1 + inf, t) : balance);
  const interestSharePercent = finalBalance > 0 ? round2((finalInterest / finalBalance) * 100) : 0;

  return {
    finalBalance,
    totalContributed: finalContributed,
    totalInterest: finalInterest,
    realFinalBalance: finalRealBalance,
    effectiveAnnualRatePercent: round2(effectiveAnnualRate * 100),
    interestSharePercent,
    schedule
  };
}

/**
 * 2. Calculadora de Préstamos, Hipotecas y Simulador de Prepago (Sistema Francés).
 */
export function calculateLoanAmortization({
  loanAmount = 50000,
  annualRatePercent = 12,
  months = 60,
  rateType = "TEA", // "TEA" (efectiva anual, común en Perú/LATAM) o "TNA" (nominal anual)
  extraMonthlyPayment = 0,
  lumpSumPayment = 0,
  lumpSumMonth = 12
} = {}) {
  const principal = clampNumber(loanAmount, 1, 1e12, 1000);
  const annualRate = clampNumber(annualRatePercent, 0, 200, 0) / 100;
  const totalMonths = Math.round(clampNumber(months, 1, 600, 12));
  const extraMonthly = clampNumber(extraMonthlyPayment, 0, 1e10, 0);
  const lumpSum = clampNumber(lumpSumPayment, 0, principal, 0);
  const lumpMonth = Math.round(clampNumber(lumpSumMonth, 1, totalMonths, 1));

  const monthlyRate =
    rateType === "TNA"
      ? annualRate / 12
      : Math.pow(1 + annualRate, 1 / 12) - 1;

  const baseMonthlyPayment =
    monthlyRate === 0
      ? principal / totalMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  function runSchedule(applyPrepayments) {
    let balance = principal;
    let totalInterest = 0;
    let totalPaid = 0;
    const rows = [];

    for (let m = 1; m <= totalMonths && balance > 0.005; m++) {
      const interest = balance * monthlyRate;
      let scheduledPrincipal = baseMonthlyPayment - interest;
      if (scheduledPrincipal < 0) scheduledPrincipal = 0;

      let extra = 0;
      if (applyPrepayments) {
        extra += extraMonthly;
        if (lumpSum > 0 && m === lumpMonth) {
          extra += lumpSum;
        }
      }

      let principalPaid = scheduledPrincipal + extra;
      if (principalPaid > balance) {
        principalPaid = balance;
      }

      const payment = interest + principalPaid;
      balance = Math.max(0, balance - principalPaid);
      totalInterest += interest;
      totalPaid += payment;

      rows.push({
        month: m,
        payment: round2(payment),
        interest: round2(interest),
        principalPaid: round2(principalPaid),
        extraPaid: round2(Math.min(extra, principalPaid)),
        balance: round2(balance)
      });
    }

    return {
      monthsUsed: rows.length,
      totalInterest: round2(totalInterest),
      totalPaid: round2(totalPaid),
      rows
    };
  }

  const baseline = runSchedule(false);
  const withPrepayment =
    extraMonthly > 0 || lumpSum > 0 ? runSchedule(true) : baseline;

  const interestSaved = round2(Math.max(0, baseline.totalInterest - withPrepayment.totalInterest));
  const monthsSaved = Math.max(0, baseline.monthsUsed - withPrepayment.monthsUsed);

  // Resumen anual para tablas compactas y gráficos limpios
  const yearlySummary = [];
  for (let i = 0; i < withPrepayment.rows.length; i += 12) {
    const chunk = withPrepayment.rows.slice(i, i + 12);
    const year = Math.floor(i / 12) + 1;
    yearlySummary.push({
      year,
      totalPayment: round2(chunk.reduce((acc, r) => acc + r.payment, 0)),
      interest: round2(chunk.reduce((acc, r) => acc + r.interest, 0)),
      principal: round2(chunk.reduce((acc, r) => acc + r.principalPaid, 0)),
      endBalance: chunk[chunk.length - 1].balance
    });
  }

  return {
    baseMonthlyPayment: round2(baseMonthlyPayment),
    monthlyRatePercent: round2(monthlyRate * 10000) / 100, // 4 decimals in %
    baselineTotalInterest: baseline.totalInterest,
    baselineTotalPaid: baseline.totalPaid,
    baselineMonths: baseline.monthsUsed,
    finalTotalInterest: withPrepayment.totalInterest,
    finalTotalPaid: withPrepayment.totalPaid,
    finalMonths: withPrepayment.monthsUsed,
    interestSaved,
    monthsSaved,
    rows: withPrepayment.rows,
    yearlySummary
  };
}

/**
 * 3. Calculadora de Tarifa Freelance y Trabajo Remoto.
 */
export function calculateFreelanceRate({
  desiredNetMonthlyIncome = 3000,
  monthlyBusinessExpenses = 350,
  taxReservePercent = 15,
  workHoursPerWeek = 40,
  billableRatioPercent = 65,
  vacationWeeksPerYear = 4,
  sickAndHolidayDays = 10,
  profitMarginPercent = 15
} = {}) {
  const netMonthly = clampNumber(desiredNetMonthlyIncome, 0, 1e9, 0);
  const expensesMonthly = clampNumber(monthlyBusinessExpenses, 0, 1e8, 0);
  const taxRate = clampNumber(taxReservePercent, 0, 70, 0) / 100;
  const hoursWeek = clampNumber(workHoursPerWeek, 1, 100, 40);
  const billableRatio = clampNumber(billableRatioPercent, 10, 100, 65) / 100;
  const vacWeeks = clampNumber(vacationWeeksPerYear, 0, 40, 4);
  const extraDaysOff = clampNumber(sickAndHolidayDays, 0, 120, 10);
  const profitMargin = clampNumber(profitMarginPercent, 0, 100, 15) / 100;

  const workingWeeks = Math.max(1, 52 - vacWeeks - extraDaysOff / 5);
  const totalWorkingHoursYear = workingWeeks * hoursWeek;
  const billableHoursYear = Math.max(1, totalWorkingHoursYear * billableRatio);
  const billableHoursMonth = billableHoursYear / 12;

  const annualNetTarget = netMonthly * 12;
  const annualExpenses = expensesMonthly * 12;

  // Para que después de impuestos y gastos quede el ingreso neto deseado:
  // Gross * (1 - taxRate) - annualExpenses = annualNetTarget (simplificación conservadora sobre facturación)
  // O más realista fiscalmente (impuesto sobre utilidad):
  // Utilidad antes de impuestos = annualNetTarget / (1 - taxRate)
  // Facturación mínima anual = Utilidad antes de impuestos + annualExpenses
  const preTaxIncomeNeeded = taxRate < 0.99 ? annualNetTarget / (1 - taxRate) : annualNetTarget;
  const minimumAnnualRevenue = preTaxIncomeNeeded + annualExpenses;
  const recommendedAnnualRevenue = minimumAnnualRevenue * (1 + profitMargin);

  const minimumHourlyRate = round2(minimumAnnualRevenue / billableHoursYear);
  const recommendedHourlyRate = round2(recommendedAnnualRevenue / billableHoursYear);
  const dayRate = round2(recommendedHourlyRate * 8);
  const weeklyRetainer = round2(recommendedHourlyRate * (hoursWeek * billableRatio));
  const monthlyGrossTarget = recommendedAnnualRevenue / 12;
  const estimatedAnnualTax = preTaxIncomeNeeded - annualNetTarget;

  return {
    workingWeeks: round2(workingWeeks),
    billableHoursYear: round2(billableHoursYear),
    billableHoursMonth: round2(billableHoursMonth),
    minimumHourlyRate,
    recommendedHourlyRate,
    dayRate,
    weeklyRetainer,
    monthlyGrossTarget: round2(monthlyGrossTarget),
    minimumAnnualRevenue: round2(minimumAnnualRevenue),
    recommendedAnnualRevenue: round2(recommendedAnnualRevenue),
    estimatedMonthlyTax: round2(estimatedAnnualTax / 12),
    annualExpenses: round2(annualExpenses),
    annualNetTarget: round2(annualNetTarget)
  };
}

/**
 * 4. Calculadora de Margen de Ganancia, Markup, IGV/IVA y Punto de Equilibrio.
 */
export function calculateMarginAndBreakEven({
  unitCost = 45,
  sellingPrice = 100,
  variableFeePercent = 5, // comisión pasarela / marketplace
  taxPercent = 18, // IGV/IVA incluido en precio final
  priceIncludesTax = true,
  monthlyFixedCosts = 2500
} = {}) {
  const cost = clampNumber(unitCost, 0, 1e9, 0);
  const price = clampNumber(sellingPrice, 0.01, 1e9, 1);
  const feePct = clampNumber(variableFeePercent, 0, 90, 0) / 100;
  const taxPct = clampNumber(taxPercent, 0, 60, 0) / 100;
  const fixedCosts = clampNumber(monthlyFixedCosts, 0, 1e10, 0);

  const priceBeforeTax = priceIncludesTax ? price / (1 + taxPct) : price;
  const finalCustomerPrice = priceIncludesTax ? price : price * (1 + taxPct);
  const taxAmount = finalCustomerPrice - priceBeforeTax;

  // La comisión de pasarela normalmente aplica sobre el precio cobrado al cliente
  const feeAmount = finalCustomerPrice * feePct;
  const totalUnitVariableCost = cost + feeAmount;
  const netProfitPerUnit = priceBeforeTax - totalUnitVariableCost;

  const grossMarginPercent = priceBeforeTax > 0 ? (netProfitPerUnit / priceBeforeTax) * 100 : 0;
  const markupPercent = totalUnitVariableCost > 0 ? (netProfitPerUnit / totalUnitVariableCost) * 100 : 0;

  const breakEvenUnits = netProfitPerUnit > 0 ? Math.ceil(fixedCosts / netProfitPerUnit) : null;
  const breakEvenRevenue = breakEvenUnits !== null ? breakEvenUnits * finalCustomerPrice : null;

  // Tabla de escenarios rápidos de margen objetivo (20%, 30%, 40%, 50%, 60%)
  const scenarios = [20, 30, 40, 50, 60].map((targetMargin) => {
    const m = targetMargin / 100;
    // priceBeforeTax * (1 - m) - finalCustomerPrice * feePct = cost
    // Como finalCustomerPrice = priceBeforeTax * (1 + taxPct):
    // priceBeforeTax * (1 - m - (1 + taxPct)*feePct) = cost
    const denom = 1 - m - (1 + taxPct) * feePct;
    if (denom <= 0.01) {
      return { targetMargin, suggestedFinalPrice: null, profitPerUnit: null, unitsForBreakEven: null };
    }
    const netPrice = cost / denom;
    const customerPrice = netPrice * (1 + taxPct);
    const profit = netPrice - cost - customerPrice * feePct;
    return {
      targetMargin,
      suggestedFinalPrice: round2(customerPrice),
      profitPerUnit: round2(profit),
      unitsForBreakEven: profit > 0 ? Math.ceil(fixedCosts / profit) : null
    };
  });

  return {
    priceBeforeTax: round2(priceBeforeTax),
    finalCustomerPrice: round2(finalCustomerPrice),
    taxAmount: round2(taxAmount),
    feeAmount: round2(feeAmount),
    totalUnitVariableCost: round2(totalUnitVariableCost),
    netProfitPerUnit: round2(netProfitPerUnit),
    grossMarginPercent: round2(grossMarginPercent),
    markupPercent: round2(markupPercent),
    breakEvenUnits,
    breakEvenRevenue: breakEvenRevenue !== null ? round2(breakEvenRevenue) : null,
    scenarios
  };
}

/**
 * 5. Calculadora de Libertad Financiera (FIRE / Regla del 4%).
 */
export function calculateFireNumber({
  monthlyExpenses = 2000,
  currentInvested = 10000,
  monthlySavings = 800,
  expectedRealReturnPercent = 6,
  safeWithdrawalRatePercent = 4
} = {}) {
  const expenses = clampNumber(monthlyExpenses, 1, 1e9, 1000);
  const current = clampNumber(currentInvested, 0, 1e12, 0);
  const savings = clampNumber(monthlySavings, 0, 1e9, 0);
  const realReturn = clampNumber(expectedRealReturnPercent, 0, 50, 6) / 100;
  const swr = clampNumber(safeWithdrawalRatePercent, 1, 15, 4) / 100;

  const annualExpenses = expenses * 12;
  const fireNumber = annualExpenses / swr;
  const progressPercent = fireNumber > 0 ? Math.min(100, (current / fireNumber) * 100) : 0;
  const monthlyRate = Math.pow(1 + realReturn, 1 / 12) - 1;

  let balance = current;
  let monthsToFire = 0;
  const maxMonths = 12 * 80;
  const timeline = [];

  if (balance < fireNumber && (savings > 0 || (balance > 0 && monthlyRate > 0))) {
    for (let m = 1; m <= maxMonths; m++) {
      balance = balance * (1 + monthlyRate) + savings;
      if (m % 12 === 0 || balance >= fireNumber) {
        const yearNum = round2(m / 12);
        timeline.push({
          year: Math.ceil(m / 12),
          exactYears: yearNum,
          balance: round2(balance),
          target: round2(fireNumber),
          passiveMonthlyIncome: round2((balance * swr) / 12)
        });
      }
      if (balance >= fireNumber) {
        monthsToFire = m;
        break;
      }
    }
  } else if (balance >= fireNumber) {
    monthsToFire = 0;
    timeline.push({
      year: 0,
      exactYears: 0,
      balance: round2(balance),
      target: round2(fireNumber),
      passiveMonthlyIncome: round2((balance * swr) / 12)
    });
  } else {
    monthsToFire = null;
  }

  const reachable = balance >= fireNumber;
  const yearsToFire = reachable ? round2(monthsToFire / 12) : null;
  const currentPassiveMonthly = round2((current * swr) / 12);
  const totalIncomeEstimate = expenses + savings;
  const savingsRatePercent = totalIncomeEstimate > 0 ? round2((savings / totalIncomeEstimate) * 100) : 0;

  return {
    fireNumber: round2(fireNumber),
    annualExpenses: round2(annualExpenses),
    progressPercent: round2(progressPercent),
    currentPassiveMonthly,
    savingsRatePercent,
    reachable,
    monthsToFire: reachable ? monthsToFire : null,
    yearsToFire,
    timeline: timeline.slice(0, 40)
  };
}

/**
 * 6. Calculadora de Sueldo Real por Hora y Presupuesto 50/30/20.
 */
export function calculateBudgetAndRealWage({
  netMonthlyIncome = 3500,
  workHoursPerWeek = 44,
  commuteHoursPerWeek = 6,
  workRelatedMonthlyCosts = 300,
  needsPercent = 50,
  wantsPercent = 30,
  savingsPercent = 20
} = {}) {
  const income = clampNumber(netMonthlyIncome, 0, 1e10, 0);
  const workHrs = clampNumber(workHoursPerWeek, 1, 120, 40);
  const commuteHrs = clampNumber(commuteHoursPerWeek, 0, 50, 0);
  const workCosts = clampNumber(workRelatedMonthlyCosts, 0, 1e9, 0);

  // Normalizar porcentajes si no suman 100
  let pNeeds = clampNumber(needsPercent, 0, 100, 50);
  let pWants = clampNumber(wantsPercent, 0, 100, 30);
  let pSavings = clampNumber(savingsPercent, 0, 100, 20);
  const sumPct = pNeeds + pWants + pSavings;
  if (sumPct > 0 && Math.abs(sumPct - 100) > 0.01) {
    pNeeds = (pNeeds / sumPct) * 100;
    pWants = (pWants / sumPct) * 100;
    pSavings = (pSavings / sumPct) * 100;
  }

  const weeksPerMonth = 4.3333;
  const nominalMonthlyHours = workHrs * weeksPerMonth;
  const realMonthlyHours = (workHrs + commuteHrs) * weeksPerMonth;
  const netAfterWorkCosts = Math.max(0, income - workCosts);

  const nominalHourlyWage = nominalMonthlyHours > 0 ? income / nominalMonthlyHours : 0;
  const realHourlyWage = realMonthlyHours > 0 ? netAfterWorkCosts / realMonthlyHours : 0;
  const hiddenCostPercent = nominalHourlyWage > 0 ? ((nominalHourlyWage - realHourlyWage) / nominalHourlyWage) * 100 : 0;

  const needsAmount = income * (pNeeds / 100);
  const wantsAmount = income * (pWants / 100);
  const savingsAmount = income * (pSavings / 100);

  return {
    nominalHourlyWage: round2(nominalHourlyWage),
    realHourlyWage: round2(realHourlyWage),
    realMonthlyHours: round2(realMonthlyHours),
    netAfterWorkCosts: round2(netAfterWorkCosts),
    hiddenCostPercent: round2(Math.max(0, hiddenCostPercent)),
    needsAmount: round2(needsAmount),
    wantsAmount: round2(wantsAmount),
    savingsAmount: round2(savingsAmount),
    annualSavings: round2(savingsAmount * 12),
    emergencyFund3Months: round2(needsAmount * 3),
    emergencyFund6Months: round2(needsAmount * 6),
    emergencyFund12Months: round2(needsAmount * 12),
    normalizedPercents: {
      needs: round2(pNeeds),
      wants: round2(pWants),
      savings: round2(pSavings)
    }
  };
}

/**
 * Utilidad para generar CSV limpio compatible con Excel (con BOM UTF-8).
 */
export function buildCsv(headers, rows) {
  const escapeCell = (val) => {
    const str = String(val ?? "");
    if (/[",\n\r;]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(","))
  ];
  return "\uFEFF" + lines.join("\r\n");
}
