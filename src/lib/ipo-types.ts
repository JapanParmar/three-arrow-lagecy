export type IpoStatus = "open" | "upcoming" | "closed";

export interface IpoRecord {
  id: string;
  slug?: string;
  companyName: string;
  category: "Mainboard" | "SME";
  openDate: string;
  closeDate: string;
  priceBand: string;
  lotSize: string;
  issueSize: string;
  listingDate: string;
  status: IpoStatus;
  exchange: string;
  summary?: string;
  extraNotes?: string;
}

export interface AdminIpoRecord extends IpoRecord {
  numericId: number;
  slug: string;
  detailsJson: string | null;
  displayOrder: number;
  isPublished: boolean;
  isVisible: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}
