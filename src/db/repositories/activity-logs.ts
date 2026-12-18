import { getDb } from "@/db";
import { toIsoString } from "@/db/helpers";
import type { AdminActivityLogRow } from "@/db/types";

export interface ActivityLogRecord {
  id: number;
  adminUserId: number | null;
  adminIdentifier: string;
  action: string;
  entityType: string;
  entityId: string | null;
  description: string;
  ipAddress: string | null;
  createdAt: string | null;
}

function mapRow(row: AdminActivityLogRow): ActivityLogRecord {
  return {
    id: row.id,
    adminUserId: row.admin_user_id,
    adminIdentifier: row.admin_identifier,
    action: row.action,
    entityType: row.entity_type,
    entityId: row.entity_id,
    description: row.description,
    ipAddress: row.ip_address,
    createdAt: toIsoString(row.created_at),
  };
}

export async function listActivityLogsAdmin(filters?: {
  entityType?: string;
  action?: string;
  limit?: number;
}): Promise<ActivityLogRecord[]> {
  const { db } = getDb();
  let query = db.selectFrom("admin_activity_logs").selectAll();

  if (filters?.entityType && filters.entityType !== "all") {
    query = query.where("entity_type", "=", filters.entityType);
  }
  if (filters?.action && filters.action !== "all") {
    query = query.where("action", "=", filters.action);
  }

  const rows = await query
    .orderBy("created_at", "desc")
    .orderBy("id", "desc")
    .limit(filters?.limit ?? 200)
    .execute();

  return rows.map(mapRow);
}
