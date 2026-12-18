import type { InsertResult, Kysely } from "kysely";
import type { Database, DatabaseProvider } from "./types";

/**
 * Normalizes boolean values across PostgreSQL (boolean) and MySQL (0/1/boolean).
 */
export function toBool(value: boolean | number | string | null | undefined): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "true" || normalized === "1" || normalized === "yes";
  }
  return false;
}

/**
 * Converts a boolean to a driver-safe value (boolean works in both pg and mysql2).
 */
export function toDbBool(value: boolean): boolean {
  return Boolean(value);
}

/**
 * Executes an insert and returns the newly generated numeric primary key
 * consistently across PostgreSQL (RETURNING) and MySQL (insertId).
 */
export async function insertAndGetId<T extends keyof Database>(
  db: Kysely<Database>,
  provider: DatabaseProvider,
  table: T,
  values: Parameters<ReturnType<Kysely<Database>["insertInto"]>["values"]>[0]
): Promise<number> {
  if (provider === "postgresql") {
    const inserted = await db
      .insertInto(table)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .values(values as any)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .returning("id" as any)
      .executeTakeFirstOrThrow();
    return Number((inserted as unknown as { id: number | string }).id);
  }

  const result: InsertResult = await db
    .insertInto(table)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .values(values as any)
    .executeTakeFirstOrThrow();

  if (result.insertId === undefined) {
    throw new Error(`Insert into "${String(table)}" did not return an insertId.`);
  }
  return Number(result.insertId);
}

export function toIsoString(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
