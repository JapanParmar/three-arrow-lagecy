import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId, toBool, toIsoString } from "@/db/helpers";
import type { FaqRow } from "@/db/types";
import { faqs as staticFaqs, type FaqCategory, type FaqItem } from "@/data/faqs";

export interface AdminFaqRecord {
  id: number;
  category: string;
  question: string;
  answer: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

function mapAdminRow(row: FaqRow): AdminFaqRecord {
  return {
    id: row.id,
    category: row.category,
    question: row.question,
    answer: row.answer,
    displayOrder: row.display_order,
    isPublished: toBool(row.is_published),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapPublicRow(row: FaqRow): FaqItem {
  return {
    id: String(row.id),
    category: row.category as FaqCategory,
    question: row.question,
    answer: row.answer,
  };
}

export async function listPublishedFaqs(): Promise<FaqItem[]> {
  if (!isDatabaseConfigured()) {
    return staticFaqs;
  }

  try {
    const { db } = getDb();
    const rows = await db
      .selectFrom("faqs")
      .selectAll()
      .where("is_published", "=", true)
      .orderBy("display_order", "asc")
      .orderBy("id", "asc")
      .execute();

    return rows.map(mapPublicRow);
  } catch (err) {
    console.error("[faqs-repo] Falling back to static FAQs:", err);
    return staticFaqs;
  }
}

export async function listAllFaqsAdmin(): Promise<AdminFaqRecord[]> {
  const { db } = getDb();
  const rows = await db
    .selectFrom("faqs")
    .selectAll()
    .orderBy("display_order", "asc")
    .orderBy("id", "asc")
    .execute();

  return rows.map(mapAdminRow);
}

export async function getFaqById(id: number): Promise<AdminFaqRecord | null> {
  const { db } = getDb();
  const row = await db.selectFrom("faqs").selectAll().where("id", "=", id).executeTakeFirst();
  return row ? mapAdminRow(row) : null;
}

export async function createFaq(input: {
  category: string;
  question: string;
  answer: string;
  displayOrder?: number;
  isPublished?: boolean;
}): Promise<AdminFaqRecord> {
  const { db, provider } = getDb();
  const now = new Date();

  let order = input.displayOrder;
  if (order === undefined) {
    const maxRow = await db
      .selectFrom("faqs")
      .select((eb) => eb.fn.max<number>("display_order").as("maxOrder"))
      .executeTakeFirst();
    order = Number(maxRow?.maxOrder || 0) + 1;
  }

  const id = await insertAndGetId(db, provider, "faqs", {
    category: input.category,
    question: input.question,
    answer: input.answer,
    display_order: order,
    is_published: input.isPublished ?? true,
    created_at: now,
    updated_at: now,
  });

  const created = await getFaqById(id);
  if (!created) throw new Error("Failed to read newly created FAQ.");
  return created;
}

export async function updateFaq(
  id: number,
  input: Partial<{
    category: string;
    question: string;
    answer: string;
    displayOrder: number;
    isPublished: boolean;
  }>
): Promise<AdminFaqRecord | null> {
  const { db } = getDb();
  const existing = await getFaqById(id);
  if (!existing) return null;

  await db
    .updateTable("faqs")
    .set({
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.question !== undefined ? { question: input.question } : {}),
      ...(input.answer !== undefined ? { answer: input.answer } : {}),
      ...(input.displayOrder !== undefined ? { display_order: input.displayOrder } : {}),
      ...(input.isPublished !== undefined ? { is_published: input.isPublished } : {}),
      updated_at: new Date(),
    })
    .where("id", "=", id)
    .execute();

  return getFaqById(id);
}

export async function deleteFaq(id: number): Promise<AdminFaqRecord | null> {
  const { db } = getDb();
  const existing = await getFaqById(id);
  if (!existing) return null;
  await db.deleteFrom("faqs").where("id", "=", id).execute();
  return existing;
}

export async function reorderFaqs(orderedIds: number[]): Promise<void> {
  const { db } = getDb();
  const now = new Date();
  await db.transaction().execute(async (trx) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await trx
        .updateTable("faqs")
        .set({ display_order: i + 1, updated_at: now })
        .where("id", "=", orderedIds[i])
        .execute();
    }
  });
}
