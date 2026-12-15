export interface BrokeragePlan {
  id: string;
  name: string;
  badge?: string;
  recommended?: boolean;
  description: string;
  priceHeadline: string;
  priceSublabel: string;
  ctaLabel: string;
  ctaHref: string;
  highlights: string[];
}

export interface ComparisonRow {
  category: string;
  feature: string;
  tooltip: string;
  standard: string;
  wealth: string;
  institutional: string;
}

const envRate = (val: string | undefined, fallback: string): string =>
  val && val.trim().length > 0 ? val.trim() : fallback;

export const pricingVerificationNotice =
  "Brokerage, Demat AMC, and transaction schedules align with the active Nuvama Wealth Franchise tariff sheet. Statutory exchange levies, STT, SEBI fees, stamp duty, and GST apply at actuals.";

export const brokeragePlans: BrokeragePlan[] = [
  {
    id: "investor-essential",
    name: "Investor Essential",
    badge: "SELF-DIRECTED & SIPs",
    description:
      "Designed for individuals starting their equity, mutual fund, and IPO investment journey with assisted onboarding.",
    priceHeadline: envRate(process.env.NEXT_PUBLIC_PLAN_ESSENTIAL_RATE, "Standard Tariff"),
    priceSublabel: "Standard Franchise Tariff • Zero hidden platform markups",
    ctaLabel: "Open Demat Account",
    ctaHref: "/open-account",
    highlights: [
      "2-in-1 Demat & Trading onboarding",
      "NSE & BSE Equity Delivery and IPO (UPI/ASBA)",
      "Mutual Funds & SIP portfolio setup",
      "Standard digital ledger & tax statements",
      "Local Three Arrows Legacy servicing desk",
    ],
  },
  {
    id: "wealth-advisory",
    name: "Advisory & Active",
    badge: "WE RECOMMEND",
    recommended: true,
    description:
      "For active investors and families seeking personalised guidance, derivatives hedging, bonds, and quarterly reviews.",
    priceHeadline: envRate(process.env.NEXT_PUBLIC_PLAN_ADVISORY_RATE, "Tailored Advisory"),
    priceSublabel: "Customised Franchise Plan • Advisory & Dealing Desk",
    ctaLabel: "Request Tariff Schedule",
    ctaHref: "/contact?service=Wealth+Management",
    highlights: [
      "Everything in Investor Essential",
      "Dedicated Relationship Advisor & Dealing Desk",
      "Futures & Options + Margin Trading Facility (MTF)",
      "Fixed Income, Corporate FDs & Bond ladder access",
      "Quarterly portfolio health & rebalancing review",
    ],
  },
  {
    id: "private-hni",
    name: "HNI & Family Office",
    badge: "PMS • AIF • PRE-IPO",
    description:
      "Tailored execution and curated multi-asset wealth structuring for high-net-worth families and corporate treasuries.",
    priceHeadline: envRate(process.env.NEXT_PUBLIC_PLAN_HNI_RATE, "CUSTOM"),
    priceSublabel: "Bespoke Fee / Distribution Structure • Priority Desk",
    ctaLabel: "Talk to Wealth Desk",
    ctaHref: "/contact?service=Portfolio+Management+Services+(PMS)",
    highlights: [
      "Custom negotiated brokerage tariff (subject to principal approval)",
      "PMS, Category I/II/III AIF & Unlisted Pre-IPO access",
      "Consolidated multi-account family reporting",
      "Direct institutional bond & treasury desk support",
      "Priority compliance, nomination & succession documentation",
    ],
  },
];

export const brokerageComparisonRows: ComparisonRow[] = [
  {
    category: "Account & Custody",
    feature: "Account Opening Fee",
    tooltip: "One-time onboarding fee for opening a 2-in-1 Demat & Trading account.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_OPENING_STANDARD, "As per Active Offer"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_OPENING_ADVISORY, "As per Active Offer"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_OPENING_HNI, "Custom / Waived"),
  },
  {
    category: "Account & Custody",
    feature: "Demat Annual Maintenance Charge (AMC)",
    tooltip: "Annual depository custody maintenance charge billed per depository schedule.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_AMC_STANDARD, "As per Nuvama Schedule"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_AMC_ADVISORY, "As per Nuvama Schedule"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_AMC_HNI, "Custom AMC"),
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Delivery Brokerage",
    tooltip: "Percentage or flat fee applied on delivery buy/sell equity turnover.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_DELIVERY_STANDARD, "Standard Schedule"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_DELIVERY_ADVISORY, "Volume / Advisory Tier"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_DELIVERY_HNI, "Negotiated"),
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Intraday Brokerage",
    tooltip: "Brokerage applied on squared-off same-day equity positions.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_INTRADAY_STANDARD, "Standard Schedule"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_INTRADAY_ADVISORY, "Volume / Advisory Tier"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_INTRADAY_HNI, "Negotiated"),
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Futures",
    tooltip: "Brokerage charged per crore or per lot on index and stock futures.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_FUTURES_STANDARD, "Standard Schedule"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_FUTURES_ADVISORY, "Advisory Desk Tier"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_FUTURES_HNI, "Negotiated"),
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Options",
    tooltip: "Flat brokerage charged per executed options lot.",
    standard: envRate(process.env.NEXT_PUBLIC_TARIFF_OPTIONS_STANDARD, "Per-Lot Schedule"),
    wealth: envRate(process.env.NEXT_PUBLIC_TARIFF_OPTIONS_ADVISORY, "Per-Lot Advisory Tier"),
    institutional: envRate(process.env.NEXT_PUBLIC_TARIFF_OPTIONS_HNI, "Negotiated"),
  },
  {
    category: "Primary & Managed",
    feature: "IPO Applications (UPI / ASBA)",
    tooltip: "Applying to Mainboard & SME public issues via your Demat account.",
    standard: "Included (Zero portal fee)",
    wealth: "Included + Issue Insights",
    institutional: "Included + HNI / bNII Desk",
  },
  {
    category: "Primary & Managed",
    feature: "Mutual Funds & SIPs",
    tooltip: "Mutual fund distribution facilitated under applicable AMFI guidelines.",
    standard: "Regular Plan (Trail disclosed)",
    wealth: "Goal-Mapped & Rebalanced",
    institutional: "Treasury & Family Allocation",
  },
  {
    category: "Primary & Managed",
    feature: "PMS & AIF Facilitation",
    tooltip: "Minimum ticket sizes apply as per SEBI regulations (₹50L PMS / ₹1Cr AIF).",
    standard: "On Request",
    wealth: "Curated Manager Shortlist",
    institutional: "Full Mandate & Due Diligence",
  },
  {
    category: "Statutory & Exchange Charges",
    feature: "STT, Exchange Txn, SEBI, Stamp Duty & GST",
    tooltip: "Government taxes and exchange/clearing levies passed through at actuals.",
    standard: "At Actuals (Statutory)",
    wealth: "At Actuals (Statutory)",
    institutional: "At Actuals (Statutory)",
  },
];
