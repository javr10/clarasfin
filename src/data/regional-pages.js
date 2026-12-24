/**
 * Páginas SEO programáticas de cola larga por país (Perú, México, Colombia, España, Chile, Argentina).
 * Cada entrada genera una URL estática independiente (/calculadoras/<slug>/) con moneda local
 * preseleccionada, impuestos locales preconfigurados y contenido adaptado para posicionar más rápido en Google.
 */

export const REGIONAL_PAGES = [
  // PERÚ (PEN - IGV 18% - 4ta Categoría 8%)
  {
    slug: "interes-compuesto-peru-soles",
    baseCalculator: "interes-compuesto",
    country: "Perú",
    defaultCurrency: "PEN",
    shortTitle: "Interés Compuesto Perú (S/)",
    title: "Calculadora de Interés Compuesto en Soles y Dólares (Perú)",
    metaTitle: "Calculadora de Interés Compuesto Perú en Soles (TEA e Inflación) | ClarasFin",
    metaDescription: "Simula depósitos a plazo, fondos mutuos y ETFs en Perú con TEA en soles (S/) o dólares, aportes mensuales y descuento por inflación.",
    lead: "Proyecta el crecimiento de tus ahorros o inversiones en Perú usando Tasa Efectiva Anual (TEA) en soles (S/) y comparando tu poder adquisitivo real.",
    initialValues: { initialPrincipal: 10000, monthlyContribution: 500, annualRatePercent: 6.5, years: 15, annualInflationPercent: 3 },
    localNote: "En Perú las entidades reguladas por la SBS cotizan rendimientos en TEA (Tasa Efectiva Anual). Recuerda verificar la cobertura del Fondo de Seguro de Depósitos (FSD) en bancos, cajas y financieras."
  },
  {
    slug: "prestamos-hipotecas-peru-prepago",
    baseCalculator: "prestamos-hipotecas",
    country: "Perú",
    defaultCurrency: "PEN",
    shortTitle: "Préstamos y Prepago Perú",
    title: "Calculadora de Préstamos, Crédito Hipotecario y Prepago en Perú",
    metaTitle: "Calculadora de Préstamos e Hipotecas Perú con Prepago (TEA/TCEA) | ClarasFin",
    metaDescription: "Calcula tu cuota mensual en soles en Perú y simula cuánto ahorras en intereses si prepagas tu préstamo o crédito hipotecario con reducción de plazo.",
    lead: "Calcula tu cuota mensual bajo sistema francés con TEA/TCEA y descubre cuántos años e intereses ahorras al realizar amortizaciones anticipadas de capital.",
    initialValues: { loanAmount: 250000, annualRatePercent: 8.5, months: 240, rateType: "TEA", extraMonthlyPayment: 300, lumpSumPayment: 10000, lumpSumMonth: 12 },
    localNote: "En Perú puedes prepagar créditos en cualquier momento sin penalidad por ley SBS. Solicita expresamente 'reducción de plazo' para maximizar el ahorro total en intereses."
  },
  {
    slug: "margen-ganancia-igv-peru",
    baseCalculator: "margen-punto-equilibrio",
    country: "Perú",
    defaultCurrency: "PEN",
    shortTitle: "Margen e IGV 18% Perú",
    title: "Calculadora de Margen de Ganancia, IGV 18% y Punto de Equilibrio (Perú)",
    metaTitle: "Calculadora de Margen de Ganancia con IGV 18% y Punto de Equilibrio Perú | ClarasFin",
    metaDescription: "Calcula tu ganancia real en soles descontando IGV 18% y comisiones de Culqi, Niubiz, Izipay o MercadoPago, más tu punto de equilibrio mensual.",
    lead: "Fija precios rentables para tu tienda online o negocio en Perú descontando correctamente el IGV (18%), comisiones de pasarela y costos fijos.",
    initialValues: { unitCost: 45, sellingPrice: 118, variableFeePercent: 4.5, taxPercent: 18, priceIncludesTax: true, monthlyFixedCosts: 2800 },
    localNote: "Incluye el IGV del 18% vigente en Perú. Si vendes mediante pasarelas locales (Culqi, Niubiz, Izipay, MercadoPago), la comisión promedio suele oscilar entre 3.5% y 4.8% + IGV sobre el precio final."
  },
  {
    slug: "tarifa-freelance-peru-recibos-honorarios",
    baseCalculator: "tarifa-freelance",
    country: "Perú",
    defaultCurrency: "PEN",
    shortTitle: "Tarifa Freelance Perú",
    title: "Calculadora de Tarifa Freelance y Recibos por Honorarios (Perú)",
    metaTitle: "Calculadora de Tarifa Freelance Perú (4ta Categoría y Remoto USD) | ClarasFin",
    metaDescription: "Calcula cuánto cobrar por hora o proyecto como freelancer en Perú contemplando gastos fijos, vacaciones, horas facturables y reserva de 4ta categoría.",
    lead: "Define tu tarifa mínima y recomendada por hora o proyecto en soles o dólares considerando gastos operativos, vacaciones y reserva tributaria de 4ta categoría.",
    initialValues: { desiredNetMonthlyIncome: 6500, monthlyBusinessExpenses: 650, taxReservePercent: 8, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 15 },
    localNote: "En Perú los Recibos por Honorarios superiores a S/ 1,500 están sujetos a retención del 8% de 4ta categoría salvo que cuentes con Constancia de Suspensión de Retenciones vigente ante SUNAT."
  },

  // MÉXICO (MXN - IVA 16%)
  {
    slug: "interes-compuesto-mexico-cetes",
    baseCalculator: "interes-compuesto",
    country: "México",
    defaultCurrency: "MXN",
    shortTitle: "Interés Compuesto México",
    title: "Calculadora de Interés Compuesto e Inversiones en México (MXN)",
    metaTitle: "Calculadora de Interés Compuesto México (CETES, SOFIPOs, ETFs) | ClarasFin",
    metaDescription: "Simula el crecimiento de tu dinero en pesos mexicanos con aportes mensuales, reinversión compuesta y ajuste por inflación anual.",
    lead: "Proyecta rendimientos compuestos en pesos mexicanos (MX$) comparando escenarios de renta fija (CETES/SOFIPOs) o ETFs globales descontando inflación.",
    initialValues: { initialPrincipal: 25000, monthlyContribution: 3000, annualRatePercent: 9.5, years: 15, annualInflationPercent: 4 },
    localNote: "En México puedes comparar tasas de renta fija (CETES, bonos, SOFIPOs con exención hasta 5 UMAs anuales) frente a portafolios de largo plazo en ETFs diversificados."
  },
  {
    slug: "prestamos-hipotecas-mexico-prepago",
    baseCalculator: "prestamos-hipotecas",
    country: "México",
    defaultCurrency: "MXN",
    shortTitle: "Hipotecas y Prepago México",
    title: "Calculadora de Crédito Hipotecario, Préstamos y Abonos a Capital (México)",
    metaTitle: "Calculadora de Crédito Hipotecario con Abonos a Capital México | ClarasFin",
    metaDescription: "Calcula tu mensualidad en pesos mexicanos y descubre cuánto ahorras en intereses y años al hacer abonos directos a capital en tu hipoteca o préstamo.",
    lead: "Simula tu mensualidad en pesos mexicanos y comprueba el impacto de adelantar pagos a capital con reducción de plazo.",
    initialValues: { loanAmount: 1800000, annualRatePercent: 10.5, months: 240, rateType: "TNA", extraMonthlyPayment: 2500, lumpSumPayment: 50000, lumpSumMonth: 12 },
    localNote: "En México las hipotecas y créditos suelen cotizarse en tasa nominal anual (TNA) y CAT. Usa el CAT si deseas incluir seguros y comisiones en tu simulación."
  },
  {
    slug: "margen-ganancia-iva-mexico",
    baseCalculator: "margen-punto-equilibrio",
    country: "México",
    defaultCurrency: "MXN",
    shortTitle: "Margen e IVA 16% México",
    title: "Calculadora de Margen de Ganancia, IVA 16% y Punto de Equilibrio (México)",
    metaTitle: "Calculadora de Margen de Ganancia con IVA 16% y Punto de Equilibrio México | ClarasFin",
    metaDescription: "Calcula margen neto, markup, IVA 16%, comisiones de MercadoLibre o Stripe y punto de equilibrio mensual para tu negocio en México.",
    lead: "Calcula precios rentables en pesos mexicanos descontando IVA (16%), comisiones de marketplace o pasarela y tus gastos fijos.",
    initialValues: { unitCost: 180, sellingPrice: 499, variableFeePercent: 12, taxPercent: 16, priceIncludesTax: true, monthlyFixedCosts: 15000 },
    localNote: "Preconfigurada con el IVA general del 16% en México. Ajusta la comisión variable según vendas por tienda propia (Stripe/Clip ~3.6%) o marketplace (MercadoLibre/Amazon ~12%–18%)."
  },
  {
    slug: "tarifa-freelance-mexico",
    baseCalculator: "tarifa-freelance",
    country: "México",
    defaultCurrency: "MXN",
    shortTitle: "Tarifa Freelance México",
    title: "Calculadora de Tarifa Freelance por Hora y Proyecto (México)",
    metaTitle: "Calculadora de Tarifa Freelance México (RESICO y Trabajo Remoto) | ClarasFin",
    metaDescription: "Calcula cuánto cobrar como freelancer en México en MXN o USD considerando gastos fijos, impuestos, vacaciones y horas facturables.",
    lead: "Determina tu tarifa mínima y recomendada por hora, día o proyecto en México sin olvidar horas administrativas ni reserva fiscal.",
    initialValues: { desiredNetMonthlyIncome: 38000, monthlyBusinessExpenses: 4500, taxReservePercent: 10, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 15 },
    localNote: "Ajusta el porcentaje de reserva fiscal según tu régimen ante el SAT (por ejemplo RESICO personas físicas tiene tasas de ISR reducidas del 1% al 2.5% sobre ingresos cobrados)."
  },

  // COLOMBIA (COP - IVA 19%)
  {
    slug: "interes-compuesto-colombia-cdt",
    baseCalculator: "interes-compuesto",
    country: "Colombia",
    defaultCurrency: "COP",
    shortTitle: "Interés Compuesto Colombia",
    title: "Calculadora de Interés Compuesto, CDT e Inversiones (Colombia)",
    metaTitle: "Calculadora de Interés Compuesto Colombia (CDT, Fondos, ETFs) | ClarasFin",
    metaDescription: "Simula cuánto crecerá tu dinero en pesos colombianos (COP) con tasa efectiva anual (E.A.), aportes mensuales e inflación.",
    lead: "Proyecta tus ahorros o inversiones en pesos colombianos usando Tasa Efectiva Anual (E.A.) y mide tu poder adquisitivo real.",
    initialValues: { initialPrincipal: 10000000, monthlyContribution: 800000, annualRatePercent: 10, years: 15, annualInflationPercent: 5 },
    localNote: "En Colombia los CDTs y cuentas de alto rendimiento se expresan en Tasa Efectiva Anual (E.A.), directamente compatible con el modo TEA de esta calculadora."
  },
  {
    slug: "margen-ganancia-iva-colombia",
    baseCalculator: "margen-punto-equilibrio",
    country: "Colombia",
    defaultCurrency: "COP",
    shortTitle: "Margen e IVA 19% Colombia",
    title: "Calculadora de Margen de Ganancia, IVA 19% y Punto de Equilibrio (Colombia)",
    metaTitle: "Calculadora de Margen de Ganancia con IVA 19% Colombia | ClarasFin",
    metaDescription: "Calcula tu margen real en pesos colombianos descontando IVA 19%, comisiones de pasarela (Wompi, PayU, MercadoPago) y costos fijos.",
    lead: "Calcula utilidad por unidad y punto de equilibrio mensual para comercios y tiendas online en Colombia con IVA del 19%.",
    initialValues: { unitCost: 45000, sellingPrice: 129000, variableFeePercent: 4.5, taxPercent: 19, priceIncludesTax: true, monthlyFixedCosts: 3500000 },
    localNote: "Configurada con la tarifa general de IVA del 19% en Colombia. Si tu producto es exento o excluido de IVA, cambia el campo impuesto a 0%."
  },
  {
    slug: "prestamos-hipotecas-colombia-abono-capital",
    baseCalculator: "prestamos-hipotecas",
    country: "Colombia",
    defaultCurrency: "COP",
    shortTitle: "Créditos y Abono Capital Colombia",
    title: "Calculadora de Créditos, Vivienda y Abono Extra a Capital (Colombia)",
    metaTitle: "Calculadora de Préstamos y Abono a Capital Colombia (Tasa E.A.) | ClarasFin",
    metaDescription: "Simula tu cuota mensual en pesos colombianos con tasa E.A. y calcula cuántos millones ahorras haciendo abonos extraordinarios a capital.",
    lead: "Calcula tu cuota mensual en COP con tasa Efectiva Anual y simula el ahorro real al hacer abonos a capital con reducción de plazo.",
    initialValues: { loanAmount: 180000000, annualRatePercent: 11.5, months: 180, rateType: "TEA", extraMonthlyPayment: 500000, lumpSumPayment: 10000000, lumpSumMonth: 12 },
    localNote: "En Colombia los créditos de vivienda y libre inversión permiten abonos extraordinarios a capital sin penalidad por prepago."
  },

  // ESPAÑA (EUR - IVA 21%)
  {
    slug: "tarifa-freelance-autonomos-espana",
    baseCalculator: "tarifa-freelance",
    country: "España",
    defaultCurrency: "EUR",
    shortTitle: "Tarifa Autónomos España (€)",
    title: "Calculadora de Tarifa por Hora para Autónomos y Freelancers (España)",
    metaTitle: "Calculadora Tarifa Hora Autónomos España (IRPF y Cuota RETA) | ClarasFin",
    metaDescription: "Calcula cuánto cobrar por hora o proyecto como autónomo en España en euros contemplando cuota RETA, IRPF, gastos fijos y vacaciones.",
    lead: "Calcula tu tarifa mínima y recomendada en euros como autónomo en España integrando cuota mensual, reserva de IRPF y días no facturables.",
    initialValues: { desiredNetMonthlyIncome: 2500, monthlyBusinessExpenses: 450, taxReservePercent: 25, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 12, profitMarginPercent: 15 },
    localNote: "Incluye tu cuota de autónomos (RETA), gestoría y herramientas dentro de 'Gastos fijos mensuales' y estima tu tipo medio de IRPF en 'Reserva impuestos'."
  },
  {
    slug: "margen-ganancia-iva-espana",
    baseCalculator: "margen-punto-equilibrio",
    country: "España",
    defaultCurrency: "EUR",
    shortTitle: "Margen e IVA 21% España",
    title: "Calculadora de Margen Comercial, IVA 21% y Punto de Equilibrio (España)",
    metaTitle: "Calculadora de Margen Comercial con IVA 21% y Umbral de Rentabilidad España | ClarasFin",
    metaDescription: "Calcula margen bruto, markup, IVA 21%, comisiones de Stripe/Redsys y umbral de rentabilidad mensual para tu negocio en España.",
    lead: "Determina tu precio de venta ideal en euros separando el IVA (21%), comisiones de TPV/pasarela y costes fijos mensuales.",
    initialValues: { unitCost: 22, sellingPrice: 65, variableFeePercent: 2.5, taxPercent: 21, priceIncludesTax: true, monthlyFixedCosts: 2200 },
    localNote: "Preconfigurada con el IVA general del 21% en España (puedes ajustarlo a 10% reducido o 4% superreducido según tu producto)."
  },
  {
    slug: "libertad-financiera-espana-regla-4",
    baseCalculator: "libertad-financiera",
    country: "España",
    defaultCurrency: "EUR",
    shortTitle: "Libertad Financiera España (€)",
    title: "Calculadora de Independencia Financiera FIRE y Regla del 4% (España)",
    metaTitle: "Calculadora Libertad Financiera FIRE España en Euros (Regla 4%) | ClarasFin",
    metaDescription: "Calcula cuánto capital invertido en fondos indexados o ETFs necesitas en España para vivir de tus rentas y en cuántos años puedes lograrlo.",
    lead: "Descubre tu capital objetivo de independencia financiera en euros (Regla del 4% o 3.5%) y simula tu progreso año tras año.",
    initialValues: { monthlyExpenses: 1800, currentInvested: 25000, monthlySavings: 900, expectedRealReturnPercent: 5.5, safeWithdrawalRatePercent: 4 },
    localNote: "Recuerda considerar la fiscalidad de plusvalías del ahorro en España al estimar tus gastos mensuales netos objetivo."
  },

  // CHILE & ARGENTINA & DÓLARES LATAM
  {
    slug: "margen-ganancia-iva-chile",
    baseCalculator: "margen-punto-equilibrio",
    country: "Chile",
    defaultCurrency: "CLP",
    shortTitle: "Margen e IVA 19% Chile",
    title: "Calculadora de Margen de Ganancia, IVA 19% y Punto de Equilibrio (Chile)",
    metaTitle: "Calculadora de Margen de Ganancia con IVA 19% y Punto de Equilibrio Chile | ClarasFin",
    metaDescription: "Calcula tu margen real en pesos chilenos (CLP) descontando IVA 19%, comisiones Webpay/MercadoPago y costos fijos mensuales.",
    lead: "Fija precios rentables para tu PyME o e-commerce en Chile descontando correctamente el IVA (19%) y comisiones de cobro.",
    initialValues: { unitCost: 12000, sellingPrice: 34990, variableFeePercent: 3.5, taxPercent: 19, priceIncludesTax: true, monthlyFixedCosts: 1500000 },
    localNote: "Configurada con el IVA vigente del 19% en Chile y formato de pesos chilenos (CLP$)."
  },
  {
    slug: "tarifa-freelance-dolares-latam",
    baseCalculator: "tarifa-freelance",
    country: "LATAM (USD)",
    defaultCurrency: "USD",
    shortTitle: "Tarifa Freelance USD LATAM",
    title: "Calculadora de Tarifa Freelance en Dólares para Clientes Internacionales",
    metaTitle: "Calculadora de Tarifa Freelance en Dólares (USD) para LATAM | ClarasFin",
    metaDescription: "Calcula cuánto cobrar en dólares (USD) por hora, día o retainer mensual trabajando remoto desde Latinoamérica para EE.UU. o Europa.",
    lead: "Calcula tarifas competitivas en dólares (USD) cubriendo tus costos de vida, comisiones de recepción internacional, vacaciones e impuestos locales.",
    initialValues: { desiredNetMonthlyIncome: 3500, monthlyBusinessExpenses: 350, taxReservePercent: 12, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 20 },
    localNote: "Al cotizar a clientes en Estados Unidos o Europa, incluye entre 1.5% y 3% dentro de tus gastos de operación si usas plataformas de cobro internacional o transferencias SWIFT."
  },
  {
    slug: "presupuesto-50-30-20-peru-soles",
    baseCalculator: "presupuesto-sueldo",
    country: "Perú",
    defaultCurrency: "PEN",
    shortTitle: "Presupuesto 50/30/20 Perú",
    title: "Calculadora de Presupuesto 50/30/20 y Sueldo Real por Hora (Perú)",
    metaTitle: "Calculadora Presupuesto 50/30/20 y Fondo de Emergencia Perú (S/) | ClarasFin",
    metaDescription: "Organiza tu sueldo mensual en soles con la regla 50/30/20, calcula tu fondo de emergencia ideal y conoce tu sueldo real por hora.",
    lead: "Distribuye tu ingreso neto mensual en soles, calcula tu colchón de emergencia para 3, 6 y 12 meses y descubre el costo real de tus horas de traslado.",
    initialValues: { netMonthlyIncome: 3500, workHoursPerWeek: 48, commuteHoursPerWeek: 8, workRelatedMonthlyCosts: 380, needsPercent: 50, wantsPercent: 30, savingsPercent: 20 },
    localNote: "La jornada máxima legal en Perú es de 48 horas semanales; si sumas el tráfico diario en ciudades grandes, calcular tu sueldo real por hora te ayuda a evaluar trabajo remoto o mejoras salariales."
  },
  {
    slug: "interes-compuesto-dolares-sp500",
    baseCalculator: "interes-compuesto",
    country: "Global (USD)",
    defaultCurrency: "USD",
    shortTitle: "Interés Compuesto S&P 500 (USD)",
    title: "Calculadora de Interés Compuesto en Dólares (Simulador S&P 500 / ETFs)",
    metaTitle: "Calculadora de Interés Compuesto en Dólares — Simulador S&P 500 | ClarasFin",
    metaDescription: "Simula inversiones periódicas en dólares en ETFs indexados como el S&P 500 con aportes mensuales y ajuste real por inflación en USD.",
    lead: "Proyecta cuánto acumularías invirtiendo mensualmente en dólares a largo plazo y cuánto equivale ese saldo a poder adquisitivo actual.",
    initialValues: { initialPrincipal: 2000, monthlyContribution: 300, annualRatePercent: 9.5, years: 20, annualInflationPercent: 2.8 },
    localNote: "Históricamente el índice S&P 500 ha rendido cerca de 9%–10% nominal anual en USD a plazos de 20+ años (6%–7% real), aunque rendimientos pasados no garantizan resultados futuros."
  }
];
