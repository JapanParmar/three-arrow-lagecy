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

export const pricingVerificationNotice =
  "Exact brokerage, Demat AMC, and transaction fee schedules must match the active Nuvama Wealth Franchise tariff sheet. Numeric tariff cells below display verification placeholders until confirmed in src/data/pricing.ts.";

export const brokeragePlans: BrokeragePlan[] = [
  {
    id: "investor-essential",
    name: "Investor Essential",
    badge: "SELF-DIRECTED & SIPs",
    description:
      "Designed for individuals starting their equity, mutual fund, and IPO investment journey with assisted onboarding.",
    priceHeadline: "[VERIFY RATE]",
    priceSublabel: "Standard Franchise Tariff • Zero hidden platform markups",
    ctaLabel: "Open Demat Account",
    ctaHref: "/open-account",
    highlights: [
      "2-in-1 Demat & Trading onboarding",
      "NSE & BSE Equity Delivery and IPO (UPI/ASBA)",
      "Mutual Funds & SIP portfolio setup",
      "Standard digital ledger & tax statements",
      "Local Three Arrow Legacy servicing desk",
    ],
  },
  {
    id: "wealth-advisory",
    name: "Advisory & Active",
    badge: "WE RECOMMEND",
    recommended: true,
    description:
      "For active investors and families seeking personalised guidance, derivatives hedging, bonds, and quarterly reviews.",
    priceHeadline: "[VERIFY RATE]",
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
    priceHeadline: "CUSTOM",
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
    standard: "[VERIFY: ₹0 / Tariff]",
    wealth: "[VERIFY: ₹0 / Tariff]",
    institutional: "[VERIFY: Custom]",
  },
  {
    category: "Account & Custody",
    feature: "Demat Annual Maintenance Charge (AMC)",
    tooltip: "Annual depository custody maintenance charge billed per depository schedule.",
    standard: "[VERIFY: 1st Year / Renewal AMC]",
    wealth: "[VERIFY: AMC Schedule]",
    institutional: "[VERIFY: Custom AMC]",
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Delivery Brokerage",
    tooltip: "Percentage or flat fee applied on delivery buy/sell equity turnover.",
    standard: "[VERIFY: % / Flat Rate]",
    wealth: "[VERIFY: % / Flat Rate]",
    institutional: "[VERIFY: Negotiated]",
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Intraday Brokerage",
    tooltip: "Brokerage applied on squared-off same-day equity positions.",
    standard: "[VERIFY: % / Flat Rate]",
    wealth: "[VERIFY: % / Flat Rate]",
    institutional: "[VERIFY: Negotiated]",
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Futures",
    tooltip: "Brokerage charged per crore or per lot on index and stock futures.",
    standard: "[VERIFY: % / Per Lot]",
    wealth: "[VERIFY: % / Per Lot]",
    institutional: "[VERIFY: Negotiated]",
  },
  {
    category: "Equity & Derivatives",
    feature: "Equity Options",
    tooltip: "Flat brokerage charged per executed options lot.",
    standard: "[VERIFY: ₹ / Lot]",
    wealth: "[VERIFY: ₹ / Lot]",
    institutional: "[VERIFY: Negotiated]",
  },
  {
    category: "Primary & Managed",
    feature: "IPO Applications (UPI / ASBA)",
    tooltip: "Applying to Mainboard & SME public issues via your Demat account.",
    standard: "Included (Zero additional portal fee)",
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
