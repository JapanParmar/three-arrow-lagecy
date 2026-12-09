export interface RegulatorySection {
  id: string;
  label: string;
  title: string;
  statusTag: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

export const regulatorySections: RegulatorySection[] = [
  {
    id: "disclosures",
    label: "01 / Disclosures",
    title: "Regulatory Disclosures & Franchise Association",
    statusTag: "ENTITY IDS CONFIGURABLE",
    summary:
      "Three Arrow Legacy operates as a franchise partner associated with Nuvama Wealth. All capital market broking, depository, and execution infrastructure is facilitated through the principal regulated entity.",
    paragraphs: [
      "Three Arrow Legacy is the primary client-facing brand for advisory, client onboarding facilitation, and relationship servicing. This website is independently operated for Three Arrow Legacy and is not the official corporate website of Nuvama Wealth.",
      "Before live commercial deployment, verified registration identifiers (Exchange Authorised Person / Sub-broker codes, AMFI ARN if applicable, entity CIN/LLPIN, and designated compliance contacts) must be populated in src/config/siteConfig.ts.",
    ],
    bullets: [
      "Principal Partner Association: Nuvama Wealth – Franchise Partner",
      "Authorised Person / Franchise Code: [CONFIGURE: Exchange AP Registration No.]",
      "AMFI Registration (Mutual Fund Distribution): [CONFIGURE: ARN No. / EUIN]",
      "Entity Registration (CIN / LLPIN / Proprietorship): [CONFIGURE: Legal Registration No.]",
    ],
  },
  {
    id: "investor-charter",
    label: "02 / Investor Charter",
    title: "Investor Charter",
    statusTag: "SEBI ALIGNED FRAMEWORK",
    summary:
      "Our service standards align with the SEBI Investor Charter for Stock Brokers and Depository Participants to ensure fair dealing, transparency, and timely resolution.",
    paragraphs: [
      "Investors are entitled to transparent fee disclosures prior to onboarding, prompt receipt of contract notes and statement of accounts, timely pay-out of funds and securities, and clear communication on corporate actions and margin obligations.",
      "Attach the latest principal-issued SEBI Investor Charter PDF inside /public/downloads/ and link it on the Downloads page prior to go-live.",
    ],
    bullets: [
      "Right to receive complete Risk Disclosure Document (RDD) and Rights & Obligations prior to trading",
      "Right to clear, itemised contract notes within 24 hours of trade execution",
      "Right to electronic holding statements and free e-DIS / optional DDPI transparency",
      "Right to seamless settlement and grievance escalation without retaliation",
    ],
  },
  {
    id: "grievance-redressal",
    label: "03 / Grievance Redressal",
    title: "Grievance Redressal & Escalation Matrix",
    statusTag: "ESCALATION PATHWAY",
    summary:
      "If you have any service concern, billing query, or compliance complaint, follow the structured multi-tier escalation path below.",
    paragraphs: [
      "Level 1 — Three Arrow Legacy Desk: Contact our designated client servicing & compliance officer via phone or email listed in the Contact Configuration. We aim to acknowledge all service queries within 1 business day.",
      "Level 2 — Principal Broker Investor Grievance Cell (Nuvama Wealth): Escalate unresolved complaints to the Principal Compliance / Investor Grievance Officer as per your account welcome kit and contract note footer.",
      "Level 3 — Statutory Exchange, Depository & SEBI Portals: If a complaint remains unresolved beyond regulatory timelines, investors may escalate directly on SEBI SCORES 2.0 (https://scores.sebi.gov.in/) or initiate online conciliation/arbitration via SMART ODR (https://smartodr.in/).",
    ],
    bullets: [
      "Level 1 Contact: [CONFIGURE: Designated Compliance Officer Name, Email & Helpline]",
      "Level 2 Escalation: Principal Stock Broker Investor Grievance Cell (Nuvama Wealth)",
      "Level 3 Statutory Portal: SEBI SCORES 2.0 (scores.sebi.gov.in) & SMART ODR (smartodr.in)",
    ],
  },
  {
    id: "risk-disclosure",
    label: "04 / Risk Disclosure",
    title: "Risk Disclosure & Investor Caution",
    statusTag: "MANDATORY CAUTION",
    summary:
      "Investments in the securities market are subject to market risks. Read all related documents carefully before investing.",
    paragraphs: [
      "Equities, Mutual Funds, PMS, AIFs, Bonds, Corporate Fixed Deposits, and Unlisted/Pre-IPO securities each carry distinct risk profiles including market volatility, price fluctuation, interest-rate sensitivity, credit/default risk, concentration risk, and illiquidity risk.",
      "Derivatives (Futures & Options) involve high leverage and substantial risk of capital loss. Registration granted by SEBI, membership of a recognised stock exchange, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.",
    ],
    bullets: [
      "Past performance is not indicative of future returns.",
      "Do not share trading passwords, OTPs, or TPINs with anyone, including relationship staff.",
      "Never transfer money to any personal or unauthorised bank account for investments or guaranteed-return schemes.",
      "Ensure your email ID and mobile number are updated with the broker and depository to receive real-time trade & holding alerts.",
    ],
  },
  {
    id: "privacy-policy",
    label: "05 / Privacy Policy",
    title: "Privacy Policy",
    statusTag: "LEGAL APPROVAL REQUIRED",
    summary:
      "How Three Arrow Legacy collects, uses, stores, and protects contact enquiry information submitted through this website.",
    paragraphs: [
      "When you submit an enquiry via our Contact Us form, we collect only the details you voluntarily provide (Name, Phone Number, Email, Service Interested In, and Message) along with your explicit privacy consent solely to respond to your advisory or servicing request.",
      "We do not sell, rent, or trade your personal contact information to third-party marketers. Sensitive KYC, PAN, Aadhaar, and bank account verification occur strictly through authorised principal onboarding channels—not through public enquiry forms. Final entity-specific privacy clauses should be reviewed by legal counsel prior to production launch.",
    ],
  },
  {
    id: "terms-conditions",
    label: "06 / Terms & Conditions",
    title: "Website Terms & Conditions",
    statusTag: "LEGAL APPROVAL REQUIRED",
    summary:
      "Terms governing access to informational content, market/IPO displays, and advisory enquiry tools on the Three Arrow Legacy website.",
    paragraphs: [
      "Content on this website is provided solely for general informational and educational purposes regarding financial services facilitated by Three Arrow Legacy in association with Nuvama Wealth. Nothing herein constitutes an unsolicited offer, tax advice, legal opinion, or guaranteed return commitment.",
      "Any market indices or IPO summaries displayed on this platform are sourced strictly from configured authorised feeds or official exchange references; Three Arrow Legacy is not liable for third-party feed latency. Jurisdiction, governing law, and entity-specific legal covenants should be finalised upon legal review.",
    ],
  },
];
