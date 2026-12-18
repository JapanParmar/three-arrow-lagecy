import {
  defaultTestimonials,
  type TestimonialCardTheme,
  type TestimonialItem,
} from "@/data/testimonials";
import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId, toBool, toIsoString } from "@/db/helpers";
import type { TestimonialRow } from "@/db/types";

export interface AdminTestimonialRecord {
  id: number;
  customerName: string;
  designation: string;
  quote: string;
  avatarUrl: string | null;
  cardTheme: TestimonialCardTheme;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

function normalizeTheme(theme: string): TestimonialCardTheme {
  if (theme === "mint" || theme === "blue") return theme;
  return "dark";
}

function mapAdminRow(row: TestimonialRow): AdminTestimonialRecord {
  return {
    id: row.id,
    customerName: row.customer_name,
    designation: row.designation,
    quote: row.quote,
    avatarUrl: row.avatar_url,
    cardTheme: normalizeTheme(row.card_theme),
    displayOrder: row.display_order,
    isPublished: toBool(row.is_published),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapPublicRow(row: TestimonialRow): TestimonialItem {
  return {
    id: String(row.id),
    customerName: row.customer_name,
    designation: row.designation,
    quote: row.quote,
    avatarUrl: row.avatar_url,
    cardTheme: normalizeTheme(row.card_theme),
  };
}

export async function listPublishedTestimonials(): Promise<TestimonialItem[]> {
  if (!isDatabaseConfigured()) {
    return defaultTestimonials;
  }

  try {
    const { db } = getDb();
    const rows = await db
      .selectFrom("testimonials")
      .selectAll()
      .where("is_published", "=", true)
      .orderBy("display_order", "asc")
      .orderBy("id", "asc")
      .execute();

    return rows.map(mapPublicRow);
  } catch (err) {
    console.error("[testimonials-repo] Falling back to static testimonials:", err);
    return defaultTestimonials;
  }
}

export async function listAllTestimonialsAdmin(): Promise<AdminTestimonialRecord[]> {
  const { db } = getDb();
  const rows = await db
    .selectFrom("testimonials")
    .selectAll()
    .orderBy("display_order", "asc")
    .orderBy("id", "asc")
    .execute();

  return rows.map(mapAdminRow);
}

export async function getTestimonialById(id: number): Promise<AdminTestimonialRecord | null> {
  const { db } = getDb();
  const row = await db
    .selectFrom("testimonials")
    .selectAll()
    .where("id", "=", id)
    .executeTakeFirst();
  return row ? mapAdminRow(row) : null;
}

export async function createTestimonial(input: {
  customerName: string;
  designation: string;
  quote: string;
  avatarUrl?: string | null;
  cardTheme?: TestimonialCardTheme;
  displayOrder?: number;
  isPublished?: boolean;
}): Promise<AdminTestimonialRecord> {
  const { db, provider } = getDb();
  const now = new Date();

  let order = input.displayOrder;
  if (order === undefined) {
    const maxRow = await db
      .selectFrom("testimonials")
      .select((eb) => eb.fn.max<number>("display_order").as("maxOrder"))
      .executeTakeFirst();
    order = Number(maxRow?.maxOrder || 0) + 1;
  }

  const id = await insertAndGetId(db, provider, "testimonials", {
    customer_name: input.customerName,
    designation: input.designation,
    quote: input.quote,
    avatar_url: input.avatarUrl || null,
    card_theme: input.cardTheme || "dark",
    display_order: order,
    is_published: input.isPublished ?? true,
    created_at: now,
    updated_at: now,
  });

  const created = await getTestimonialById(id);
  if (!created) throw new Error("Failed to read newly created testimonial.");
  return created;
}

export async function updateTestimonial(
  id: number,
  input: Partial<{
    customerName: string;
    designation: string;
    quote: string;
    avatarUrl: string | null;
    cardTheme: TestimonialCardTheme;
    displayOrder: number;
    isPublished: boolean;
  }>
): Promise<AdminTestimonialRecord | null> {
  const { db } = getDb();
  const existing = await getTestimonialById(id);
  if (!existing) return null;

  await db
    .updateTable("testimonials")
    .set({
      ...(input.customerName !== undefined ? { customer_name: input.customerName } : {}),
      ...(input.designation !== undefined ? { designation: input.designation } : {}),
      ...(input.quote !== undefined ? { quote: input.quote } : {}),
      ...(input.avatarUrl !== undefined ? { avatar_url: input.avatarUrl } : {}),
      ...(input.cardTheme !== undefined ? { card_theme: input.cardTheme } : {}),
      ...(input.displayOrder !== undefined ? { display_order: input.displayOrder } : {}),
      ...(input.isPublished !== undefined ? { is_published: input.isPublished } : {}),
      updated_at: new Date(),
    })
    .where("id", "=", id)
    .execute();

  return getTestimonialById(id);
}

export async function deleteTestimonial(id: number): Promise<AdminTestimonialRecord | null> {
  const { db } = getDb();
  const existing = await getTestimonialById(id);
  if (!existing) return null;
  await db.deleteFrom("testimonials").where("id", "=", id).execute();
  return existing;
}

export async function reorderTestimonials(orderedIds: number[]): Promise<void> {
  const { db } = getDb();
  const now = new Date();
  await db.transaction().execute(async (trx) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await trx
        .updateTable("testimonials")
        .set({ display_order: i + 1, updated_at: now })
        .where("id", "=", orderedIds[i])
        .execute();
    }
  });
}
