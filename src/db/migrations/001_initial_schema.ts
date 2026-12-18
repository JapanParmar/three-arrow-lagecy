import { type CreateIndexBuilder, type Kysely, sql } from "kysely";
import type { DatabaseProvider } from "../types";

export function buildInitialMigration(provider: DatabaseProvider) {
  const dt = provider === "mysql" ? "datetime" : "timestamptz";

  // Helper: in MySQL, `serial` is BIGINT UNSIGNED which breaks FK compatibility with `integer`.
  // Using `integer` + `autoIncrement()` on MySQL keeps PKs as signed INT matching FK columns.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const addPrimaryId = (table: any) =>
    provider === "mysql"
      ? table.addColumn("id", "integer", (col: { autoIncrement: () => { primaryKey: () => unknown } }) =>
          col.autoIncrement().primaryKey()
        )
      : table.addColumn("id", "serial", (col: { primaryKey: () => unknown }) => col.primaryKey());

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const safeCreateIndex = (builder: CreateIndexBuilder<any>) =>
    provider === "postgresql" ? builder.ifNotExists() : builder;

  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async up(db: Kysely<any>): Promise<void> {
      // 1. admin_users
      await addPrimaryId(db.schema.createTable("admin_users").ifNotExists())
        .addColumn("email", "varchar(191)", (col: { notNull: () => { unique: () => unknown } }) =>
          col.notNull().unique()
        )
        .addColumn("name", "varchar(150)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("password_hash", "varchar(255)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "role",
          "varchar(50)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("admin")
        )
        .addColumn(
          "is_active",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(true)
        )
        .addColumn("last_login_at", dt)
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn(
          "updated_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();

      // 2. admin_sessions
      await addPrimaryId(db.schema.createTable("admin_sessions").ifNotExists())
        .addColumn("admin_user_id", "integer", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("token_hash", "varchar(191)", (col: { notNull: () => { unique: () => unknown } }) =>
          col.notNull().unique()
        )
        .addColumn("ip_address", "varchar(64)")
        .addColumn("user_agent", "varchar(255)")
        .addColumn("expires_at", dt, (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addForeignKeyConstraint(
          "fk_admin_sessions_user",
          ["admin_user_id"],
          "admin_users",
          ["id"],
          (cb: { onDelete: (action: string) => unknown }) => cb.onDelete("cascade")
        )
        .execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_admin_sessions_user_id").on("admin_sessions").column("admin_user_id")
      ).execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_admin_sessions_expires_at").on("admin_sessions").column("expires_at")
      ).execute();

      // 3. faqs
      await addPrimaryId(db.schema.createTable("faqs").ifNotExists())
        .addColumn("category", "varchar(120)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("question", "varchar(500)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("answer", "text", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "display_order",
          "integer",
          (col: { notNull: () => { defaultTo: (v: number) => unknown } }) =>
            col.notNull().defaultTo(0)
        )
        .addColumn(
          "is_published",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(true)
        )
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn(
          "updated_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();

      await safeCreateIndex(
        db.schema
          .createIndex("idx_faqs_published_order")
          .on("faqs")
          .columns(["is_published", "display_order"])
      ).execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_faqs_category").on("faqs").column("category")
      ).execute();

      // 4. ipo_listings
      await addPrimaryId(db.schema.createTable("ipo_listings").ifNotExists())
        .addColumn("slug", "varchar(191)", (col: { notNull: () => { unique: () => unknown } }) =>
          col.notNull().unique()
        )
        .addColumn("company_name", "varchar(255)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "category",
          "varchar(50)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("Mainboard")
        )
        .addColumn(
          "status",
          "varchar(32)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("upcoming")
        )
        .addColumn("open_date", "varchar(80)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("close_date", "varchar(80)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("price_band", "varchar(120)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("lot_size", "varchar(120)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("issue_size", "varchar(120)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("listing_date", "varchar(80)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "exchange",
          "varchar(80)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("NSE / BSE")
        )
        .addColumn("summary", "text")
        .addColumn("details_json", "text")
        .addColumn(
          "display_order",
          "integer",
          (col: { notNull: () => { defaultTo: (v: number) => unknown } }) =>
            col.notNull().defaultTo(0)
        )
        .addColumn(
          "is_published",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(true)
        )
        .addColumn(
          "is_visible",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(true)
        )
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn(
          "updated_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();

      await safeCreateIndex(
        db.schema
          .createIndex("idx_ipo_pub_vis_status_order")
          .on("ipo_listings")
          .columns(["is_published", "is_visible", "status", "display_order"])
      ).execute();

      // 5. testimonials
      await addPrimaryId(db.schema.createTable("testimonials").ifNotExists())
        .addColumn("customer_name", "varchar(150)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("designation", "varchar(191)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("quote", "text", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("avatar_url", "varchar(500)")
        .addColumn(
          "card_theme",
          "varchar(40)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("dark")
        )
        .addColumn(
          "display_order",
          "integer",
          (col: { notNull: () => { defaultTo: (v: number) => unknown } }) =>
            col.notNull().defaultTo(0)
        )
        .addColumn(
          "is_published",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(true)
        )
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn(
          "updated_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();

      await safeCreateIndex(
        db.schema
          .createIndex("idx_testimonials_published_order")
          .on("testimonials")
          .columns(["is_published", "display_order"])
      ).execute();

      // 6. customer_leads
      await addPrimaryId(db.schema.createTable("customer_leads").ifNotExists())
        .addColumn("phone", "varchar(32)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("name", "varchar(150)")
        .addColumn("email", "varchar(191)")
        .addColumn("service", "varchar(150)")
        .addColumn("message", "text")
        .addColumn(
          "source",
          "varchar(64)",
          (col: { notNull: () => { defaultTo: (v: string) => unknown } }) =>
            col.notNull().defaultTo("hero_callback")
        )
        .addColumn(
          "email_notified",
          "boolean",
          (col: { notNull: () => { defaultTo: (v: boolean) => unknown } }) =>
            col.notNull().defaultTo(false)
        )
        .addColumn("redirect_url", "varchar(500)")
        .addColumn("ip_address", "varchar(64)")
        .addColumn(
          "submitted_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_customer_leads_submitted_at").on("customer_leads").column("submitted_at")
      ).execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_customer_leads_phone").on("customer_leads").column("phone")
      ).execute();

      // 7. admin_activity_logs
      await addPrimaryId(db.schema.createTable("admin_activity_logs").ifNotExists())
        .addColumn("admin_user_id", "integer")
        .addColumn("admin_identifier", "varchar(191)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("action", "varchar(64)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("entity_type", "varchar(64)", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("entity_id", "varchar(64)")
        .addColumn("description", "text", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn("ip_address", "varchar(64)")
        .addColumn(
          "created_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addForeignKeyConstraint(
          "fk_activity_logs_admin_user",
          ["admin_user_id"],
          "admin_users",
          ["id"],
          (cb: { onDelete: (action: string) => unknown }) => cb.onDelete("set null")
        )
        .execute();

      await safeCreateIndex(
        db.schema.createIndex("idx_activity_logs_created_at").on("admin_activity_logs").column("created_at")
      ).execute();

      await safeCreateIndex(
        db.schema
          .createIndex("idx_activity_logs_action_entity")
          .on("admin_activity_logs")
          .columns(["action", "entity_type"])
      ).execute();

      // 8. site_settings
      await addPrimaryId(db.schema.createTable("site_settings").ifNotExists())
        .addColumn("setting_key", "varchar(120)", (col: { notNull: () => { unique: () => unknown } }) =>
          col.notNull().unique()
        )
        .addColumn("setting_value", "text", (col: { notNull: () => unknown }) => col.notNull())
        .addColumn(
          "updated_at",
          dt,
          (col: { notNull: () => { defaultTo: (v: unknown) => unknown } }) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .execute();
    },

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async down(db: Kysely<any>): Promise<void> {
      await db.schema.dropTable("site_settings").ifExists().execute();
      await db.schema.dropTable("admin_activity_logs").ifExists().execute();
      await db.schema.dropTable("customer_leads").ifExists().execute();
      await db.schema.dropTable("testimonials").ifExists().execute();
      await db.schema.dropTable("ipo_listings").ifExists().execute();
      await db.schema.dropTable("faqs").ifExists().execute();
      await db.schema.dropTable("admin_sessions").ifExists().execute();
      await db.schema.dropTable("admin_users").ifExists().execute();
    },
  };
}
