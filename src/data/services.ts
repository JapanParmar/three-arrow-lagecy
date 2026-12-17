export type ServiceCategory =
  | "Capital Markets"
  | "Managed Investments"
  | "Fixed Income & Alternates"
  | "Insurance & Protection"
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
    | "Target"
    | "HeartHandshake"
    | "Clock"
    | "GraduationCap"
    | "HeartPulse"
    | "Car";
  image?: {
    src: string;
    alt: string;
  };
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
    image: {
      src: "/images/service-fd-bonds.jpg",
      alt: "Fixed deposits, high-rated bonds, and scheduled calendar interest payouts illustration",
    },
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
  {
    slug: "physical-to-demat",
    id: "physical-to-demat",
    title: "Physical-to-Demat Share Conversion",
    shortTitle: "Paper to Demat",
    category: "Capital Markets",
    iconName: "ShieldCheck",
    image: {
      src: "/images/service-physical-demat.jpg",
      alt: "Converting physical paper share certificates into secure digital Demat holdings",
    },
    overview:
      "End-to-end dematerialisation of legacy physical paper share certificates, lost-certificate recovery, and IEPF claim assistance.",
    detailedDescription:
      "Unlock stranded family wealth held in old paper share certificates. We guide you through Dematerialisation Request Form (DRF) filing, RTA KYC updates (ISR-1 / ISR-2), name mismatch or transmission formalities, duplicate certificate issuance, and IEPF unclaimed dividend or share recovery directly into your Demat account.",
    keyFeatures: [
      "DRF submission and verification for physical equity & bond certificates",
      "SEBI-mandated RTA KYC (Form ISR-1, ISR-2, SH-13) and signature attestation support",
      "Transmission of inherited paper shares and joint-holder name deletion handling",
      "Duplicate share certificate assistance and IEPF Form-5 claim facilitation",
    ],
    benefits: [
      "Eliminates physical certificate loss, tearing, forgery, and signature-rejection risk",
      "Makes legacy holdings immediately tradable, pledgeable, and consolidated in one Demat view",
      "Recover unpaid dividends and bonus/split entitlements accrued over decades",
    ],
    idealFor:
      "Families holding inherited paper share certificates, NRIs, and long-term investors consolidating old folios.",
    regulatoryNote:
      "Dematerialisation timelines (typically 15–30 days after RTA receipt) depend on issuer/RTA verification under SEBI/CDSL/NSDL guidelines.",
  },
  {
    slug: "term-life-insurance",
    id: "term-life-insurance",
    title: "Life & Term Insurance",
    shortTitle: "Term & Life",
    category: "Insurance & Protection",
    iconName: "HeartHandshake",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Comprehensive family insurance protection covering life, health, child education, and pension",
    },
    overview:
      "Pure income-replacement term plans, whole-life protection, and keyman cover sized scientifically to protect your family's liabilities and goals.",
    detailedDescription:
      "Keep protection pure and transparent. We calculate your Human Life Value (HLV) alongside housing loans, family living expenses, and long-term goals to compare claim-settlement track records, rider options (critical illness, waiver of premium, accidental benefit), and staggered income payout structures.",
    keyFeatures: [
      "Pure Term Life, Increasing Cover, and Limited-Pay / Whole-Life policy structures",
      "Married Women's Property (MWP) Act endorsement guidance for business owners",
      "Critical Illness, Accidental Death, and Waiver of Premium rider evaluation",
      "Nominee documentation audit and dedicated family claim-assistance desk",
    ],
    benefits: [
      "Secures mortgage obligations and household lifestyle against unforeseen loss of income",
      "Keeps insurance protection separate from wealth creation for higher capital efficiency",
      "Eligible for applicable tax deductions under prevailing Income Tax Act provisions",
    ],
    idealFor:
      "Primary earners, young parents, business owners with debt obligations, and HNIs planning estate liquidity.",
    regulatoryNote:
      "Insurance is the subject matter of solicitation. Policy benefits, exclusions, and tax treatment are subject to insurer terms and prevailing tax laws.",
  },
  {
    slug: "health-insurance",
    id: "health-insurance",
    title: "Health & Critical Illness Insurance",
    shortTitle: "Health Insurance",
    category: "Insurance & Protection",
    iconName: "HeartPulse",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Comprehensive family insurance protection covering life, health, child education, and pension",
    },
    overview:
      "Comprehensive individual, family floater, senior citizen, and super top-up health cover to shield long-term wealth from medical inflation.",
    detailedDescription:
      "A single hospitalisation can derail years of SIP compounding. We evaluate cashless hospital networks, room-rent sub-limit waivers, consumables coverage, restoration benefits, and disease-wise waiting periods—combining base policies with cost-effective Super Top-Ups for complete protection.",
    keyFeatures: [
      "Individual, Family Floater, Senior Citizen, and Super Top-Up layering",
      "Zero room-rent capping, consumables cover, and annual no-claim bonus checks",
      "Dedicated Critical Illness & Cancer lump-sum benefit policies for income recovery",
      "Annual policy audit and cashless hospitalisation / reimbursement guidance",
    ],
    benefits: [
      "Protects your equity and mutual fund corpus from forced liquidation during emergencies",
      "High effective cover (₹25L–₹1Cr+) achieved affordably via Base + Super Top-Up design",
      "Covers pre- and post-hospitalisation, daycare procedures, and modern treatments",
    ],
    idealFor:
      "Families of all ages, salaried professionals relying solely on employer group cover, and senior parents.",
    regulatoryNote:
      "Insurance is the subject matter of solicitation. Pre-existing disease waiting periods and specific exclusions apply as per policy wording.",
  },
  {
    slug: "pension-retirement-plans",
    id: "pension-retirement-plans",
    title: "Pension & Annuity Retirement Plans",
    shortTitle: "Pension Plans",
    category: "Insurance & Protection",
    iconName: "Clock",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Comprehensive family insurance protection covering life, health, child education, and pension",
    },
    overview:
      "Guaranteed lifelong annuities, deferred pension policies, and retirement income ladders built for predictable post-retirement cash flow.",
    detailedDescription:
      "Mitigate longevity and reinvestment-rate risk before and after retirement. Compare immediate vs. deferred annuity plans, joint-life spouse pension continuity, return-of-purchase-price options, and NPS annuity pairings to lock in dependable monthly cash flows for life.",
    keyFeatures: [
      "Immediate Annuity plans for retirees seeking instant monthly, quarterly, or annual pension",
      "Deferred Annuity structures allowing lock-in of today's guaranteed rates for future retirement",
      "Joint-life with 100% Return of Purchase Price (ROPP) options for spouse & nominees",
      "Integration alongside NPS, Senior Citizen Savings, and Bond/FD ladders",
    ],
    benefits: [
      "Contractually guaranteed pension income insulated from future interest-rate drops",
      "Eliminates the risk of outliving retirement savings in your 80s and 90s",
      "Ensures seamless spousal financial independence with return of capital to heirs",
    ],
    idealFor:
      "Pre-retirees aged 45–60, newly retired professionals, and families seeking assured lifelong pension income.",
    regulatoryNote:
      "Insurance is the subject matter of solicitation. Guaranteed annuity rates apply only at policy issuance as per insurer brochure.",
  },
  {
    slug: "child-education-plans",
    id: "child-education-plans",
    title: "Child Education & Milestone Plans",
    shortTitle: "Child Education",
    category: "Insurance & Protection",
    iconName: "GraduationCap",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Comprehensive family insurance protection covering life, health, child education, and pension",
    },
    overview:
      "Goal-linked child education protection plans with built-in Waiver of Premium so university milestones stay funded no matter what.",
    detailedDescription:
      "Higher education in India and abroad inflates faster than headline CPI. We help parents structure protected education corpuses—combining child protection policies featuring mandatory Waiver of Premium (so all future premiums continue automatically in a parent's absence) with high-growth mutual fund sleeves.",
    keyFeatures: [
      "Built-in Waiver of Premium (WoP) + immediate family income benefit on parent demise",
      "Scheduled milestone payouts aligned to age 18, 21, and overseas postgraduate timelines",
      "Comparison between guaranteed child endowment and low-cost ULIP / Term + MF structures",
      "USD/overseas university fee currency-buffer planning",
    ],
    benefits: [
      "Guarantees a child's college education never stops even if an earning parent passes away",
      "Ring-fences education funds against impulsive withdrawal for unrelated expenses",
      "Balances disciplined safety for near-term admission years with equity growth earlier on",
    ],
    idealFor:
      "Parents of newborns and school-age children planning domestic or international higher education.",
    regulatoryNote:
      "Insurance is the subject matter of solicitation. ULIP investments are subject to market risk borne by the policyholder.",
  },
  {
    slug: "motor-general-insurance",
    id: "motor-general-insurance",
    title: "Motor, Travel & General Insurance",
    shortTitle: "General Insurance",
    category: "Insurance & Protection",
    iconName: "Car",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Comprehensive family insurance protection covering life, health, child education, and pension",
    },
    overview:
      "Zero-depreciation motor cover, international travel insurance, home structure & contents protection, and SME liability policies.",
    detailedDescription:
      "Consolidate everyday asset protection under one responsive servicing desk. From EV and luxury car Zero-Dep policies with engine/consumables add-ons to Schengen-compliant overseas student & family travel cover and home/office fire-and-burglary policies.",
    keyFeatures: [
      "Comprehensive Private & EV Motor Insurance with Zero-Dep, Engine, RTI & Roadside Assistance",
      "Multi-trip, Schengen, Senior Citizen, and Overseas Student Travel Insurance",
      "Homeowner Structure, Jewellery/Contents, and Landlord Asset protection",
      "SME Fire, Marine Transit, Group Health, and Cyber/Professional Indemnity advisory",
    ],
    benefits: [
      "Saves renewal effort with proactive No-Claim Bonus (NCB) preservation checks",
      "Transparent IDV (Insured Declared Value) comparison across leading general insurers",
      "Single relationship point for policy endorsements and claim documentation support",
    ],
    idealFor:
      "Car and EV owners, frequent international travellers, homeowners, and SME proprietors.",
    regulatoryNote:
      "Insurance is the subject matter of solicitation. Coverage terms, deductibles, and geographical limits vary by insurer.",
  },
];

export const primaryNavServices = financialServices.filter((s) =>
  [
    "equity-stock-trading",
    "mutual-funds-sips",
    "ipo-investments",
    "physical-to-demat",
    "corporate-fixed-deposits",
    "term-life-insurance",
    "health-insurance",
    "wealth-management",
  ].includes(s.slug)
);

export function getServiceBySlug(slug: string): FinancialService | undefined {
  return financialServices.find((s) => s.slug === slug);
}
