import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId, toBool, toIsoString } from "@/db/helpers";
import type { IpoListingRow } from "@/db/types";
import type { AdminIpoRecord, IpoRecord, IpoStatus } from "@/lib/ipo-types";

function slugify(value: string): string {
  const base = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140);
  return base || "ipo-issue";
}

function parseExtraNotes(detailsJson: string | null): string | undefined {
  if (!detailsJson) return undefined;
  try {
    const parsed = JSON.parse(detailsJson) as { extraNotes?: string };
    return typeof parsed?.extraNotes === "string" && parsed.extraNotes.trim()
      ? parsed.extraNotes.trim()
      : undefined;
  } catch {
    return undefined;
  }
}

function mapAdminRow(row: IpoListingRow): AdminIpoRecord {
  const cat = row.category === "SME" ? "SME" : "Mainboard";
  const st: IpoStatus =
    row.status === "open" || row.status === "closed" ? row.status : "upcoming";

  return {
    id: String(row.id),
    numericId: row.id,
    slug: row.slug,
    companyName: row.company_name,
    category: cat,
    status: st,
    openDate: row.open_date,
    closeDate: row.close_date,
    priceBand: row.price_band,
    lotSize: row.lot_size,
    issueSize: row.issue_size,
    listingDate: row.listing_date,
    exchange: row.exchange,
    summary: row.summary || undefined,
    extraNotes: parseExtraNotes(row.details_json),
    detailsJson: row.details_json,
    displayOrder: row.display_order,
    isPublished: toBool(row.is_published),
    isVisible: toBool(row.is_visible),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapPublicRow(row: IpoListingRow): IpoRecord {
  const mapped = mapAdminRow(row);
  return {
    id: mapped.id,
    slug: mapped.slug,
    companyName: mapped.companyName,
    category: mapped.category,
    openDate: mapped.openDate,
    closeDate: mapped.closeDate,
    priceBand: mapped.priceBand,
    lotSize: mapped.lotSize,
    issueSize: mapped.issueSize,
    listingDate: mapped.listingDate,
    status: mapped.status,
    exchange: mapped.exchange,
    summary: mapped.summary,
    extraNotes: mapped.extraNotes,
  };
}

export async function getDbIpoState(): Promise<{
  hasAdminRows: boolean;
  publishedIpos: IpoRecord[];
}> {
  if (!isDatabaseConfigured()) {
    return { hasAdminRows: false, publishedIpos: [] };
  }

  try {
    const { db } = getDb();
    const countRow = await db
      .selectFrom("ipo_listings")
      .select((eb) => eb.fn.countAll<string>().as("count"))
      .executeTakeFirst();

    const total = Number(countRow?.count || 0);
    if (total === 0) {
      return { hasAdminRows: false, publishedIpos: [] };
    }

    const rows = await db
      .selectFrom("ipo_listings")
      .selectAll()
      .where("is_published", "=", true)
      .where("is_visible", "=", true)
      .orderBy("display_order", "asc")
      .orderBy("id", "asc")
      .execute();

    return { hasAdminRows: true, publishedIpos: rows.map(mapPublicRow) };
  } catch (err) {
    console.error("[ipos-repo] Error querying DB IPOs:", err);
    return { hasAdminRows: false, publishedIpos: [] };
  }
}

export async function listAllIposAdmin(): Promise<AdminIpoRecord[]> {
  const { db } = getDb();
  const rows = await db
    .selectFrom("ipo_listings")
    .selectAll()
    .orderBy("display_order", "asc")
    .orderBy("id", "asc")
    .execute();

  return rows.map(mapAdminRow);
}

export async function getIpoById(id: number): Promise<AdminIpoRecord | null> {
  const { db } = getDb();
  const row = await db
    .selectFrom("ipo_listings")
    .selectAll()
    .where("id", "=", id)
    .executeTakeFirst();
  return row ? mapAdminRow(row) : null;
}

export async function createIpo(input: {
  companyName: string;
  category: "Mainboard" | "SME";
  status: IpoStatus;
  openDate: string;
  closeDate: string;
  priceBand: string;
  lotSize: string;
  issueSize: string;
  listingDate: string;
  exchange: string;
  summary?: string;
  extraNotes?: string;
  displayOrder?: number;
  isPublished?: boolean;
  isVisible?: boolean;
}): Promise<AdminIpoRecord> {
  const { db, provider } = getDb();
  const now = new Date();

  const baseSlug = slugify(input.companyName);
  const existingSlug = await db
    .selectFrom("ipo_listings")
    .select("id")
    .where("slug", "=", baseSlug)
    .executeTakeFirst();
  const slug = existingSlug ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

  let order = input.displayOrder;
  if (order === undefined) {
    const maxRow = await db
      .selectFrom("ipo_listings")
      .select((eb) => eb.fn.max<number>("display_order").as("maxOrder"))
      .executeTakeFirst();
    order = Number(maxRow?.maxOrder || 0) + 1;
  }

  const detailsJson = input.extraNotes
    ? JSON.stringify({ extraNotes: input.extraNotes })
    : null;

  const id = await insertAndGetId(db, provider, "ipo_listings", {
    slug,
    company_name: input.companyName,
    category: input.category,
    status: input.status,
    open_date: input.openDate,
    close_date: input.closeDate,
    price_band: input.priceBand,
    lot_size: input.lotSize,
    issue_size: input.issueSize,
    listing_date: input.listingDate,
    exchange: input.exchange,
    summary: input.summary || null,
    details_json: detailsJson,
    display_order: order,
    is_published: input.isPublished ?? true,
    is_visible: input.isVisible ?? true,
    created_at: now,
    updated_at: now,
  });

  const created = await getIpoById(id);
  if (!created) throw new Error("Failed to read newly created IPO.");
  return created;
}

export async function updateIpo(
  id: number,
  input: Partial<{
    companyName: string;
    category: "Mainboard" | "SME";
    status: IpoStatus;
    openDate: string;
    closeDate: string;
    priceBand: string;
    lotSize: string;
    issueSize: string;
    listingDate: string;
    exchange: string;
    summary: string | null;
    extraNotes: string | null;
    displayOrder: number;
    isPublished: boolean;
    isVisible: boolean;
  }>
): Promise<AdminIpoRecord | null> {
  const { db } = getDb();
  const existing = await getIpoById(id);
  if (!existing) return null;

  const detailsJson =
    input.extraNotes !== undefined
      ? input.extraNotes
        ? JSON.stringify({ extraNotes: input.extraNotes })
        : null
      : existing.detailsJson;

  await db
    .updateTable("ipo_listings")
    .set({
      ...(input.companyName !== undefined ? { company_name: input.companyName } : {}),
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.openDate !== undefined ? { open_date: input.openDate } : {}),
      ...(input.closeDate !== undefined ? { close_date: input.closeDate } : {}),
      ...(input.priceBand !== undefined ? { price_band: input.priceBand } : {}),
      ...(input.lotSize !== undefined ? { lot_size: input.lotSize } : {}),
      ...(input.issueSize !== undefined ? { issue_size: input.issueSize } : {}),
      ...(input.listingDate !== undefined ? { listing_date: input.listingDate } : {}),
      ...(input.exchange !== undefined ? { exchange: input.exchange } : {}),
      ...(input.summary !== undefined ? { summary: input.summary } : {}),
      ...(input.extraNotes !== undefined ? { details_json: detailsJson } : {}),
      ...(input.displayOrder !== undefined ? { display_order: input.displayOrder } : {}),
      ...(input.isPublished !== undefined ? { is_published: input.isPublished } : {}),
      ...(input.isVisible !== undefined ? { is_visible: input.isVisible } : {}),
      updated_at: new Date(),
    })
    .where("id", "=", id)
    .execute();

  return getIpoById(id);
}

export async function deleteIpo(id: number): Promise<AdminIpoRecord | null> {
  const { db } = getDb();
  const existing = await getIpoById(id);
  if (!existing) return null;
  await db.deleteFrom("ipo_listings").where("id", "=", id).execute();
  return existing;
}

export async function reorderIpos(orderedIds: number[]): Promise<void> {
  const { db } = getDb();
  const now = new Date();
  await db.transaction().execute(async (trx) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await trx
        .updateTable("ipo_listings")
        .set({ display_order: i + 1, updated_at: now })
        .where("id", "=", orderedIds[i])
        .execute();
    }
  });
}
