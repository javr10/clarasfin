/**
 * Catálogo completo de las 6 calculadoras SEO de ClarasFin.
 * Cada entrada genera una página estática independiente en /calculadoras/<slug>/index.html
 * con metadatos SEO, JSON-LD (WebApplication + FAQPage), presets, guía educativa y monetización contextual.
 */

export const CALCULATORS = [
  {
    slug: "interes-compuesto",
    shortTitle: "Interés Compuesto",
    category: "Inversiones",
    title: "Calculadora de Interés Compuesto e Inversiones (con Inflación)",
    metaTitle: "Calculadora de Interés Compuesto con Aportes Mensuales e Inflación | ClarasFin",
    metaDescription:
      "Simula el crecimiento de tus inversiones con interés compuesto, aportes mensuales, TEA y ajuste por inflación. Incluye gráfico, tabla anual y exportación a CSV.",
    lead:
      "Proyecta cuánto crecerá tu dinero con aportes periódicos y compara el saldo nominal frente a tu poder adquisitivo real descontando la inflación.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    presets: [
      { label: "Depósito a plazo (5.5%)", values: { initialPrincipal: 10000, monthlyContribution: 300, annualRatePercent: 5.5, years: 10, annualInflationPercent: 3 } },
      { label: "ETF S&P 500 histórico (9.5%)", values: { initialPrincipal: 5000, monthlyContribution: 500, annualRatePercent: 9.5, years: 20, annualInflationPercent: 3 } },
      { label: "Ahorro inicial joven (8%)", values: { initialPrincipal: 1000, monthlyContribution: 250, annualRatePercent: 8, years: 25, annualInflationPercent: 3 } }
    ],
    guideHtml: `
      <h2>¿Cómo funciona el interés compuesto?</h2>
      <p>El interés compuesto ocurre cuando los rendimientos que genera tu inversión se reinvierten y comienzan a generar nuevos rendimientos. A diferencia del interés simple, el crecimiento sigue una curva exponencial donde el <strong>tiempo</strong> y la <strong>constancia de los aportes mensuales</strong> pesan más que empezar con un capital grande.</p>
      <h3>Fórmula aplicada</h3>
      <p>Convertimos la Tasa Efectiva Anual (TEA) o nominal a su tasa equivalente mensual <code>i<sub>m</sub> = (1 + TEA)<sup>1/12</sup> - 1</code> y acumulamos mes a mes tu saldo anterior más los aportes periódicos. Además, descontamos la inflación anual proyectada con <code>Saldo Real = Saldo Nominal / (1 + inflación)<sup>años</sup></code> para que conozcas el verdadero poder de compra futuro.</p>
      <h3>3 reglas prácticas para multiplicar tu capital</h3>
      <ul>
        <li><strong>Empieza antes, aunque sea con poco:</strong> aportar S/ 300 o $100 al mes durante 20 años supera ampliamente a aportar el doble solo durante 8 años.</li>
        <li><strong>Vigila comisiones e impuestos:</strong> una diferencia de 1.5% anual en comisiones de fondos puede reducir más del 20% de tu capital final en plazos largos.</li>
        <li><strong>Compara siempre tasa real:</strong> si un instrumento rinde 6% anual y la inflación es 3%, tu crecimiento real del poder adquisitivo es cercano al 2.9% anual.</li>
      </ul>
    `,
    faqs: [
      {
        q: "¿Qué diferencia hay entre TEA y TNA en depósitos o fondos?",
        a: "La TEA (Tasa Efectiva Anual) ya incorpora el efecto de la capitalización durante el año y es el estándar para comparar productos financieros en Perú y buena parte de Latinoamérica. La TNA (Tasa Nominal Anual) no incluye la capitalización; cuando se capitaliza mensualmente, produce una TEA ligeramente superior."
      },
      {
        q: "¿Por qué es importante incluir la inflación en el cálculo?",
        a: "Porque 100,000 unidades monetarias dentro de 20 años no comprarán lo mismo que hoy. El valor ajustado por inflación te muestra a precios actuales cuánto equivaldrá realmente tu inversión."
      },
      {
        q: "¿Puedo exportar la tabla de crecimiento año por año?",
        a: "Sí. Haz clic en 'Exportar CSV' debajo de los resultados para descargar la proyección completa y abrirla directamente en Microsoft Excel o Google Sheets."
      },
      {
        q: "¿Esta calculadora sirve para soles, dólares, pesos y euros?",
        a: "Sí. La matemática del interés compuesto es universal; puedes cambiar el símbolo de moneda en la barra superior (S/, $, MX$, COP$, €, CLP$, AR$) y todas las cifras se formatearán al instante."
      }
    ]
  },
  {
    slug: "prestamos-hipotecas",
    shortTitle: "Préstamos y Prepago",
    category: "Créditos",
    title: "Calculadora de Préstamos, Hipotecas y Ahorro por Prepago",
    metaTitle: "Calculadora de Préstamos e Hipotecas con Simulador de Prepago | ClarasFin",
    metaDescription:
      "Calcula tu cuota mensual bajo sistema francés, tabla de amortización y descubre exactamente cuánto ahorras en intereses y meses si haces pagos anticipados.",
    lead:
      "Calcula tu cuota fija mensual (sistema francés) y simula cuánto dinero en intereses y cuántos meses puedes recortar adelantando capital.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    presets: [
      { label: "Préstamo personal (18% TEA · 3 años)", values: { loanAmount: 25000, annualRatePercent: 18, months: 36, rateType: "TEA", extraMonthlyPayment: 200, lumpSumPayment: 0, lumpSumMonth: 12 } },
      { label: "Crédito hipotecario (8.5% TEA · 20 años)", values: { loanAmount: 250000, annualRatePercent: 8.5, months: 240, rateType: "TEA", extraMonthlyPayment: 300, lumpSumPayment: 10000, lumpSumMonth: 24 } },
      { label: "Crédito vehicular (12% TEA · 5 años)", values: { loanAmount: 60000, annualRatePercent: 12, months: 60, rateType: "TEA", extraMonthlyPayment: 0, lumpSumPayment: 5000, lumpSumMonth: 12 } }
    ],
    guideHtml: `
      <h2>El poder oculto del prepago de capital</h2>
      <p>En el sistema de amortización francés (el más usado en préstamos personales, vehiculares e hipotecarios), las cuotas son fijas, pero durante los primeros años la mayor parte de tu pago se va en <strong>intereses</strong> y muy poco a reducir el capital.</p>
      <p>Cuando realizas un <strong>prepago o amortización anticipada con reducción de plazo</strong>, el 100% de ese abono extraordinario reduce directamente tu capital pendiente, eliminando intereses compuestos futuros que el banco ya no podrá cobrarte.</p>
      <h3>Consejos antes de firmar o prepagar un crédito</h3>
      <ul>
        <li><strong>Pregunta siempre por la TCEA / CAT:</strong> además de la TEA, los bancos cobran seguro de desgravamen, seguro del inmueble y portes. Puedes ingresar la TCEA en el campo de tasa para obtener una cuota muy cercana a la real.</li>
        <li><strong>Elige reducción de plazo sobre reducción de cuota:</strong> salvo que necesites liquidez urgente cada mes, reducir el plazo ahorra drásticamente más intereses totales.</li>
        <li><strong>Prepagar al inicio rinde más:</strong> un abono extra en el mes 12 ahorra muchos más intereses que el mismo monto en el mes 120.</li>
      </ul>
    `,
    faqs: [
      {
        q: "¿Debo elegir TEA o TNA para mi préstamo?",
        a: "En Perú, Colombia y varios países de Latinoamérica los bancos cotizan en TEA (Tasa Efectiva Anual). En México, España o Estados Unidos suele expresarse como tasa nominal anual (TNA / TIN). Puedes alternar ambos modos en la calculadora."
      },
      {
        q: "¿Por qué mi cuota bancaria puede variar ligeramente frente a esta simulación?",
        a: "Esta herramienta calcula la cuota financiera pura (capital + intereses). Los bancos suelen sumar seguro de desgravamen, seguros del bien y comisiones de envío. Ingresar la TCEA (o CAT) en lugar de la TEA aproxima mejor el costo real."
      },
      {
        q: "¿Qué conviene más al prepagar: bajar cuota o reducir plazo?",
        a: "Matemáticamente, reducir el plazo genera el mayor ahorro total de intereses porque extingues la deuda antes. Reducir la cuota solo conviene si buscas aliviar tu flujo de caja mensual."
      },
      {
        q: "¿Puedo descargar la tabla de amortización mes a mes?",
        a: "Sí, el botón 'Exportar CSV' descarga todas las cuotas mensuales detalladas (pago, capital, interés, prepago y saldo pendiente) listas para Excel o Google Sheets."
      }
    ]
  },
  {
    slug: "tarifa-freelance",
    shortTitle: "Tarifa Freelance",
    category: "Freelance",
    title: "Calculadora de Tarifa Freelance por Hora, Día y Proyecto",
    metaTitle: "Calculadora de Tarifa Freelance: Cuánto Cobrar por Hora y Proyecto | ClarasFin",
    metaDescription:
      "Calcula tu tarifa mínima y recomendada como freelancer considerando gastos fijos, impuestos, vacaciones y horas no facturables. Ideal para trabajo remoto en LATAM.",
    lead:
      "Deja de cobrar a ojo. Calcula exactamente cuánto debes cobrar por hora, día o paquete mensual para lograr tu meta de ingreso neto sin descapitalizarte.",
    productKey: "freelanceOS",
    affiliateKey: "remesas",
    presets: [
      { label: "Dev / Diseñador remoto ($3,000/mes)", values: { desiredNetMonthlyIncome: 3000, monthlyBusinessExpenses: 250, taxReservePercent: 12, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 15 } },
      { label: "Consultor Senior ($5,500/mes)", values: { desiredNetMonthlyIncome: 5500, monthlyBusinessExpenses: 450, taxReservePercent: 18, workHoursPerWeek: 35, billableRatioPercent: 60, vacationWeeksPerYear: 5, sickAndHolidayDays: 10, profitMarginPercent: 20 } },
      { label: "Freelance Part-time (20h/sem)", values: { desiredNetMonthlyIncome: 1200, monthlyBusinessExpenses: 120, taxReservePercent: 8, workHoursPerWeek: 20, billableRatioPercent: 70, vacationWeeksPerYear: 3, sickAndHolidayDays: 6, profitMarginPercent: 15 } }
    ],
    guideHtml: `
      <h2>El error más caro al fijar tu tarifa freelance</h2>
      <p>Muchos profesionales independientes dividen su sueldo deseado entre 160 horas al mes y fijan ese número como su tarifa por hora. El problema es que <strong>un freelancer nunca factura el 100% de sus horas trabajadas</strong>: entre 25% y 40% del tiempo se va en prospección, cotizaciones, reuniones no pagadas, administración y aprendizaje.</p>
      <p>Además, debes cubrir vacaciones no remuneradas, licencias médicas, equipo, software e impuestos (por ejemplo, en Perú la retención de 4ta categoría es 8% por recibo superior a S/ 1,500 si no cuentas con suspensión de retenciones vigente).</p>
      <h3>Cómo pasar de cobrar por hora a cobrar por valor</h3>
      <ul>
        <li><strong>Usa la Tarifa Mínima como piso no negociable:</strong> por debajo de ese número estás perdiendo dinero frente a un empleo tradicional.</li>
        <li><strong>Cotiza proyectos cerrados usando tu Tarifa Recomendada:</strong> estima las horas reales, añade un 20% de colchón para cambios y entrega un precio fijo basado en entregables.</li>
        <li><strong>Recibe pagos en USD con bajas comisiones:</strong> cobrar a clientes internacionales mediante transferencias bancarias tradicionales puede costarte 4%–6% en tipo de cambio; usa cuentas multimoneda con spread reducido.</li>
      </ul>
    `,
    faqs: [
      {
        q: "¿Qué porcentaje de horas facturables es realista para un freelancer?",
        a: "Para la mayoría de freelancers con clientes propios, entre el 60% y 70% de su jornada es facturable. El 30%–40% restante se destina a conseguir clientes, facturar, responder correos y actualizar habilidades."
      },
      {
        q: "¿Qué porcentaje de impuestos debo reservar?",
        a: "Depende de tu país y régimen fiscal. Como referencia conservadora, en Perú (4ta categoría / MYPE) muchos independientes reservan entre 8% y 15%; en México (RESICO) entre 2% y 10% más IVA; en España (autónomos) entre 20% y 30% según tramo. Consulta siempre con un contador local."
      },
      {
        q: "¿Para qué sirve el margen de ganancia adicional?",
        a: "Tu ingreso neto cubre tu estilo de vida, pero tu negocio freelance también necesita reinvertir en renovar laptop, software, meses lentos sin clientes y crecimiento. Un margen de 15% a 20% construye ese colchón."
      },
      {
        q: "¿Cómo puedo enviar cotizaciones profesionales a mis clientes?",
        a: "En nuestro paquete Freelance OS Pro incluimos un Generador de Cotizaciones y Recibos PDF 100% offline que funciona desde tu navegador sin pagar mensualidades."
      }
    ]
  },
  {
    slug: "margen-punto-equilibrio",
    shortTitle: "Margen y Equilibrio",
    category: "Emprendimiento",
    title: "Calculadora de Margen de Ganancia, Markup, IGV/IVA y Punto de Equilibrio",
    metaTitle: "Calculadora de Margen de Ganancia, Markup, IGV/IVA y Punto de Equilibrio | ClarasFin",
    metaDescription:
      "Calcula margen bruto vs markup, descuenta IGV o IVA y comisiones de pasarela, y obtén tu punto de equilibrio en unidades y ventas mensuales.",
    lead:
      "Fija precios rentables para tu tienda online o negocio físico descontando correctamente impuestos (IGV/IVA), comisiones de pasarela y costos fijos.",
    productKey: "freelanceOS",
    affiliateKey: "ecommerce",
    presets: [
      { label: "E-commerce Perú (IGV 18% + pasarela 4.5%)", values: { unitCost: 45, sellingPrice: 120, variableFeePercent: 4.5, taxPercent: 18, priceIncludesTax: true, monthlyFixedCosts: 2800 } },
      { label: "Tienda México (IVA 16% + marketplace 12%)", values: { unitCost: 180, sellingPrice: 499, variableFeePercent: 12, taxPercent: 16, priceIncludesTax: true, monthlyFixedCosts: 12000 } },
      { label: "Producto Digital (0% costo envío · 10% fee)", values: { unitCost: 1, sellingPrice: 19, variableFeePercent: 10, taxPercent: 0, priceIncludesTax: true, monthlyFixedCosts: 50 } }
    ],
    guideHtml: `
      <h2>Margen vs. Markup: la confusión que quiebra emprendimientos</h2>
      <p>Si compras un producto a 60 y lo vendes a 100 (sin impuestos), tu ganancia es 40. Sin embargo, tu <strong>Markup</strong> sobre el costo es <code>40 / 60 = 66.7%</code>, mientras que tu <strong>Margen Bruto</strong> sobre la venta es <code>40 / 100 = 40%</code>.</p>
      <p>Además, si el precio al público incluye IGV (18% en Perú) o IVA (16% en México, 19% en Colombia/Chile, 21% en España), ese impuesto <strong>no es ingreso tuyo</strong>; tu ganancia real se calcula sobre el precio neto antes de impuestos menos el costo del producto y las comisiones de tarjeta o marketplace.</p>
      <h3>Qué es el Punto de Equilibrio</h3>
      <p>Es el número mínimo de unidades que necesitas vender cada mes para cubrir todos tus costos fijos (alquiler, sueldos, publicidad fija, herramientas) sin ganar ni perder dinero. A partir de la unidad siguiente empiezas a generar utilidad real.</p>
    `,
    faqs: [
      {
        q: "¿Por qué la comisión de pasarela se calcula sobre el precio con impuesto?",
        a: "Porque las pasarelas de pago (Stripe, MercadoPago, Culqi, Niubiz, PayPal) cobran su porcentaje sobre el monto total que paga la tarjeta del cliente, incluyendo el IGV o IVA."
      },
      {
        q: "¿Qué margen bruto se considera saludable en e-commerce?",
        a: "En comercio físico o dropshipping suele oscilar entre 25% y 45%; en marca propia entre 50% y 70%; y en productos digitales o software entre 80% y 95%."
      },
      {
        q: "¿Cómo interpreto la tabla de escenarios de margen objetivo?",
        a: "Te muestra automáticamente a qué precio final deberías vender tu producto para lograr márgenes reales del 20%, 30%, 40%, 50% o 60% ya descontando impuestos y comisiones."
      }
    ]
  },
  {
    slug: "libertad-financiera",
    shortTitle: "Libertad Financiera",
    category: "Patrimonio",
    title: "Calculadora de Libertad Financiera (Regla del 4% / FIRE)",
    metaTitle: "Calculadora de Libertad Financiera y Regla del 4% (FIRE) | ClarasFin",
    metaDescription:
      "Descubre cuánto capital necesitas invertir para vivir de tus rentas pasivas usando la regla del 4%, cuántos años te faltan y el impacto de tu tasa de ahorro.",
    lead:
      "Calcula tu número de independencia financiera (capital necesario para cubrir tus gastos con rentas pasivas) y en cuántos años puedes alcanzarlo.",
    productKey: "bundleCompleto",
    affiliateKey: "inversion",
    presets: [
      { label: "Meta moderada ($1,500/mes gastos)", values: { monthlyExpenses: 1500, currentInvested: 15000, monthlySavings: 700, expectedRealReturnPercent: 6, safeWithdrawalRatePercent: 4 } },
      { label: "Plan acelerado (ahorro alto)", values: { monthlyExpenses: 2000, currentInvested: 35000, monthlySavings: 1800, expectedRealReturnPercent: 6.5, safeWithdrawalRatePercent: 4 } },
      { label: "Retiro conservador (Regla 3.5%)", values: { monthlyExpenses: 2500, currentInvested: 50000, monthlySavings: 1200, expectedRealReturnPercent: 5.5, safeWithdrawalRatePercent: 3.5 } }
    ],
    guideHtml: `
      <h2>¿Qué es la Regla del 4% (Estudio Trinity)?</h2>
      <p>La regla del 4% plantea que, si tienes un portafolio diversificado de inversiones (por ejemplo, ETFs globales de acciones y bonos) y retiras anualmente el <strong>4% de tu patrimonio ajustado por inflación</strong>, tu capital tiene una probabilidad histórica muy alta de sostenerse durante 30 años o más sin agotarse.</p>
      <p>Esto equivale a acumular <strong>25 veces tus gastos anuales</strong> (<code>Número FIRE = Gastos Anuales / 0.04</code>). Para horizontes mayores a 40 años o perfiles más conservadores, muchos inversores usan una tasa de retiro del <strong>3.5%</strong> (28.6 veces gastos anuales).</p>
      <h3>La variable más poderosa: tu tasa de ahorro</h3>
      <p>Incrementar tu tasa de ahorro (ya sea ganando más con ingresos digitales/freelance o reduciendo gastos fijos innecesarios) tiene un doble efecto: <strong>aumenta el dinero que inviertes cada mes</strong> y al mismo tiempo <strong>reduce el tamaño del capital que necesitas</strong> para ser financieramente libre.</p>
    `,
    faqs: [
      {
        q: "¿Qué rendimiento real debo colocar?",
        a: "El rendimiento real es el retorno anual esperado menos la inflación. Históricamente, un portafolio diversificado global en renta variable ha rendido alrededor de 6% a 7% real anual a largo plazo; un portafolio balanceado suele ubicarse entre 4% y 5.5% real."
      },
      {
        q: "¿Puedo alcanzar libertad financiera combinando inversiones y negocios digitales?",
        a: "Sí. Si un activo digital o negocio pasivo genera por ejemplo $600 mensuales constantes, esos $600 se restan directamente de los gastos que necesita cubrir tu portafolio financiero, reduciendo en $180,000 el capital requerido (a tasa 4%)."
      },
      {
        q: "¿La regla del 4% garantiza resultados futuros?",
        a: "No. Es un modelo de planificación basado en datos históricos de mercados financieros. Siempre conviene revisar impuestos locales, diversificación y tener un fondo de emergencia líquido aparte."
      }
    ]
  },
  {
    slug: "presupuesto-sueldo",
    shortTitle: "Presupuesto 50/30/20",
    category: "Finanzas Personales",
    title: "Calculadora de Presupuesto 50/30/20 y Sueldo Real por Hora",
    metaTitle: "Calculadora de Presupuesto 50/30/20, Fondo de Emergencia y Sueldo Real | ClarasFin",
    metaDescription:
      "Distribuye tu sueldo con la regla 50/30/20, calcula tu fondo de emergencia ideal (3, 6 y 12 meses) y descubre tu sueldo real por hora incluyendo traslados.",
    lead:
      "Organiza tu ingreso mensual en segundos, calcula tu fondo de emergencia ideal y descubre cuánto ganas realmente por hora al descontar traslados y gastos laborales.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    presets: [
      { label: "Regla clásica 50 / 30 / 20", values: { netMonthlyIncome: 3500, workHoursPerWeek: 44, commuteHoursPerWeek: 6, workRelatedMonthlyCosts: 350, needsPercent: 50, wantsPercent: 30, savingsPercent: 20 } },
      { label: "Ahorro agresivo 50 / 15 / 35", values: { netMonthlyIncome: 4500, workHoursPerWeek: 40, commuteHoursPerWeek: 2, workRelatedMonthlyCosts: 150, needsPercent: 50, wantsPercent: 15, savingsPercent: 35 } },
      { label: "Trabajo remoto (0h traslado)", values: { netMonthlyIncome: 3500, workHoursPerWeek: 40, commuteHoursPerWeek: 0, workRelatedMonthlyCosts: 100, needsPercent: 50, wantsPercent: 25, savingsPercent: 25 } }
    ],
    guideHtml: `
      <h2>Cómo aplicar la regla 50/30/20 sin complicarte</h2>
      <p>Popularizada por Elizabeth Warren, la regla 50/30/20 divide tu ingreso neto mensual en tres bloques simples para que ahorres de forma automática sin registrar cada moneda:</p>
      <ul>
        <li><strong>50% Necesidades esenciales:</strong> vivienda, alimentación básica, servicios, transporte, salud y cuotas mínimas de deudas.</li>
        <li><strong>30% Deseos y estilo de vida:</strong> restaurantes, entretenimiento, suscripciones, viajes y compras no esenciales.</li>
        <li><strong>20% Ahorro, inversión y pago acelerado de deudas:</strong> primero completa tu fondo de emergencia (3 a 6 meses de necesidades) y luego invierte de forma periódica.</li>
      </ul>
      <h3>Por qué calcular tu Sueldo Real por Hora</h3>
      <p>Dos trabajos que pagan lo mismo pueden tener una diferencia enorme de calidad de vida: si uno requiere 10 horas semanales de tráfico y gastos en transporte/almuerzos fuera de casa, tu ingreso real por cada hora entregada puede caer más de un 25%.</p>
    `,
    faqs: [
      {
        q: "¿Qué hago si mis necesidades superan el 50% de mi ingreso?",
        a: "Es muy común en ciudades con alquileres altos o al inicio de tu carrera. Ajusta los porcentajes en la calculadora (por ejemplo 65/20/15 o 70/20/10) y enfócate en automatizar aunque sea un 10% de ahorro mientras aumentas tus ingresos."
      },
      {
        q: "¿Dónde debería guardar mi fondo de emergencia?",
        a: "En instrumentos líquidos, seguros y disponibles de inmediato (como cuentas de ahorro de alto rendimiento o depósitos a plazo cancelables sin penalidad en entidades supervisadas), nunca en activos volátiles."
      },
      {
        q: "¿Cómo puedo llevar el seguimiento mes a mes?",
        a: "Puedes descargar nuestra Plantilla FinanzasPro 2026 para Excel y Google Sheets, que automatiza la comparativa 50/30/20, deudas y patrimonio neto con gráficos listos."
      }
    ]
  }
];

export const CALCULATOR_MAP = Object.fromEntries(CALCULATORS.map((c) => [c.slug, c]));
