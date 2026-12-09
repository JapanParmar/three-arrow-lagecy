export type FaqCategory =
  | "Account Opening & KYC"
  | "Trading, Demat & Brokerage"
  | "Mutual Funds & SIPs"
  | "IPO Applications"
  | "PMS, AIF & Wealth Management"
  | "Security & Regulatory";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const faqCategories: FaqCategory[] = [
  "Account Opening & KYC",
  "Trading, Demat & Brokerage",
  "Mutual Funds & SIPs",
  "IPO Applications",
  "PMS, AIF & Wealth Management",
  "Security & Regulatory",
];

export const faqs: FaqItem[] = [
  {
    id: "acc-1",
    category: "Account Opening & KYC",
    question: "How does Three Arrow Legacy associate with Nuvama Wealth for account opening?",
    answer:
      "Three Arrow Legacy operates as an authorised franchise partner associated with Nuvama Wealth. Your Demat and Trading account, depository custody, and exchange execution run on Nuvama Wealth's regulated infrastructure, while Three Arrow Legacy provides dedicated local advisory, onboarding assistance, and portfolio servicing.",
  },
  {
    id: "acc-2",
    category: "Account Opening & KYC",
    question: "What documents are required to open a Demat & Trading account?",
    answer:
      "For an individual resident account, you typically need your PAN card, Aadhaar card (linked with mobile for DigiLocker/e-Sign), a bank proof (cancelled cheque or latest bank statement with IFSC/account number), a passport-size photograph, and a scanned signature. Income proof (such as ITR, Form 16, or 6-month bank statement) is required if you wish to activate the Futures & Options (F&O) segment.",
  },
  {
    id: "acc-3",
    category: "Account Opening & KYC",
    question: "Can I open an HUF, Joint, or NRI Demat account through Three Arrow Legacy?",
    answer:
      "Yes. Alongside individual accounts, our team assists with Joint Demat accounts, Hindu Undivided Family (HUF) accounts, Corporate accounts, and NRI (PIS/Non-PIS) onboarding using physical/assisted documentation protocols.",
  },
  {
    id: "acc-4",
    category: "Account Opening & KYC",
    question: "Does Three Arrow Legacy collect my PAN or Aadhaar directly on this website?",
    answer:
      "No. To protect your privacy and follow KYC security standards, we never collect sensitive KYC or banking credentials on unauthenticated web forms. Account opening redirects to the verified official onboarding portal or proceeds through authorised in-person/assisted KYC verification.",
  },
  {
    id: "trd-1",
    category: "Trading, Demat & Brokerage",
    question: "What markets and instruments can I access through one relationship?",
    answer:
      "You can invest across NSE and BSE listed equities, ETFs, Futures & Options, Mainboard & SME IPOs, Mutual Funds & SIPs, Government & Corporate Bonds, Corporate FDs, Portfolio Management Services (PMS), Alternative Investment Funds (AIFs), and curated Pre-IPO opportunities.",
  },
  {
    id: "trd-2",
    category: "Trading, Demat & Brokerage",
    question: "How are brokerage, Demat AMC, and statutory charges structured?",
    answer:
      "Brokerage and AMC depend on your selected franchise tariff schedule, while statutory levies (STT, Exchange Transaction Charges, SEBI Turnover Fees, Stamp Duty, and GST) are passed through at actuals. Exact verified rates can be confirmed directly with our desk or viewed on our Pricing & Brokerage page.",
  },
  {
    id: "trd-3",
    category: "Trading, Demat & Brokerage",
    question: "What is DDPI and is it mandatory?",
    answer:
      "Demat Debit and Pledge Instruction (DDPI) is an optional SEBI-regulated authorisation that simplifies share delivery on sell orders and margin pledging. If you prefer not to execute DDPI, you can authorise each sell transaction via CDSL/NSDL e-DIS (TPIN + OTP) at no loss of functionality.",
  },
  {
    id: "mf-1",
    category: "Mutual Funds & SIPs",
    question: "How do you select Mutual Funds and structure SIPs?",
    answer:
      "Rather than chasing short-term top performers, we map investments to your goal horizon, cash-flow needs, tax slab, and risk tolerance. We evaluate rolling returns, downside capture, portfolio overlap, and fund-house consistency before recommending an allocation.",
  },
  {
    id: "mf-2",
    category: "Mutual Funds & SIPs",
    question: "Can I pause, step up, or modify an existing SIP?",
    answer:
      "Yes. SIPs are flexible—you can step up contributions annually, pause temporarily during liquidity needs, or switch/redeem open-ended units subject to applicable exit loads and tax implications.",
  },
  {
    id: "ipo-1",
    category: "IPO Applications",
    question: "How can I apply for Mainboard or SME IPOs?",
    answer:
      "Once your Demat account is active, you can apply through UPI (for Retail and sNII bids up to ₹5 Lakhs) or through your bank's ASBA facility. Funds remain blocked in your bank account until allotment and are debited only if shares are allotted.",
  },
  {
    id: "ipo-2",
    category: "IPO Applications",
    question: "Where does the IPO Centre get its issue information?",
    answer:
      "Our IPO Centre is designed to pull from an authorised market/IPO data feed when configured, alongside direct references to official NSE and BSE public issue portals. We never display fabricated issue prices, dates, or subscription numbers.",
  },
  {
    id: "pms-1",
    category: "PMS, AIF & Wealth Management",
    question: "What are the minimum regulatory investment thresholds for PMS and AIFs?",
    answer:
      "Under current SEBI regulations, Portfolio Management Services (PMS) require a minimum investment of ₹50 Lakhs per investor, and Alternative Investment Funds (AIFs) require a minimum commitment of ₹1 Crore (or ₹25 Lakhs for accredited employees/directors as applicable).",
  },
  {
    id: "pms-2",
    category: "PMS, AIF & Wealth Management",
    question: "How often will my wealth portfolio be reviewed?",
    answer:
      "Advisory and wealth management clients receive structured quarterly portfolio reviews covering asset allocation drift, benchmark comparison, tax-loss/gain harvesting considerations, and milestone progress.",
  },
  {
    id: "sec-1",
    category: "Security & Regulatory",
    question: "How do I verify regulatory registration and raise a grievance if needed?",
    answer:
      "All franchise/authorised person registration identifiers, compliance contact details, Investor Charter, and escalation links to SEBI SCORES 2.0 and SMART ODR are documented on our Regulatory Information page.",
  },
  {
    id: "sec-2",
    category: "Security & Regulatory",
    question: "Should I ever transfer investment funds to a personal or franchise bank account?",
    answer:
      "Never. In accordance with SEBI and exchange rules, client funds for trading or investments must only be remitted directly to the designated regulated clearing/principal bank account or via verified ASBA/UPI/RTGS mandates—never to any individual or intermediary's personal account.",
  },
];
