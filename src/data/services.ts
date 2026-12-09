export type ServiceCategory =
  | "Capital Markets"
  | "Managed Investments"
  | "Fixed Income & Alternates"
  | "Advisory & Legacy";

export interface FinancialService {
  slug: string;
  id: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  iconName:
    | "TrendingUp"
    | "Landmark"
    | "Activity"
    | "PieChart"
    | "Rocket"
    | "Briefcase"
    | "Layers"
    | "ShieldCheck"
    | "Building2"
    | "Sparkles"
    | "Compass"
    | "Target";
  overview: string;
  detailedDescription: string;
  keyFeatures: string[];
  benefits: string[];
  idealFor: string;
  regulatoryNote: string;
}

export const financialServices: FinancialService[] = [
  {
    slug: "equity-stock-trading",
    id: "equity-stock-trading",
    title: "Equity & Stock Trading",
    shortTitle: "Equity & Trading",
    category: "Capital Markets",
    iconName: "TrendingUp",
    overview:
      "Seamless delivery and intraday equity execution across NSE and BSE, backed by institutional-grade research and advisory guidance.",
    detailedDescription:
      "Access listed Indian equities across large-cap, mid-cap, and small-cap segments with fast order routing, real-time portfolio tracking, and research insights powered through our Nuvama Wealth franchise infrastructure.",
    keyFeatures: [
      "Direct access to NSE and BSE cash equity markets",
      "Delivery, intraday, and margin-backed execution workflows",
      "Fundamental and technical research reports for informed decisions",
      "Web, mobile, and relationship-desk assisted order placement",
    ],
    benefits: [
      "Transparent execution paired with human advisory support",
      "Consolidated portfolio P&L, capital gains, and holdings reporting",
      "Structured risk controls and disciplined asset allocation alignment",
    ],
    idealFor: "Long-term equity investors and active market participants seeking research-backed execution.",
    regulatoryNote: "Equity investments are subject to market risks. Facilitated through Nuvama Wealth franchise infrastructure.",
  },
  {
    slug: "demat-accounts",
    id: "demat-accounts",
    title: "Demat Accounts",
    shortTitle: "Demat Accounts",
    category: "Capital Markets",
    iconName: "Landmark",
    overview:
      "Secure electronic custody for shares, ETFs, bonds, sovereign gold bonds, and mutual fund units in one unified Demat account.",
    detailedDescription:
      "Safeguard your securities electronically with streamlined paperless onboarding, CDSL/NSDL depository alignment, e-DIS/DDPI authorisation workflows, and unified holding statements.",
    keyFeatures: [
      "Paperless KYC onboarding for Individual, Joint, and HUF accounts",
      "Unified holding view across equities, bonds, ETFs, and mutual funds",
      "Nomination, pledge/unpledge, and corporate action tracking",
      "Dedicated local servicing desk for KYC & account modifications",
    ],
    benefits: [
      "Eliminates physical certificate risks and settlement delays",
      "Faster IPO, dividend, bonus, and rights credit directly to your account",
      "Single-point servicing through Three Arrow Legacy's advisory team",
    ],
    idealFor: "New and existing investors opening a primary or family Demat & Trading relationship.",
    regulatoryNote: "Depository services are subject to SEBI & depository participant guidelines.",
  },
  {
    slug: "futures-options",
    id: "futures-options",
    title: "Futures & Options",
    shortTitle: "Futures & Options",
    category: "Capital Markets",
    iconName: "Activity",
    overview:
      "Exchange-traded index and stock derivatives for structured hedging, tactical positioning, and risk-defined market strategies.",
    detailedDescription:
      "Execute index and equity futures and options strategies with real-time margin calculators, option-chain analytics, and disciplined risk frameworks designed to protect capital.",
    keyFeatures: [
      "Index and single-stock Futures & Options across NSE",
      "Real-time SPAN + Exposure margin visibility and collateral pledging",
      "Multi-leg strategy execution and payoff monitoring tools",
      "Research-backed hedging concepts for existing equity portfolios",
    ],
    benefits: [
      "Helps hedge downside risk on concentrated equity holdings",
      "Capital-efficient exposure with defined risk parameters when structured prudently",
      "Dedicated dealing desk support during market hours",
    ],
    idealFor: "Experienced traders and investors using derivatives for hedging or tactical strategies.",
    regulatoryNote:
      "Derivatives trading carries high risk. As per SEBI study disclosures, the majority of individual F&O traders incur net losses; trade with strict risk discipline.",
  },
  {
    slug: "mutual-funds-sips",
    id: "mutual-funds-sips",
    title: "Mutual Funds & SIPs",
    shortTitle: "Mutual Funds",
    category: "Managed Investments",
    iconName: "PieChart",
    overview:
      "Goal-aligned mutual fund portfolios and Systematic Investment Plans (SIPs) across equity, hybrid, and debt categories.",
    detailedDescription:
      "Build disciplined long-term wealth through curated mutual fund schemes tailored to your horizon, tax bracket, and risk profile—monitored periodically for style drift and asset-class rebalancing.",
    keyFeatures: [
      "Curated basket across Equity, Debt, Hybrid, Index, and ELSS funds",
      "Automated SIP, STP (Systematic Transfer), and SWP (Withdrawal) setup",
      "Portfolio overlap audit and periodic rebalancing reviews",
      "Consolidated capital gains and XIRR performance reporting",
    ],
    benefits: [
      "Instills rupee-cost averaging and compounding discipline",
      "Access to diversified fund houses through a single advisory relationship",
      "Goal-linked tracking for retirement, education, and liquidity reserves",
    ],
    idealFor: "Salaried professionals, families, and business owners building goal-based wealth.",
    regulatoryNote: "Mutual Fund investments are subject to market risks; read all scheme-related documents carefully.",
  },
  {
    slug: "ipo-investments",
    id: "ipo-investments",
    title: "IPO Investments",
    shortTitle: "IPO",
    category: "Capital Markets",
    iconName: "Rocket",
    overview:
      "Timely access to Mainboard and SME Initial Public Offerings with ASBA/UPI application support and research insights.",
    detailedDescription:
      "Track upcoming public issues, review red-herring prospectus highlights, and submit IPO bids smoothly via UPI or ASBA linked directly to your Three Arrow Legacy Demat relationship.",
    keyFeatures: [
      "Coverage of Open, Upcoming, and Recently Closed Mainboard & SME IPOs",
      "Seamless UPI / ASBA mandate workflow and bid tracking",
      "Issue highlights covering price band, lot size, and business fundamentals",
      "Retail, HNI (sNII/bNII), and shareholder category guidance",
    ],
    benefits: [
      "Zero missed issue windows with proactive IPO calendar alerts",
      "Direct Demat credit upon allotment and instant listing-day readiness",
      "Clear guidance on post-listing hold vs. exit discipline",
    ],
    idealFor: "Retail and HNI investors participating in primary capital market issuances.",
    regulatoryNote: "IPO allotment is subject to exchange lottery/proportionate allotment rules and market risks.",
  },
  {
    slug: "pms",
    id: "pms",
    title: "Portfolio Management Services (PMS)",
    shortTitle: "PMS",
    category: "Managed Investments",
    iconName: "Briefcase",
    overview:
      "Concentrated, actively managed equity and multi-asset portfolios tailored for High Net Worth Individuals.",
    detailedDescription:
      "Partner with established SEBI-registered Portfolio Managers to access high-conviction, benchmark-agnostic strategies held directly in your own Demat account with full holding transparency.",
    keyFeatures: [
      "Access to vetted discretionary and non-discretionary PMS strategies",
      "Direct security ownership in your individual Demat account",
      "Detailed fund manager commentary, attribution, and risk analytics",
      "Due diligence on investment philosophy, drawdown history, and fee structure",
    ],
    benefits: [
      "Higher portfolio concentration and flexibility compared to retail mutual funds",
      "Transparent stock-level holdings and tax reporting",
      "Independent manager selection and ongoing monitoring by Three Arrow Legacy",
    ],
    idealFor: "HNIs and family offices meeting the SEBI minimum PMS investment threshold (Rs 50 Lakhs).",
    regulatoryNote: "PMS investments are subject to SEBI PMS Regulations and carry market & concentration risks.",
  },
  {
    slug: "aif",
    id: "aif",
    title: "Alternative Investment Funds (AIFs)",
    shortTitle: "AIF",
    category: "Fixed Income & Alternates",
    iconName: "Layers",
    overview:
      "Sophisticated Category I, II, and III alternative strategies spanning private equity, private credit, and long-short funds.",
    detailedDescription:
      "Diversify beyond traditional public markets through institutional-grade private market, structured credit, venture, and hedge-style strategies suited to experienced investors.",
    keyFeatures: [
      "Curated access across Category I, Category II, and Category III AIFs",
      "Private credit, real estate yield, pre-IPO, and long-short equity mandates",
      "Thorough evaluation of vintage, lock-in, tax pass-through, and hurdle rates",
      "Allocation sizing aligned with overall family liquidity needs",
    ],
    benefits: [
      "Low correlation to public equity indices for stronger portfolio diversification",
      "Access to institutional deal flow and specialised fund managers",
      "Structured evaluation of illiquidity premium vs. risk exposure",
    ],
    idealFor: "Accredited and ultra-high-net-worth investors meeting SEBI minimum AIF commitment norms (Rs 1 Crore).",
    regulatoryNote: "AIFs carry higher illiquidity, lock-in, and strategy risks; meant for eligible investors only.",
  },
  {
    slug: "fixed-income-bonds",
    id: "fixed-income-bonds",
    title: "Fixed Income and Bonds",
    shortTitle: "Bonds",
    category: "Fixed Income & Alternates",
    iconName: "ShieldCheck",
    overview:
      "Predictable cash flows through Government Securities, PSU tax-free bonds, NCDs, and investment-grade corporate bonds.",
    detailedDescription:
      "Stabilise portfolio volatility and generate predictable coupon income through carefully screened sovereign, AAA/AA-rated corporate, and capital-gain (54EC) bond instruments.",
    keyFeatures: [
      "G-Secs, State Development Loans (SDLs), and RBI Floating Rate Bonds",
      "54EC Capital Gain Bonds and listed Non-Convertible Debentures (NCDs)",
      "Yield-to-Maturity (YTM), credit rating, and duration ladder structuring",
      "Direct Demat settlement and coupon calendar tracking",
    ],
    benefits: [
      "Reduces overall portfolio volatility during equity drawdowns",
      "Aligns maturity dates with planned family or business cash outflows",
      "Credit-quality screening helps avoid uncompensated default risk",
    ],
    idealFor: "Retirees, conservative investors, and HNIs seeking steady income and capital preservation.",
    regulatoryNote: "Debt instruments carry interest-rate, credit, and secondary-market liquidity risks.",
  },
  {
    slug: "corporate-fixed-deposits",
    id: "corporate-fixed-deposits",
    title: "Corporate Fixed Deposits",
    shortTitle: "Corporate FDs",
    category: "Fixed Income & Alternates",
    iconName: "Building2",
    overview:
      "Fixed-tenure deposits from leading NBFCs and corporate issuers offering competitive yields across flexible payout frequencies.",
    detailedDescription:
      "Complement bank deposits with high-rated corporate fixed deposits offering cumulative and non-cumulative payout options (monthly, quarterly, annual, or on maturity).",
    keyFeatures: [
      "Screenings prioritised around AAA / AA+ rated established issuers",
      "Flexible tenures typically ranging from 12 to 60 months",
      "Senior citizen additional interest rate benefits where offered by issuer",
      "Paperless onboarding and maturity renewal reminders",
    ],
    benefits: [
      "Predictable fixed returns independent of daily market swings",
      "Customisable interest payout schedules for regular cash flow",
      "Diversification across vetted issuers and maturity buckets",
    ],
    idealFor: "Income-focused investors, senior citizens, and corporate treasury surpluses.",
    regulatoryNote: "Corporate FDs are unsecured fixed-income instruments subject to issuer credit risk and not covered by DICGC bank deposit insurance.",
  },
  {
    slug: "unlisted-shares-pre-ipo",
    id: "unlisted-shares-pre-ipo",
    title: "Unlisted Shares and Pre-IPO Investments",
    shortTitle: "Pre-IPO & Unlisted",
    category: "Fixed Income & Alternates",
    iconName: "Sparkles",
    overview:
      "Facilitated off-market access to select private and pre-IPO companies prior to potential public market listing.",
    detailedDescription:
      "Explore selective pre-IPO and unlisted equity opportunities with transparent Demat-to-Demat settlement, valuation context, and clear articulation of lock-in and liquidity constraints.",
    keyFeatures: [
      "Facilitated Demat-to-Demat off-market transfer settlement",
      "Financial snapshot and peer-benchmarking context before allocation",
      "Clear explanation of SEBI 6-month post-IPO lock-in rules",
      "Allocation discipline capped within overall risk-capital budget",
    ],
    benefits: [
      "Early-stage participation in established private enterprises before listing",
      "Portfolio diversification into sectors underrepresented in listed indices",
      "Guided execution minimizing counterparty settlement friction",
    ],
    idealFor: "Sophisticated investors with high risk tolerance and multi-year illiquidity horizon.",
    regulatoryNote:
      "Unlisted shares carry high valuation, illiquidity, and listing-uncertainty risks; post-IPO lock-in regulations apply.",
  },
  {
    slug: "wealth-management",
    id: "wealth-management",
    title: "Wealth Management",
    shortTitle: "Wealth Management",
    category: "Advisory & Legacy",
    iconName: "Compass",
    overview:
      "Holistic multi-asset wealth structuring for families, entrepreneurs, and professionals focused on compounding and preservation.",
    detailedDescription:
      "Go beyond isolated product transactions. We construct unified family wealth architectures balancing core growth equity, fixed income, alternatives, liquidity reserves, and succession readiness.",
    keyFeatures: [
      "Bespoke asset allocation across equity, debt, alternates, and cash",
      "Consolidated family portfolio aggregation and quarterly review cadence",
      "Tax-aware rebalancing and capital-efficiency structuring",
      "Dedicated relationship partner supported by Nuvama Wealth capabilities",
    ],
    benefits: [
      "Eliminates fragmented investments across disconnected accounts",
      "Disciplined decision-making across bull and bear market cycles",
      "Intergenerational perspective designed to build enduring family legacies",
    ],
    idealFor: "Affluent families, founders, and senior executives seeking a unified wealth partner.",
    regulatoryNote: "Wealth solutions are structured in alignment with applicable SEBI/AMFI regulatory frameworks.",
  },
  {
    slug: "financial-planning",
    id: "financial-planning",
    title: "Financial Planning",
    shortTitle: "Financial Planning",
    category: "Advisory & Legacy",
    iconName: "Target",
    overview:
      "Structured life-goal roadmaps covering cash-flow planning, retirement readiness, education funding, and risk protection.",
    detailedDescription:
      "Translate personal milestones into measurable financial plans with inflation-adjusted corpus projections, contingency buffering, and disciplined periodic progress tracking.",
    keyFeatures: [
      "Goal mapping for retirement, child education, home purchase, and sabbatical",
      "Emergency liquidity sizing and liability-to-asset ratio review",
      "Inflation-adjusted cash flow and corpus sustainability modelling",
      "Annual life-event recalibration as income and priorities evolve",
    ],
    benefits: [
      "Clarity on exact monthly savings and target return requirements",
      "Prevents emotional over-reaction during short-term market volatility",
      "Connects every investment product to a clear, meaningful life outcome",
    ],
    idealFor: "Individuals and young families establishing an intentional, long-term financial roadmap.",
    regulatoryNote: "Financial projections depend on market performance, inflation, and ongoing contribution discipline.",
  },
];

export const primaryNavServices = financialServices.filter((s) =>
  [
    "equity-stock-trading",
    "mutual-funds-sips",
    "ipo-investments",
    "pms",
    "aif",
    "fixed-income-bonds",
    "wealth-management",
  ].includes(s.slug)
);

export function getServiceBySlug(slug: string): FinancialService | undefined {
  return financialServices.find((s) => s.slug === slug);
}
