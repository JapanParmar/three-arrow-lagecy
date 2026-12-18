import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId } from "@/db/helpers";
import { sanitizeUrl } from "@/lib/sanitize";

export const SETTING_DEMAT_URL = "demat_account_url";
export const SETTING_LEAD_EMAIL = "lead_notification_email";

export async function getSetting(key: string): Promise<string | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    const { db } = getDb();
    const row = await db
      .selectFrom("site_settings")
      .select("setting_value")
      .where("setting_key", "=", key)
      .executeTakeFirst();
    return row?.setting_value ?? null;
  } catch {
    return null;
  }
}

export async function upsertSetting(key: string, value: string): Promise<void> {
  const { db, provider } = getDb();
  const now = new Date();
  const existing = await db
    .selectFrom("site_settings")
    .select("id")
    .where("setting_key", "=", key)
    .executeTakeFirst();

  if (existing) {
    await db
      .updateTable("site_settings")
      .set({ setting_value: value, updated_at: now })
      .where("id", "=", existing.id)
      .execute();
    return;
  }

  await insertAndGetId(db, provider, "site_settings", {
    setting_key: key,
    setting_value: value,
    updated_at: now,
  });
}

export async function getLeadRuntimeConfig(): Promise<{
  dematAccountUrl: string;
  leadNotificationEmail: string;
  smtpConfigured: boolean;
}> {
  const [dbDemat, dbEmail] = await Promise.all([
    getSetting(SETTING_DEMAT_URL),
    getSetting(SETTING_LEAD_EMAIL),
  ]);

  const rawDemat =
    (dbDemat && dbDemat.trim()) ||
    (process.env.DEMAT_ACCOUNT_URL || "").trim() ||
    (process.env.NEXT_PUBLIC_DEMAT_ACCOUNT_URL || "").trim() ||
    "/open-account";

  const dematAccountUrl = sanitizeUrl(rawDemat) || "/open-account";

  const leadNotificationEmail =
    (dbEmail && dbEmail.trim()) ||
    (process.env.LEAD_NOTIFICATION_EMAIL || "").trim() ||
    (process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "").trim() ||
    "";

  const smtpConfigured = Boolean((process.env.SMTP_HOST || "").trim());

  return {
    dematAccountUrl,
    leadNotificationEmail,
    smtpConfigured,
  };
}
