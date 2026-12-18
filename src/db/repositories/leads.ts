import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId, toBool, toIsoString } from "@/db/helpers";
import type { CustomerLeadRow } from "@/db/types";

export interface LeadRecord {
  id: number;
  phone: string;
  name: string | null;
  email: string | null;
  service: string | null;
  message: string | null;
  source: string;
  emailNotified: boolean;
  redirectUrl: string | null;
  ipAddress: string | null;
  submittedAt: string | null;
}

function mapLeadRow(row: CustomerLeadRow): LeadRecord {
  return {
    id: row.id,
    phone: row.phone,
    name: row.name,
    email: row.email,
    service: row.service,
    message: row.message,
    source: row.source,
    emailNotified: toBool(row.email_notified),
    redirectUrl: row.redirect_url,
    ipAddress: row.ip_address,
    submittedAt: toIsoString(row.submitted_at),
  };
}

export async function createCustomerLead(input: {
  phone: string;
  name?: string | null;
  email?: string | null;
  service?: string | null;
  message?: string | null;
  source: string;
  redirectUrl?: string | null;
  ipAddress?: string | null;
}): Promise<{ id: number; submittedAt: Date }> {
  const { db, provider } = getDb();
  const now = new Date();
  const id = await insertAndGetId(db, provider, "customer_leads", {
    phone: input.phone,
    name: input.name ?? null,
    email: input.email ?? null,
    service: input.service ?? null,
    message: input.message ?? null,
    source: input.source,
    email_notified: false,
    redirect_url: input.redirectUrl ?? null,
    ip_address: input.ipAddress ?? null,
    submitted_at: now,
    created_at: now,
  });
  return { id, submittedAt: now };
}

export async function markLeadEmailNotified(id: number, notified: boolean): Promise<void> {
  if (!isDatabaseConfigured()) return;
  const { db } = getDb();
  await db
    .updateTable("customer_leads")
    .set({ email_notified: notified })
    .where("id", "=", id)
    .execute();
}

export async function listCustomerLeadsAdmin(limit = 100): Promise<LeadRecord[]> {
  const { db } = getDb();
  const rows = await db
    .selectFrom("customer_leads")
    .selectAll()
    .orderBy("submitted_at", "desc")
    .orderBy("id", "desc")
    .limit(limit)
    .execute();

  return rows.map(mapLeadRow);
}
