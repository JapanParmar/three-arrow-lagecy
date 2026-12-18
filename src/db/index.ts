import { Kysely, MysqlDialect, PostgresDialect } from "kysely";
import { createPool as createMysqlPool, type Pool as MysqlPool } from "mysql2";
import { Pool as PgPool } from "pg";
import { isDatabaseConfigured, resolveDatabaseConfig } from "./config";
import type { Database, DatabaseProvider } from "./types";

export { isDatabaseConfigured, resolveDatabaseConfig };

interface DbRuntimeState {
  db: Kysely<Database>;
  provider: DatabaseProvider;
  pgPool?: PgPool;
  mysqlPool?: MysqlPool;
}

const globalForDb = globalThis as unknown as {
  __talDbState?: DbRuntimeState;
};

function createDbState(): DbRuntimeState {
  const { provider, url, ssl } = resolveDatabaseConfig();

  if (provider === "mysql") {
    const mysqlPool = createMysqlPool({
      uri: url,
      waitForConnections: true,
      connectionLimit: 10,
      timezone: "Z",
      ...(ssl ? { ssl: { rejectUnauthorized: true } } : {}),
      typeCast(field, next) {
        if (field.type === "TINY" && field.length === 1) {
          return field.string() === "1";
        }
        return next();
      },
    });

    const db = new Kysely<Database>({
      dialect: new MysqlDialect({ pool: mysqlPool }),
    });

    return { db, provider, mysqlPool };
  }

  const pgPool = new PgPool({
    connectionString: url,
    max: 10,
    ...(ssl ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  const db = new Kysely<Database>({
    dialect: new PostgresDialect({ pool: pgPool }),
  });

  return { db, provider, pgPool };
}

export function getDb(): { db: Kysely<Database>; provider: DatabaseProvider } {
  if (!globalForDb.__talDbState) {
    globalForDb.__talDbState = createDbState();
  }
  return {
    db: globalForDb.__talDbState.db,
    provider: globalForDb.__talDbState.provider,
  };
}

export function getDbProvider(): DatabaseProvider {
  return getDb().provider;
}

export async function testDatabaseConnection(): Promise<{
  ok: boolean;
  provider: DatabaseProvider;
  error?: string;
}> {
  try {
    const { db, provider } = getDb();
    await db.selectFrom("faqs").select("id").limit(1).execute().catch(async () => {
      // Fallback ping if migrations have not been run yet
      if (provider === "mysql") {
        await globalForDb.__talDbState?.mysqlPool?.promise().query("SELECT 1");
      } else {
        await globalForDb.__talDbState?.pgPool?.query("SELECT 1");
      }
    });
    return { ok: true, provider };
  } catch (err) {
    return {
      ok: false,
      provider: resolveDatabaseConfig().provider,
      error: err instanceof Error ? err.message : "Unknown database connection error",
    };
  }
}

export async function destroyDb(): Promise<void> {
  const state = globalForDb.__talDbState;
  if (!state) return;
  await state.db.destroy();
  globalForDb.__talDbState = undefined;
}
