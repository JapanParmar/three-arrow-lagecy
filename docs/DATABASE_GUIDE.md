# Database Architecture, Migration, Backup & Restore Guide

Three Arrows Legacy uses **Kysely** with native drivers (`pg` for PostgreSQL and `mysql2` for MySQL) so you can switch between **PostgreSQL** and **MySQL** using environment configuration alone—no application code rewrites required.

---

## 1. Environment Configuration

Copy `.env.example` to `.env` (never commit `.env` to Git) and configure your database:

### PostgreSQL Configuration
```env
DATABASE_PROVIDER=postgresql
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/three_arrows_legacy"
DATABASE_SSL=false
```

### MySQL Configuration
```env
DATABASE_PROVIDER=mysql
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/three_arrows_legacy"
DATABASE_SSL=false
```

> Set `DATABASE_SSL=true` when connecting to managed cloud databases (Neon, Supabase, AWS RDS, PlanetScale, DigitalOcean Managed DB, etc.).

---

## 2. Database Schema Overview

Migrations create the following 8 tables with primary keys, foreign keys, indexes, unique constraints, and timestamps:
1. `admin_users` — Admin accounts (`email` unique, `password_hash` scrypt, `role`, `is_active`, `last_login_at`).
2. `admin_sessions` — Server-side session tokens (`token_hash` unique, `admin_user_id` FK -> `admin_users.id` ON DELETE CASCADE, `expires_at`).
3. `faqs` — Dynamic FAQs (`category`, `question`, `answer`, `display_order`, `is_published`).
4. `ipo_listings` — Dynamic IPO listings (`slug` unique, `company_name`, `category`, `status`, dates, pricing, `display_order`, `is_published`, `is_visible`).
5. `testimonials` — Dynamic client testimonials (`customer_name`, `designation`, `quote`, `avatar_url`, `card_theme`, `display_order`, `is_published`).
6. `customer_leads` — Visitor callback & enquiry leads (`phone`, `name`, `email`, `service`, `message`, `source`, `email_notified`, `redirect_url`, `submitted_at`).
7. `admin_activity_logs` — Immutable audit trail (`admin_user_id` FK -> `admin_users.id` ON DELETE SET NULL, `admin_identifier`, `action`, `entity_type`, `entity_id`, `description`, `ip_address`, `created_at`).
8. `site_settings` — Optional admin-configurable overrides (e.g., `demat_account_url`, `lead_notification_email`).

---

## 3. Migration & Seeding Commands

```bash
# Check migration status
npm run db:migrate:status

# Apply all pending migrations (fresh install or incremental update)
npm run db:migrate

# Roll back the most recent migration (WARNING: drops tables created in that migration)
npm run db:migrate:down

# Seed initial admin account, FAQs, and testimonials (idempotent — safe to run repeatedly)
npm run db:seed
```

> **Always back up your production database before running migrations or rollbacks.**

---

## 4. Backup & Restore Procedures

### A. PostgreSQL Backup (`pg_dump`) & Restore (`psql` / `pg_restore`)

**Export (Plain SQL Backup):**
```bash
pg_dump "$DATABASE_URL" --no-owner --no-acl --clean --if-exists -f backup_pg_$(date +%Y%m%d_%H%M%S).sql
```

**Export (Custom Compressed Format — Recommended for Large DBs):**
```bash
pg_dump "$DATABASE_URL" -Fc --no-owner --no-acl -f backup_pg_$(date +%Y%m%d_%H%M%S).dump
```

**Restore (Plain SQL):**
```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f backup_pg_YYYYMMDD_HHMMSS.sql
```

**Restore (Custom Compressed Format):**
```bash
pg_restore --dbname="$DATABASE_URL" --no-owner --no-acl --clean --if-exists backup_pg_YYYYMMDD_HHMMSS.dump
```

### B. MySQL Backup (`mysqldump`) & Restore (`mysql`)

**Export:**
```bash
mysqldump -h HOST -P 3306 -u USER -p \
  --single-transaction --routines --triggers --set-gtid-purged=OFF \
  DATABASE_NAME > backup_mysql_$(date +%Y%m%d_%H%M%S).sql
```

**Restore:**
```bash
mysql -h HOST -P 3306 -u USER -p DATABASE_NAME < backup_mysql_YYYYMMDD_HHMMSS.sql
```

---

## 5. Migrating Between Hosting Providers (or Between MySQL & PostgreSQL)

### Moving to a New Host (Same DB Engine)
1. Provision the new database and create an empty schema/database.
2. Export a full backup from the old provider using `pg_dump` or `mysqldump`.
3. Import the backup into the new provider.
4. Update `DATABASE_PROVIDER` and `DATABASE_URL` in the new hosting environment.
5. Run `npm run db:migrate:status` to confirm all migrations match, then start the app.

### Switching Engines (e.g., PostgreSQL <-> MySQL)
1. Provision the target database and configure `.env` with the target `DATABASE_PROVIDER` and `DATABASE_URL`.
2. Run `npm run db:migrate` on the target database to create identical schema structure.
3. Export table rows as JSON/CSV from the source database (for `admin_users`, `faqs`, `ipo_listings`, `testimonials`, `customer_leads`, `admin_activity_logs`, `site_settings` — note `admin_sessions` does not need migration) and import into the target database, then reset sequence/auto-increment counters (`setval` on PostgreSQL or `ALTER TABLE ... AUTO_INCREMENT` on MySQL).

### Post-Migration Data Verification Checklist
Run row-count and smoke checks after every migration or restore:
```sql
SELECT 'admin_users' AS tbl, COUNT(*) AS cnt FROM admin_users
UNION ALL SELECT 'faqs', COUNT(*) FROM faqs
UNION ALL SELECT 'ipo_listings', COUNT(*) FROM ipo_listings
UNION ALL SELECT 'testimonials', COUNT(*) FROM testimonials
UNION ALL SELECT 'customer_leads', COUNT(*) FROM customer_leads
UNION ALL SELECT 'admin_activity_logs', COUNT(*) FROM admin_activity_logs;
```
Also verify:
- Admin login works at `/admin/login`.
- Published FAQs render on `/faqs` and `/`.
- Published IPOs render on `/ipo-centre` and `/`.
- Published Testimonials render on `/`.
- New test lead inserts cleanly and appears in `/admin`.
