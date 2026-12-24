/**
 * Catálogo completo en inglés (/en/calculators/<slug>/) para mercado global USD/EUR/GBP.
 * Cada calculadora enlaza vía hreflang con su equivalente en español.
 */

export const CALCULATORS_EN = [
  {
    slug: "compound-interest",
    esSlug: "interes-compuesto",
    engineSlug: "interes-compuesto",
    shortTitle: "Compound Interest",
    category: "Investing",
    defaultCurrency: "USD",
    title: "Compound Interest & Inflation-Adjusted Investment Calculator",
    metaTitle: "Compound Interest Calculator with Monthly Contributions & Inflation | ClarasFin",
    metaDescription:
      "Simulate investment growth with compound interest, monthly deposits, and inflation-adjusted real purchasing power. Free SVG chart, year-by-year table, and CSV export.",
    lead:
      "Project how your investments compound over time and compare your nominal portfolio balance against real inflation-adjusted purchasing power.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    initialValues: { initialPrincipal: 5000, monthlyContribution: 500, annualRatePercent: 8.5, years: 15, annualInflationPercent: 2.8 },
    presets: [
      { label: "High-Yield Savings (4.5%)", values: { initialPrincipal: 10000, monthlyContribution: 400, annualRatePercent: 4.5, years: 10, annualInflationPercent: 2.8 } },
      { label: "S&P 500 Historical (9.5%)", values: { initialPrincipal: 5000, monthlyContribution: 500, annualRatePercent: 9.5, years: 20, annualInflationPercent: 2.8 } },
      { label: "Early Investor (8% · 25y)", values: { initialPrincipal: 2000, monthlyContribution: 300, annualRatePercent: 8, years: 25, annualInflationPercent: 2.8 } }
    ],
    guideHtml: `
      <h2>Why inflation-adjusted compounding matters</h2>
      <p>Compound interest accelerates when your investment returns generate their own returns. However, looking only at nominal numbers over 15–30 years can be misleading because inflation steadily erodes purchasing power. This calculator displays both your <strong>nominal ending balance</strong> and your <strong>real balance in today's dollars</strong>.</p>
      <h3>3 levers that drive long-term wealth</h3>
      <ul>
        <li><strong>Start earlier rather than waiting for larger sums:</strong> consistent monthly investing over 20 years beats investing twice as much for only 8 years.</li>
        <li><strong>Keep fund fees low:</strong> a 1% annual fee drag can quietly erase over 15% of your ending balance across two decades.</li>
        <li><strong>Automate monthly contributions:</strong> dollar-cost averaging removes emotion during market dips.</li>
      </ul>
    `,
    faqs: [
      {
        q: "How is inflation factored into the real balance?",
        a: "We discount each year's ending balance by (1 + annual inflation)^years so you see what your future balance equals in today's purchasing power."
      },
      {
        q: "Can I export the yearly schedule to Excel or Google Sheets?",
        a: "Yes. Click 'Export CSV (Excel)' right below the KPI cards to download a clean UTF-8 spreadsheet file."
      },
      {
        q: "Does this calculator store my financial figures?",
        a: "No. Everything is calculated locally in your browser with zero account sign-up and zero server tracking."
      }
    ]
  },
  {
    slug: "loan-early-payoff",
    esSlug: "prestamos-hipotecas",
    engineSlug: "prestamos-hipotecas",
    shortTitle: "Loan & Early Payoff",
    category: "Loans & Mortgage",
    defaultCurrency: "USD",
    title: "Loan & Mortgage Early Payoff Calculator (Extra Payment Savings)",
    metaTitle: "Loan & Mortgage Early Payoff Calculator — Extra Payment Savings | ClarasFin",
    metaDescription:
      "Calculate your monthly loan payment, full amortization schedule, and exact interest + months saved from extra monthly or lump-sum principal payments.",
    lead:
      "See your fixed monthly payment and discover exactly how much interest and how many months you shave off by adding extra principal payments.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    initialValues: { loanAmount: 250000, annualRatePercent: 6.5, months: 360, rateType: "TNA", extraMonthlyPayment: 200, lumpSumPayment: 0, lumpSumMonth: 12 },
    presets: [
      { label: "30y Mortgage ($300k · 6.5%)", values: { loanAmount: 300000, annualRatePercent: 6.5, months: 360, rateType: "TNA", extraMonthlyPayment: 250, lumpSumPayment: 0, lumpSumMonth: 12 } },
      { label: "Auto Loan ($28k · 7.5% · 5y)", values: { loanAmount: 28000, annualRatePercent: 7.5, months: 60, rateType: "TNA", extraMonthlyPayment: 100, lumpSumPayment: 2000, lumpSumMonth: 12 } },
      { label: "Personal Loan ($15k · 12% · 3y)", values: { loanAmount: 15000, annualRatePercent: 12, months: 36, rateType: "TNA", extraMonthlyPayment: 150, lumpSumPayment: 0, lumpSumMonth: 6 } }
    ],
    guideHtml: `
      <h2>How extra principal payments crush total loan interest</h2>
      <p>In standard amortized loans, early payments go mostly toward interest. Every extra dollar applied directly to <strong>principal</strong> immediately shrinks the remaining balance, preventing future interest from accruing on that amount for the rest of the loan term.</p>
      <h3>Best practices before making extra payments</h3>
      <ul>
        <li><strong>Specify "principal-only":</strong> confirm with your lender that extra payments reduce principal rather than simply advancing your next due date.</li>
        <li><strong>Front-load extra payments:</strong> an extra $5,000 paid in year 1 saves far more interest than $5,000 paid in year 15.</li>
        <li><strong>Check prepayment penalties:</strong> most US residential mortgages and modern personal loans allow penalty-free prepayments, but verify your note first.</li>
      </ul>
    `,
    faqs: [
      {
        q: "Should I pick Nominal (APR/TNA) or Effective (TEA) rate?",
        a: "In the US, UK, Canada, and Europe, mortgages and loans are typically quoted as Nominal APR compounded monthly (select Nominal / TNA). In parts of Latin America, banks quote Effective Annual Rate (TEA)."
      },
      {
        q: "Does this include property taxes and homeowners insurance?",
        a: "This calculates Principal & Interest (P&I). Add your monthly escrow estimate (taxes + insurance) on top to get your total PITI housing payment."
      },
      {
        q: "Can I download the full month-by-month amortization table?",
        a: "Yes — click 'Export CSV (Excel)' to get every single monthly payment, interest split, extra principal payment, and ending balance."
      }
    ]
  },
  {
    slug: "freelance-rate",
    esSlug: "tarifa-freelance",
    engineSlug: "tarifa-freelance",
    shortTitle: "Freelance Rate",
    category: "Freelancing",
    defaultCurrency: "USD",
    title: "Freelance Hourly, Day & Project Rate Calculator for Consultants",
    metaTitle: "Freelance Rate Calculator: Hourly, Day & Project Pricing | ClarasFin",
    metaDescription:
      "Stop undercharging. Calculate your minimum and recommended freelance hourly rate, day rate, and retainer factoring in non-billable hours, taxes, PTO, and overhead.",
    lead:
      "Calculate your true floor rate and recommended hourly, daily, and project pricing after accounting for non-billable admin time, taxes, vacation, and business overhead.",
    productKey: "freelanceOS",
    affiliateKey: "remesas",
    initialValues: { desiredNetMonthlyIncome: 6000, monthlyBusinessExpenses: 500, taxReservePercent: 25, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 15 },
    presets: [
      { label: "US/EU Consultant ($8k/mo net)", values: { desiredNetMonthlyIncome: 8000, monthlyBusinessExpenses: 700, taxReservePercent: 28, workHoursPerWeek: 40, billableRatioPercent: 60, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 20 } },
      { label: "Remote Dev/Designer ($5k/mo)", values: { desiredNetMonthlyIncome: 5000, monthlyBusinessExpenses: 400, taxReservePercent: 20, workHoursPerWeek: 40, billableRatioPercent: 65, vacationWeeksPerYear: 4, sickAndHolidayDays: 10, profitMarginPercent: 15 } },
      { label: "Side Freelancer (15h/wk)", values: { desiredNetMonthlyIncome: 2000, monthlyBusinessExpenses: 150, taxReservePercent: 22, workHoursPerWeek: 15, billableRatioPercent: 70, vacationWeeksPerYear: 3, sickAndHolidayDays: 5, profitMarginPercent: 15 } }
    ],
    guideHtml: `
      <h2>Why dividing your target salary by 2,080 hours makes you undercharge</h2>
      <p>Independent contractors rarely bill 40 hours every single week of the year. Between client acquisition, proposals, invoicing, calls, and learning, <strong>60%–70% billable utilization</strong> is realistic. You also fund your own paid time off, software stack, hardware upgrades, and self-employment taxes.</p>
      <h3>Turn your hourly math into fixed-fee project quotes</h3>
      <ul>
        <li><strong>Never quote below your Minimum Floor Rate:</strong> below that line you earn less than an equivalent salaried job.</li>
        <li><strong>Use Recommended Rate + 20% scope buffer for fixed bids:</strong> reward yourself for efficiency rather than getting penalized for working fast.</li>
      </ul>
    `,
    faqs: [
      {
        q: "What billable percentage should I use?",
        a: "Most solo freelancers average 60%–65% billable hours. If you work on a long-term single-client retainer, you may reach 75%–80%."
      },
      {
        q: "What tax reserve percentage is safe?",
        a: "US freelancers often reserve 25%–30% for federal, state, and self-employment tax; UK/EU contractors typically reserve 20%–35% depending on bracket. Always verify with a local CPA."
      },
      {
        q: "How can I send clean client quotes without paying monthly SaaS fees?",
        a: "Our Freelance OS Pro kit includes a 100% offline HTML Invoice & Quote PDF Generator that runs directly in your browser with your logo and tax presets."
      }
    ]
  },
  {
    slug: "profit-margin-breakeven",
    esSlug: "margen-punto-equilibrio",
    engineSlug: "margen-punto-equilibrio",
    shortTitle: "Margin & Break-Even",
    category: "E-commerce & Business",
    defaultCurrency: "USD",
    title: "Profit Margin, Markup, Payment Fee & Break-Even Calculator",
    metaTitle: "Profit Margin, Markup, Stripe/PayPal Fee & Break-Even Calculator | ClarasFin",
    metaDescription:
      "Calculate true gross profit margin vs. markup after VAT/Sales Tax and Stripe, PayPal, or Shopify fees, plus monthly break-even units and target-margin pricing.",
    lead:
      "Price physical or digital products profitably by factoring in product cost, VAT/sales tax, payment processor fees, and monthly fixed overhead.",
    productKey: "freelanceOS",
    affiliateKey: "ecommerce",
    initialValues: { unitCost: 22, sellingPrice: 69, variableFeePercent: 3.5, taxPercent: 0, priceIncludesTax: false, monthlyFixedCosts: 2500 },
    presets: [
      { label: "Shopify DTC (3.5% fee · 0% VAT)", values: { unitCost: 22, sellingPrice: 69, variableFeePercent: 3.5, taxPercent: 0, priceIncludesTax: false, monthlyFixedCosts: 2500 } },
      { label: "EU/UK Store (20% VAT incl.)", values: { unitCost: 25, sellingPrice: 79, variableFeePercent: 2.9, taxPercent: 20, priceIncludesTax: true, monthlyFixedCosts: 2200 } },
      { label: "Digital Product ($19 · 5% Payhip)", values: { unitCost: 0.5, sellingPrice: 19, variableFeePercent: 8.5, taxPercent: 0, priceIncludesTax: true, monthlyFixedCosts: 20 } }
    ],
    guideHtml: `
      <h2>Gross Margin vs. Markup — avoid the classic pricing trap</h2>
      <p>If an item costs $50 and sells for $100 (pre-tax, no fees), your <strong>markup</strong> is 100% ($50/$50), but your <strong>gross margin</strong> is 50% ($50/$100). Mixing them up leads store owners to underprice products and run out of cash once ad spend and Stripe/PayPal fees hit.</p>
      <h3>Understanding monthly break-even units</h3>
      <p>Your break-even point is the exact number of units you must sell every month so your net unit contribution covers 100% of your fixed overhead (software, rent, contractors, base marketing). Every unit sold past break-even becomes pure operating profit.</p>
    `,
    faqs: [
      {
        q: "Why are payment gateway fees applied to the tax-inclusive price?",
        a: "Processors like Stripe, PayPal, and Shopify Payments charge their percentage on the gross checkout amount charged to the customer's card, including VAT or sales tax."
      },
      {
        q: "What is a healthy margin for e-commerce vs. digital products?",
        a: "Physical DTC brands usually target 50%–70% gross margin to leave room for acquisition costs; digital templates and SaaS often achieve 85%–95%."
      }
    ]
  },
  {
    slug: "fire-retirement",
    esSlug: "libertad-financiera",
    engineSlug: "libertad-financiera",
    shortTitle: "FIRE 4% Rule",
    category: "Wealth & FIRE",
    defaultCurrency: "USD",
    title: "Financial Independence (FIRE) & 4% Safe Withdrawal Calculator",
    metaTitle: "FIRE Calculator (4% Rule) — Years to Financial Independence | ClarasFin",
    metaDescription:
      "Calculate your FIRE number (25x annual expenses), passive income progress, savings rate, and exact years to financial independence using the 4% or 3.5% rule.",
    lead:
      "Find your Financial Independence target capital based on the 4% rule, track your current passive income coverage, and see how many years away retirement is.",
    productKey: "bundleCompleto",
    affiliateKey: "inversion",
    initialValues: { monthlyExpenses: 3500, currentInvested: 50000, monthlySavings: 2000, expectedRealReturnPercent: 6, safeWithdrawalRatePercent: 4 },
    presets: [
      { label: "Standard FIRE ($3.5k/mo · 4%)", values: { monthlyExpenses: 3500, currentInvested: 50000, monthlySavings: 2000, expectedRealReturnPercent: 6, safeWithdrawalRatePercent: 4 } },
      { label: "Lean FIRE ($2k/mo · 4%)", values: { monthlyExpenses: 2000, currentInvested: 25000, monthlySavings: 1500, expectedRealReturnPercent: 6.5, safeWithdrawalRatePercent: 4 } },
      { label: "Conservative 3.5% SWR", values: { monthlyExpenses: 4000, currentInvested: 100000, monthlySavings: 2500, expectedRealReturnPercent: 5.5, safeWithdrawalRatePercent: 3.5 } }
    ],
    guideHtml: `
      <h2>The 4% Rule (Trinity Study) explained simply</h2>
      <p>The 4% rule estimates that withdrawing 4% of a diversified stock/bond portfolio in year one — and adjusting for inflation thereafter — has historically sustained a 30-year retirement. That means your <strong>FIRE Number equals 25× your annual expenses</strong>. For 40+ year early retirements, many planners prefer a conservative <strong>3.5%</strong> withdrawal rate (~28.6× expenses).</p>
      <h3>How side income accelerates FIRE dramatically</h3>
      <p>Every $500/month of steady passive or semi-passive side income reduces the investment portfolio you need by <strong>$150,000</strong> at a 4% withdrawal rate.</p>
    `,
    faqs: [
      {
        q: "What real return should I enter?",
        a: "Real return is your expected nominal return minus inflation. A globally diversified equity portfolio has historically averaged ~6%–7% real; a 60/40 balanced portfolio averages ~4%–5% real."
      },
      {
        q: "Does this replace professional financial advice?",
        a: "No. It is an educational planning model. Always consider taxes, healthcare costs, and a separate liquid emergency fund."
      }
    ]
  },
  {
    slug: "real-hourly-wage-budget",
    esSlug: "presupuesto-sueldo",
    engineSlug: "presupuesto-sueldo",
    shortTitle: "50/30/20 & Real Wage",
    category: "Personal Finance",
    defaultCurrency: "USD",
    title: "50/30/20 Budget, Emergency Fund & Real Hourly Wage Calculator",
    metaTitle: "50/30/20 Budget, Emergency Fund & Real Hourly Wage Calculator | ClarasFin",
    metaDescription:
      "Split your take-home pay with the 50/30/20 rule, calculate your 3–12 month emergency fund, and uncover your true hourly wage after commuting time and work costs.",
    lead:
      "Organize your monthly take-home pay instantly, size your emergency fund, and uncover what you really earn per hour after commute time and work expenses.",
    productKey: "finanzasPro",
    affiliateKey: "inversion",
    initialValues: { netMonthlyIncome: 4500, workHoursPerWeek: 40, commuteHoursPerWeek: 6, workRelatedMonthlyCosts: 350, needsPercent: 50, wantsPercent: 30, savingsPercent: 20 },
    presets: [
      { label: "Classic 50 / 30 / 20", values: { netMonthlyIncome: 4500, workHoursPerWeek: 40, commuteHoursPerWeek: 6, workRelatedMonthlyCosts: 350, needsPercent: 50, wantsPercent: 30, savingsPercent: 20 } },
      { label: "High Savings 50 / 15 / 35", values: { netMonthlyIncome: 6000, workHoursPerWeek: 40, commuteHoursPerWeek: 2, workRelatedMonthlyCosts: 150, needsPercent: 50, wantsPercent: 15, savingsPercent: 35 } },
      { label: "Fully Remote (0h commute)", values: { netMonthlyIncome: 4500, workHoursPerWeek: 40, commuteHoursPerWeek: 0, workRelatedMonthlyCosts: 80, needsPercent: 50, wantsPercent: 25, savingsPercent: 25 } }
    ],
    guideHtml: `
      <h2>Why your Real Hourly Wage matters</h2>
      <p>Two jobs paying the exact same salary can deliver radically different financial outcomes. When you include unpaid commute hours plus gas, transit, work clothes, and lunches out, your true hourly compensation often drops by 20%–35%.</p>
      <h3>Simple 50/30/20 breakdown</h3>
      <ul>
        <li><strong>50% Needs:</strong> housing, groceries, utilities, health, insurance, minimum debt payments.</li>
        <li><strong>30% Wants:</strong> dining out, entertainment, travel, non-essential subscriptions.</li>
        <li><strong>20% Savings & Investing:</strong> build a 3–6 month emergency fund first, then invest consistently.</li>
      </ul>
    `,
    faqs: [
      {
        q: "What if my essential needs exceed 50% right now?",
        a: "That is very common in high-cost cities. Adjust the percentages (for example 65/20/15) and automate even 10% savings while working on growing your income."
      },
      {
        q: "Where should I keep my emergency fund?",
        a: "Keep it liquid and safe in an FDIC/NCUA-insured high-yield savings account or money market fund—never in volatile stocks or crypto."
      }
    ]
  }
];
