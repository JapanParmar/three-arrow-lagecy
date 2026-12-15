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

const envStr = (val: string | undefined, fallback = ""): string =>
  val && val.trim().length > 0 ? val.trim() : fallback;

const phoneRaw = envStr(process.env.NEXT_PUBLIC_BUSINESS_PHONE);
const whatsappRaw = envStr(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
const emailRaw = envStr(process.env.NEXT_PUBLIC_BUSINESS_EMAIL);
const officeAddressRaw = envStr(process.env.NEXT_PUBLIC_OFFICE_ADDRESS);

const founderName = envStr(process.env.NEXT_PUBLIC_FOUNDER_NAME);
const founderRole = envStr(process.env.NEXT_PUBLIC_FOUNDER_ROLE, "Managing Partner & Wealth Advisor");
const founderCredentials = envStr(process.env.NEXT_PUBLIC_FOUNDER_CREDENTIALS);
const founderBio = envStr(process.env.NEXT_PUBLIC_FOUNDER_BIO);

let parsedTeam: TeamMember[] = [];
const teamJsonRaw = envStr(process.env.NEXT_PUBLIC_TEAM_JSON);
if (teamJsonRaw) {
  try {
    const arr = JSON.parse(teamJsonRaw);
    if (Array.isArray(arr)) {
      parsedTeam = arr.filter(
        (m): m is TeamMember =>
          Boolean(m && typeof m.name === "string" && typeof m.role === "string")
      );
    }
  } catch {
    parsedTeam = [];
  }
}
if (parsedTeam.length === 0 && founderName) {
  parsedTeam = [
    {
      name: founderName,
      role: founderRole,
      credentials: founderCredentials || "Nuvama Wealth – Franchise Partner",
      bio:
        founderBio ||
        "Guiding families, professionals, and entrepreneurs with disciplined asset allocation and long-term wealth stewardship.",
      verified: true,
    },
  ];
}

export const siteConfig = {
  brand: {
    name: envStr(process.env.NEXT_PUBLIC_BRAND_NAME, "Three Arrows Legacy"),
    shortName: "TAL",
    partnerAssociation: envStr(
      process.env.NEXT_PUBLIC_PARTNER_ASSOCIATION,
      "Nuvama Wealth – Franchise Partner"
    ),
    partnerName: "Nuvama Wealth",
    tagline: "Building Wealth. Creating Legacies.",
    heroHeadline: "Build Your Wealth. Secure Your Legacy.",
    heroSupportingText:
      "At Three Arrows Legacy, we help you navigate financial opportunities through trusted investment solutions, personalised guidance, and a long-term approach to wealth creation.",
    summary:
      "A trusted financial services partner providing investment solutions, wealth management, and financial planning services in association with Nuvama Wealth.",
  },

  urls: {
    siteUrl: envStr(process.env.NEXT_PUBLIC_SITE_URL, "https://threearrowlegacy.com"),
    accountOpeningUrl: envStr(process.env.NEXT_PUBLIC_DEMAT_ACCOUNT_URL),
    officialPartnerPortal: "https://www.nuvamawealth.com/",
    nseIpoPortal: "https://www.nseindia.com/market-data/all-upcoming-issues-ipo",
    bseIpoPortal: "https://www.bseindia.com/publicissue.html",
    scoresPortal: "https://scores.sebi.gov.in/",
    smartOdrPortal: "https://smartodr.in/",
  },

  socials: {
    linkedin: envStr(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    x: envStr(process.env.NEXT_PUBLIC_SOCIAL_X),
    instagram: envStr(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    youtube: envStr(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
  },

  contact: {
    phoneDisplay: phoneRaw || "Available on Advisory Callback",
    phoneHref: phoneRaw ? `tel:${phoneRaw.replace(/[^+\d]/g, "")}` : "",
    phoneConfigured: Boolean(phoneRaw),

    whatsappDisplay: whatsappRaw || "Request WhatsApp Desk via Enquiry",
    whatsappHref: whatsappRaw
      ? `https://wa.me/${whatsappRaw.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
          "Hello Three Arrows Legacy, I would like to speak with an advisor regarding wealth & investment services."
        )}`
      : "",
    whatsappConfigured: Boolean(whatsappRaw),

    emailDisplay: emailRaw || "Connect via Advisory Enquiry Form",
    emailHref: emailRaw ? `mailto:${emailRaw}` : "",
    emailConfigured: Boolean(emailRaw),

    officeAddress:
      officeAddressRaw || "Client meetings by prior appointment — contact desk for branch address",
    addressConfigured: Boolean(officeAddressRaw),

    googleMapsEmbedUrl: envStr(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
    googleMapsLinkUrl: envStr(process.env.NEXT_PUBLIC_GOOGLE_MAPS_LINK_URL),

    businessHours: [
      { days: "Monday – Friday", hours: "9:00 AM – 6:30 PM IST (Market & Advisory Desk)" },
      { days: "Saturday", hours: "10:00 AM – 2:00 PM IST (By Appointment)" },
      { days: "Sunday & Exchange Holidays", hours: "Closed" },
    ],
  },

  regulatoryIds: {
    sebiPrincipalPartnerNote:
      "Franchise / Authorised Person association facilitated through Nuvama Wealth (Principal Stock Broker / Wealth Partner).",
    authorisedPersonCode: envStr(
      process.env.NEXT_PUBLIC_AP_REGISTRATION_CODE,
      "Facilitated via Nuvama Wealth Franchise Code (Available on Request)"
    ),
    amfiArnCode: envStr(
      process.env.NEXT_PUBLIC_AMFI_ARN_CODE,
      "Available on Mutual Fund Distribution Disclosure"
    ),
    cinOrEntityNumber: envStr(
      process.env.NEXT_PUBLIC_ENTITY_REG_NUMBER,
      "Three Arrows Legacy — Entity Details Available on Request"
    ),
    complianceOfficerName: envStr(
      process.env.NEXT_PUBLIC_COMPLIANCE_OFFICER_NAME,
      "Principal & Franchise Compliance Desk"
    ),
    complianceEmail: envStr(
      process.env.NEXT_PUBLIC_COMPLIANCE_EMAIL,
      emailRaw || "Available via Contact Desk"
    ),
    compliancePhone: envStr(
      process.env.NEXT_PUBLIC_COMPLIANCE_PHONE,
      phoneRaw || "Available via Contact Desk"
    ),
  },

  team: parsedTeam,

  downloads: [
    {
      id: "individual-account-form",
      title: "Individual Demat & Trading Account Opening Form",
      category: "Account Opening",
      description:
        "Standard individual account opening booklet for 2-in-1 Demat and Trading onboarding through Nuvama Wealth infrastructure.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_INDIVIDUAL_FORM) || null,
      statusNote: "Available directly from our onboarding desk upon request.",
    },
    {
      id: "non-individual-huf-form",
      title: "HUF / Corporate / Partnership Account Opening Form",
      category: "Account Opening",
      description:
        "Dedicated onboarding dossier and board/karta resolution annexures for non-individual investor accounts.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_NON_INDIVIDUAL_FORM) || null,
      statusNote: "Available directly from our onboarding desk upon request.",
    },
    {
      id: "kyc-ckyc-form",
      title: "CKYC & KRA KYC Registration / Modification Form",
      category: "KYC Documents",
      description:
        "Central KYC (CKYC) and KRA update form for address, bank mandate, mobile, email, or nomination changes.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_CKYC_FORM) || null,
      statusNote: "Available directly from our servicing desk upon request.",
    },
    {
      id: "nomination-opt-form",
      title: "Demat & Trading Nomination / Opt-Out Declaration",
      category: "KYC Documents",
      description:
        "Mandatory SEBI nomination form for adding up to three nominees or submitting a formal opt-out declaration.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_NOMINATION_FORM) || null,
      statusNote: "Available directly from our servicing desk upon request.",
    },
    {
      id: "investor-charter-doc",
      title: "SEBI Investor Charter & Rights & Obligations",
      category: "Investor Documents",
      description:
        "Official Investor Charter outlining services provided to investors, timelines, and grievance escalation mechanisms.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_INVESTOR_CHARTER) || null,
      statusNote: "Issued with every account kit and available on request.",
    },
    {
      id: "risk-disclosure-doc",
      title: "Risk Disclosure Document (Capital Market & Derivatives)",
      category: "Investor Documents",
      description:
        "Standard Risk Disclosure Document (RDD) covering equity, futures, options, and liquidity considerations.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_RDD) || null,
      statusNote: "Issued with every account kit and available on request.",
    },
    {
      id: "mitc-dos-donts",
      title: "Most Important Terms & Conditions (MITC) & Investor Do's / Don'ts",
      category: "Advisory & Other",
      description:
        "Summary of investor rights, PoA/DDPI safety guidelines, and exchange-recommended investor precautions.",
      fileType: "PDF",
      fileSize: "On Request",
      fileUrl: envStr(process.env.NEXT_PUBLIC_DOC_MITC) || null,
      statusNote: "Issued with every account kit and available on request.",
    },
  ] as DownloadResource[],
};
