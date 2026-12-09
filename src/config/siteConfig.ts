export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  verified: boolean;
}

export interface DownloadResource {
  id: string;
  title: string;
  category: "Account Opening" | "KYC Documents" | "Investor Documents" | "Advisory & Other";
  description: string;
  fileType: string;
  fileSize: string;
  fileUrl: string | null;
  statusNote: string;
}

export const siteConfig = {
  brand: {
    name: "Three Arrow Legacy",
    shortName: "TAL",
    partnerAssociation: "Nuvama Wealth – Franchise Partner",
    partnerName: "Nuvama Wealth",
    tagline: "Building Wealth. Creating Legacies.",
    heroHeadline: "Build Your Wealth. Secure Your Legacy.",
    heroSupportingText:
      "At Three Arrow Legacy, we help you navigate financial opportunities through trusted investment solutions, personalised guidance, and a long-term approach to wealth creation.",
    summary:
      "A trusted financial services partner providing investment solutions, wealth management, and financial planning services in association with Nuvama Wealth.",
  },

  urls: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://threearrowlegacy.com",
    /**
     * Set NEXT_PUBLIC_DEMAT_ACCOUNT_URL to the official Nuvama Wealth Franchise Demat opening link.
     * When null/empty, the UI directs users to an explicit configuration notice + advisor assistance.
     */
    accountOpeningUrl: process.env.NEXT_PUBLIC_DEMAT_ACCOUNT_URL || "",
    officialPartnerPortal: "https://www.nuvamawealth.com/",
    nseIpoPortal: "https://www.nseindia.com/market-data/all-upcoming-issues-ipo",
    bseIpoPortal: "https://www.bseindia.com/publicissue.html",
    scoresPortal: "https://scores.sebi.gov.in/",
    smartOdrPortal: "https://smartodr.in/",
  },

  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "[CONFIGURE: Business Phone Number]",
    phoneHref: process.env.NEXT_PUBLIC_BUSINESS_PHONE
      ? `tel:${process.env.NEXT_PUBLIC_BUSINESS_PHONE.replace(/[^+\d]/g, "")}`
      : "",
    phoneConfigured: Boolean(process.env.NEXT_PUBLIC_BUSINESS_PHONE),

    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "[CONFIGURE: WhatsApp Business Number]",
    whatsappHref: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
      ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
          "Hello Three Arrow Legacy, I would like to speak with an advisor regarding wealth & investment services."
        )}`
      : "",
    whatsappConfigured: Boolean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),

    emailDisplay: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "[CONFIGURE: Business Email Address]",
    emailHref: process.env.NEXT_PUBLIC_BUSINESS_EMAIL
      ? `mailto:${process.env.NEXT_PUBLIC_BUSINESS_EMAIL}`
      : "",
    emailConfigured: Boolean(process.env.NEXT_PUBLIC_BUSINESS_EMAIL),

    officeAddress:
      process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
      "[CONFIGURE: Registered Office Address, City, State, PIN Code]",
    addressConfigured: Boolean(process.env.NEXT_PUBLIC_OFFICE_ADDRESS),

    googleMapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
    googleMapsLinkUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_LINK_URL || "",

    businessHours: [
      { days: "Monday – Friday", hours: "9:00 AM – 6:30 PM IST (Market & Advisory Desk)" },
      { days: "Saturday", hours: "10:00 AM – 2:00 PM IST (By Appointment)" },
      { days: "Sunday & Exchange Holidays", hours: "Closed" },
    ],
  },

  regulatoryIds: {
    sebiPrincipalPartnerNote:
      "Franchise / Authorised Person association facilitated through Nuvama Wealth (Principal Stock Broker / Wealth Partner).",
    authorisedPersonCode: "[CONFIGURE: Exchange Authorised Person / Franchise Registration Number]",
    amfiArnCode: "[CONFIGURE: AMFI ARN Number (if applicable for Mutual Fund Distribution)]",
    cinOrEntityNumber: "[CONFIGURE: Legal Entity Registration / CIN / LLPIN]",
    complianceOfficerName: "[CONFIGURE: Designated Principal / Compliance Contact Name]",
    complianceEmail: "[CONFIGURE: Compliance & Grievance Email]",
    compliancePhone: "[CONFIGURE: Compliance & Grievance Helpline]",
  },

  /**
   * Verified team profiles only. Add entries only once names, roles, and credentials are confirmed.
   */
  team: [] as TeamMember[],

  downloads: [
    {
      id: "individual-account-form",
      title: "Individual Demat & Trading Account Opening Form",
      category: "Account Opening",
      description:
        "Standard individual account opening booklet for 2-in-1 Demat and Trading onboarding through Nuvama Wealth infrastructure.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved Nuvama Wealth Franchise PDF in /public/downloads/ before launch.",
    },
    {
      id: "non-individual-huf-form",
      title: "HUF / Corporate / Partnership Account Opening Form",
      category: "Account Opening",
      description:
        "Dedicated onboarding dossier and board/karta resolution annexures for non-individual investor accounts.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved non-individual onboarding PDF in /public/downloads/ before launch.",
    },
    {
      id: "kyc-ckyc-form",
      title: "CKYC & KRA KYC Registration / Modification Form",
      category: "KYC Documents",
      description:
        "Central KYC (CKYC) and KRA update form for address, bank mandate, mobile, email, or nomination changes.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved CKYC / KRA modification PDF in /public/downloads/ before launch.",
    },
    {
      id: "nomination-opt-form",
      title: "Demat & Trading Nomination / Opt-Out Declaration",
      category: "KYC Documents",
      description:
        "Mandatory SEBI nomination form for adding up to three nominees or submitting a formal opt-out declaration.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved nomination form PDF in /public/downloads/ before launch.",
    },
    {
      id: "investor-charter-doc",
      title: "SEBI Investor Charter & Rights & Obligations",
      category: "Investor Documents",
      description:
        "Official Investor Charter outlining services provided to investors, timelines, and grievance escalation mechanisms.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved Investor Charter PDF in /public/downloads/ before launch.",
    },
    {
      id: "risk-disclosure-doc",
      title: "Risk Disclosure Document (Capital Market & Derivatives)",
      category: "Investor Documents",
      description:
        "Standard Risk Disclosure Document (RDD) covering equity, futures, options, and liquidity considerations.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved RDD PDF in /public/downloads/ before launch.",
    },
    {
      id: "mitc-dos-donts",
      title: "Most Important Terms & Conditions (MITC) & Investor Do's / Don'ts",
      category: "Advisory & Other",
      description:
        "Summary of investor rights, PoA/DDPI safety guidelines, and exchange-recommended investor precautions.",
      fileType: "PDF",
      fileSize: "Pending upload",
      fileUrl: null,
      statusNote: "Place approved MITC PDF in /public/downloads/ before launch.",
    },
  ] as DownloadResource[],
};
