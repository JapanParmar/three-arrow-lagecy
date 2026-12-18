import {
  type Driver,
  DummyDriver,
  Kysely,
  MysqlAdapter,
  MysqlIntrospector,
  MysqlQueryCompiler,
  PostgresAdapter,
  PostgresIntrospector,
  PostgresQueryCompiler,
} from "kysely";
import { resolveDatabaseConfig } from "./config";
import { buildInitialMigration } from "./migrations/001_initial_schema";
import type { Database, DatabaseProvider } from "./types";

function createDryRunDb(provider: DatabaseProvider): {
  db: Kysely<Database>;
  queries: string[];
} {
  const queries: string[] = [];
  const baseDriver = new DummyDriver();
  const capturingDriver: Driver = {
    init: () => baseDriver.init(),
    acquireConnection: async () => {
      const conn = await baseDriver.acquireConnection();
      return {
        executeQuery: async (compiledQuery) => {
          queries.push(compiledQuery.sql);
          return conn.executeQuery(compiledQuery);
        },
        streamQuery: (compiledQuery, chunkSize) => conn.streamQuery(compiledQuery, chunkSize),
      };
    },
    beginTransaction: () => baseDriver.beginTransaction(),
    commitTransaction: () => baseDriver.commitTransaction(),
    rollbackTransaction: () => baseDriver.rollbackTransaction(),
    releaseConnection: () => baseDriver.releaseConnection(),
    destroy: () => baseDriver.destroy(),
  };

  const dialect =
    provider === "mysql"
      ? {
          createAdapter: () => new MysqlAdapter(),
          createDriver: () => capturingDriver,
          createIntrospector: (db: Kysely<unknown>) => new MysqlIntrospector(db),
          createQueryCompiler: () => new MysqlQueryCompiler(),
        }
      : {
          createAdapter: () => new PostgresAdapter(),
          createDriver: () => capturingDriver,
          createIntrospector: (db: Kysely<unknown>) => new PostgresIntrospector(db),
          createQueryCompiler: () => new PostgresQueryCompiler(),
        };

  return { db: new Kysely<Database>({ dialect }), queries };
}

async function verify() {
  // 1. Verify environment config resolver switches cleanly
  const prevProvider = process.env.DATABASE_PROVIDER;
  const prevUrl = process.env.DATABASE_URL;

  process.env.DATABASE_PROVIDER = "postgresql";
  process.env.DATABASE_URL = "postgresql://user:pass@localhost:5432/db";
  const pgCfg = resolveDatabaseConfig();
  if (pgCfg.provider !== "postgresql") throw new Error("Failed to resolve postgresql provider");

  process.env.DATABASE_PROVIDER = "mysql";
  process.env.DATABASE_URL = "mysql://user:pass@localhost:3306/db";
  const mysqlCfg = resolveDatabaseConfig();
  if (mysqlCfg.provider !== "mysql") throw new Error("Failed to resolve mysql provider");

  process.env.DATABASE_PROVIDER = prevProvider;
  process.env.DATABASE_URL = prevUrl;

  // 2. Verify up & down DDL compiles for both PostgreSQL and MySQL
  for (const provider of ["postgresql", "mysql"] as const) {
    const { db, queries } = createDryRunDb(provider);
    const migration = buildInitialMigration(provider);
    await migration.up(db);
    const upCount = queries.length;
    await migration.down(db);
    const downCount = queries.length - upCount;
    await db.destroy();

    if (upCount < 15 || downCount !== 8) {
      throw new Error(
        `Unexpected DDL statement count for ${provider}: up=${upCount}, down=${downCount}`
      );
    }
    console.log(`[verify-dialects] ${provider}: compiled ${upCount} UP and ${downCount} DOWN DDL statements OK.`);
  }
}

verify().catch((err) => {
  console.error("[verify-dialects] FAILED:", err);
  process.exit(1);
});
