import type { DatabaseProvider } from "./types";

export interface DatabaseConfig {
  provider: DatabaseProvider;
  url: string;
  ssl: boolean;
}

/**
 * Resolves and validates the active database provider and connection string from environment variables.
 */
export function resolveDatabaseConfig(): DatabaseConfig {
  const rawProvider = (process.env.DATABASE_PROVIDER || "").trim().toLowerCase();
  const url = (process.env.DATABASE_URL || "").trim();

  if (!url) {
    throw new Error(
      "DATABASE_URL is not configured. Set DATABASE_PROVIDER (postgresql | mysql) and DATABASE_URL in your environment."
    );
  }

  let provider: DatabaseProvider;
  if (rawProvider === "mysql") {
    provider = "mysql";
  } else if (rawProvider === "postgresql" || rawProvider === "postgres") {
    provider = "postgresql";
  } else if (!rawProvider) {
    if (url.startsWith("mysql://")) {
      provider = "mysql";
    } else if (url.startsWith("postgresql://") || url.startsWith("postgres://")) {
      provider = "postgresql";
    } else {
      throw new Error(
        "Unable to infer DATABASE_PROVIDER from DATABASE_URL. Set DATABASE_PROVIDER=postgresql or DATABASE_PROVIDER=mysql."
      );
    }
  } else {
    throw new Error(
      `Unsupported DATABASE_PROVIDER "${rawProvider}". Supported values: "postgresql", "mysql".`
    );
  }

  const ssl = (process.env.DATABASE_SSL || "").trim().toLowerCase() === "true";
  return { provider, url, ssl };
}

export function isDatabaseConfigured(): boolean {
  return Boolean((process.env.DATABASE_URL || "").trim());
}
