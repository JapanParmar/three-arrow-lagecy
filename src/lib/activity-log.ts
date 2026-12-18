import { getDb, isDatabaseConfigured } from "@/db";
import { insertAndGetId } from "@/db/helpers";

export type AdminAction =
  | "LOGIN_SUCCESS"
  | "LOGIN_FAILED"
  | "LOGOUT"
  | "FAQ_CREATE"
  | "FAQ_UPDATE"
  | "FAQ_DELETE"
  | "IPO_CREATE"
  | "IPO_UPDATE"
  | "IPO_DELETE"
  | "TESTIMONIAL_CREATE"
  | "TESTIMONIAL_UPDATE"
  | "TESTIMONIAL_DELETE"
  | "SETTINGS_UPDATE";

export interface ActivityLogInput {
  adminUserId?: number | null;
  adminIdentifier: string;
  action: AdminAction;
  entityType: string;
  entityId?: string | number | null;
  description: string;
  ipAddress?: string | null;
}

export async function logAdminActivity(input: ActivityLogInput): Promise<void> {
  if (!isDatabaseConfigured()) return;
  try {
    const { db, provider } = getDb();
    await insertAndGetId(db, provider, "admin_activity_logs", {
      admin_user_id: input.adminUserId ?? null,
      admin_identifier: input.adminIdentifier.slice(0, 191),
      action: input.action,
      entity_type: input.entityType.slice(0, 64),
      entity_id: input.entityId !== undefined && input.entityId !== null ? String(input.entityId) : null,
      description: input.description,
      ip_address: input.ipAddress ? input.ipAddress.slice(0, 64) : null,
      created_at: new Date(),
    });
  } catch (err) {
    console.error("[activity-log] Failed to record admin activity:", err);
  }
}
