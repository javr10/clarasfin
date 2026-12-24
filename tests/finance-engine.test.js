import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateCompoundInterest,
  calculateLoanAmortization,
  calculateFreelanceRate,
  calculateMarginAndBreakEven,
  calculateFireNumber,
  calculateBudgetAndRealWage,
  buildCsv
} from "../src/scripts/finance-engine.js";

test("Interés compuesto: capital inicial sin aportes crece exactamente a TEA", () => {
  const res = calculateCompoundInterest({
    initialPrincipal: 10000,
    monthlyContribution: 0,
    annualRatePercent: 10,
    years: 2,
    compoundingPerYear: 1,
    annualInflationPercent: 0
  });
  assert.equal(res.finalBalance, 12100);
  assert.equal(res.totalContributed, 10000);
  assert.equal(res.totalInterest, 2100);
  assert.equal(res.realFinalBalance, 12100);
});

test("Interés compuesto: inflación reduce el poder adquisitivo real correctamente", () => {
  const res = calculateCompoundInterest({
    initialPrincipal: 10000,
    monthlyContribution: 500,
    annualRatePercent: 8,
    years: 10,
    compoundingPerYear: 1,
    annualInflationPercent: 3
  });
  assert.ok(res.finalBalance > res.totalContributed);
  assert.ok(res.realFinalBalance < res.finalBalance);
  assert.equal(res.schedule.length, 10);
});

test("Préstamo francés: cuota con 0% interés y ahorro verificable al prepagar", () => {
  const zeroRate = calculateLoanAmortization({
    loanAmount: 12000,
    annualRatePercent: 0,
    months: 12,
    rateType: "TEA"
  });
  assert.equal(zeroRate.baseMonthlyPayment, 1000);
  assert.equal(zeroRate.finalTotalInterest, 0);

  const withPrepay = calculateLoanAmortization({
    loanAmount: 100000,
    annualRatePercent: 12,
    months: 120,
    rateType: "TEA",
    extraMonthlyPayment: 300,
    lumpSumPayment: 5000,
    lumpSumMonth: 12
  });
  assert.ok(withPrepay.interestSaved > 10000, "Prepagar debe ahorrar intereses significativos");
  assert.ok(withPrepay.monthsSaved > 20, "Prepagar debe recortar varios meses de plazo");
  assert.equal(withPrepay.rows[withPrepay.rows.length - 1].balance, 0);
});

test("Tarifa freelance: tarifa recomendada supera tarifa mínima y cubre gastos e impuestos", () => {
  const res = calculateFreelanceRate({
    desiredNetMonthlyIncome: 3000,
    monthlyBusinessExpenses: 300,
    taxReservePercent: 15,
    workHoursPerWeek: 40,
    billableRatioPercent: 65,
    vacationWeeksPerYear: 4,
    sickAndHolidayDays: 10,
    profitMarginPercent: 15
  });
  assert.ok(res.minimumHourlyRate > 30);
  assert.ok(res.recommendedHourlyRate > res.minimumHourlyRate);
  assert.equal(res.dayRate, Math.round((res.recommendedHourlyRate * 8 + Number.EPSILON) * 100) / 100);
});

test("Margen y Punto de Equilibrio: separa correctamente IGV, comisión, margen y markup", () => {
  const res = calculateMarginAndBreakEven({
    unitCost: 50,
    sellingPrice: 118,
    variableFeePercent: 0,
    taxPercent: 18,
    priceIncludesTax: true,
    monthlyFixedCosts: 2500
  });
  // Precio neto sin IGV = 100, costo = 50 -> utilidad = 50 -> margen 50%, markup 100%, equilibrio = 50 uds
  assert.equal(res.priceBeforeTax, 100);
  assert.equal(res.taxAmount, 18);
  assert.equal(res.netProfitPerUnit, 50);
  assert.equal(res.grossMarginPercent, 50);
  assert.equal(res.markupPercent, 100);
  assert.equal(res.breakEvenUnits, 50);
});

test("Libertad Financiera FIRE: regla del 4% calcula exactamente 25x gastos anuales", () => {
  const res = calculateFireNumber({
    monthlyExpenses: 2000,
    currentInvested: 60000,
    monthlySavings: 1500,
    expectedRealReturnPercent: 6,
    safeWithdrawalRatePercent: 4
  });
  assert.equal(res.fireNumber, 600000);
  assert.equal(res.progressPercent, 10);
  assert.equal(res.reachable, true);
  assert.ok(res.yearsToFire > 10 && res.yearsToFire < 25);
});

test("Presupuesto 50/30/20 y sueldo real: descuenta traslados y normaliza porcentajes", () => {
  const res = calculateBudgetAndRealWage({
    netMonthlyIncome: 4000,
    workHoursPerWeek: 40,
    commuteHoursPerWeek: 10,
    workRelatedMonthlyCosts: 400,
    needsPercent: 50,
    wantsPercent: 30,
    savingsPercent: 20
  });
  assert.equal(res.needsAmount, 2000);
  assert.equal(res.wantsAmount, 1200);
  assert.equal(res.savingsAmount, 800);
  assert.equal(res.emergencyFund6Months, 12000);
  assert.ok(res.realHourlyWage < res.nominalHourlyWage);
});

test("buildCsv genera BOM UTF-8 y escapa comas/comillas correctamente", () => {
  const csv = buildCsv(["Col A", "Col, B"], [['Hola "Mundo"', 123]]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes('"Col, B"'));
  assert.ok(csv.includes('"Hola ""Mundo"""'));
});
