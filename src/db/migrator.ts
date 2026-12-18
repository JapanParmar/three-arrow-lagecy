import "dotenv/config";
import { type Migration, type MigrationProvider, Migrator } from "kysely/migration";
import { destroyDb, getDb } from "./index";
import { buildInitialMigration } from "./migrations/001_initial_schema";
import type { DatabaseProvider } from "./types";

function createMigrationProvider(provider: DatabaseProvider): MigrationProvider {
  const migrations: Record<string, Migration> = {
    "001_initial_schema": buildInitialMigration(provider),
  };

  return {
    async getMigrations() {
      return migrations;
    },
  };
}

export async function runMigrations(direction: "up" | "down" | "status" = "up") {
  const { db, provider } = getDb();
  const migrator = new Migrator({
    db,
    provider: createMigrationProvider(provider),
  });

  if (direction === "status") {
    const info = await migrator.getMigrations();
    return { provider, migrations: info };
  }

  const { error, results } =
    direction === "down" ? await migrator.migrateDown() : await migrator.migrateToLatest();

  if (error) {
    throw error instanceof Error ? error : new Error(String(error));
  }

  return { provider, results: results || [] };
}

async function main() {
  const cmd = (process.argv[2] || "up").toLowerCase();
  if (cmd !== "up" && cmd !== "down" && cmd !== "status") {
    console.error("Usage: tsx src/db/migrator.ts [up|down|status]");
    process.exit(1);
  }

  try {
    const out = await runMigrations(cmd);
    console.log(`[db:migrate:${cmd}] Provider: ${out.provider}`);
    if ("migrations" in out && out.migrations) {
      for (const m of out.migrations) {
        console.log(`  - ${m.name}: ${m.executedAt ? `applied (${m.executedAt.toISOString()})` : "pending"}`);
      }
    }
    if ("results" in out && out.results) {
      if (out.results.length === 0) {
        console.log("  No migrations executed (already up to date / none to roll back).");
      } else {
        for (const r of out.results) {
          console.log(`  - ${r.migrationName} (${r.direction}): ${r.status}`);
        }
      }
    }
  } finally {
    await destroyDb();
  }
}

const isDirectRun =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1]?.includes("migrator");

if (isDirectRun) {
  main().catch((err) => {
    console.error("[db:migrate] Failed:", err);
    process.exit(1);
  });
}
