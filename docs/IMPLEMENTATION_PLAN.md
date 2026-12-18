# Implementation Plan — Dynamic Content, Admin Panel, Multi-DB & SEO

**Branch:** `feature/dynamic-content-admin` (or `feature/dynamic-content-admin-seo` if preferred)  
**Base Commit:** `a761a9e` (`main`)  
**Scope:** Strictly make **FAQs**, **IPO Information & Listings**, and **Testimonials** dynamic via a secure Admin Panel, add **Lead Management** (mobile number capture + DB storage + SMTP email notification + Demat redirect), **Admin Activity Logs**, **MySQL & PostgreSQL** multi-database architecture with migrations and backup/restore docs, **SEO optimization**, and **Secondary Pages content enrichment**—without altering unrelated homepage sections or rebuilding the app.

---

## 1. Current Codebase Findings

- **Framework:** Next.js `15.3.3` (App Router), React `19.1.0`, TypeScript `5.8.3`, Tailwind CSS `4.1.8`, `lucide-react`, `motion`, `lenis`.
- **Database / ORM:** None currently installed. No database tables or migrations exist.
- **Dynamic Target Sections (Currently Static / Feed-Only):**
  1. **FAQs:** Hardcoded in `src/data/faqs.ts` (`faqs`, `faqCategories`). Consumed in `src/app/page.tsx` (top 5), `src/app/faqs/page.tsx` (`"use client"`), and `src/app/open-account/page.tsx` (filtered by `"Account Opening & KYC"`).
  2. **IPO Listings:** Fetched from `IPO_API_URL` or live NSE public API via `src/app/api/ipo/route.ts`. Consumed in `src/components/HomeInteractive.tsx` (`IpoSpotlight`) and `src/app/ipo-centre/page.tsx` (`"use client"`).
  3. **Testimonials:** Hardcoded inside `src/components/ui/testimonial.tsx` (`ClientFeedback` — 7-card bento layout on `/`).
- **Lead Capture:**
  - `src/components/HeroPhoneCallback.tsx` currently validates phone client-side and redirects to `/contact?phone=...` without saving to a database, emailing, or redirecting to the Demat account URL.
  - `src/app/api/contact/route.ts` validates full contact enquiries and forwards only if `CONTACT_WEBHOOK_URL` is set.
- **SEO Gaps Identified:**
  - Client-only pages (`src/app/faqs/page.tsx`, `src/app/ipo-centre/page.tsx`, `src/app/downloads/page.tsx`, `src/app/services/page.tsx`) cannot export Next.js `metadata` (`title`, `description`, `alternates.canonical`, `openGraph`).
  - Missing JSON-LD structured data (`Organization`/`FinancialService`, `FAQPage`, `BreadcrumbList`).
  - `src/app/robots.ts` should disallow `/admin/` and `/api/`.
  - `src/app/sitemap.ts` should reflect canonical public routes cleanly.
  - Note minor brand spelling consistency (`Three Arrow Legacy` vs `Three Arrows Legacy`) across metadata and page copy.
- **Local Environment Status:**
  - Node `v22.19.0`, npm `10.9.3`.
  - PostgreSQL 18 (`postgresql-x64-18`) is installed and running locally.
  - MySQL server/CLI is not currently installed on this workstation (will need local MySQL or Docker/remote MySQL for live MySQL integration testing, while schema, migrations, and MySQL adapter code will be built and validated for MySQL 8+ compatibility).

---

## 2. Database Architecture (MySQL & PostgreSQL Compatibility)

### Recommended Abstraction Layer: **Kysely (`kysely`) + `pg` + `mysql2`**
Why Kysely instead of Prisma for this requirement:
- Prisma locks a single generated client to one `provider` (`mysql` or `postgresql`) at build time, meaning switching `DATABASE_PROVIDER` via environment variables alone fails without maintaining dual schemas and re-running `prisma generate`.
- **Kysely** supports both `PostgresDialect` (`pg`) and `MysqlDialect` (`mysql2`) behind one strongly typed `Database` TypeScript interface, switching seamlessly at runtime via:
  ```env
  DATABASE_PROVIDER=mysql # or postgresql
  DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DATABASE_NAME"
  ```
- **Version-Controlled Migrations:** `src/db/migrations/` with `up()` and `down()` using Kysely's schema builder + small dialect-safe helpers (`createAutoIncrementId`, `timestampDefaults`), runnable via `npm run db:migrate`, `npm run db:rollback`, and `npm run db:seed`.
- `next.config.ts` will configure `serverExternalPackages: ["pg", "mysql2"]`.

### Core Tables (`6` tables + Kysely migration tracking)
1. `admin_users`: `id`, `email` (unique), `name`, `password_hash`, `role`, `is_active`, `last_login_at`, `created_at`, `updated_at`.
2. `admin_sessions`: `id`, `admin_user_id` (FK -> `admin_users.id` ON DELETE CASCADE), `token_hash` (unique), `ip_address`, `user_agent`, `expires_at`, `created_at`.
3. `faqs`: `id`, `category`, `question`, `answer`, `display_order` (indexed), `is_published` (indexed), `created_at`, `updated_at`.
4. `ipo_listings`: `id`, `slug` (unique), `company_name`, `category` (`Mainboard` | `SME`), `status` (`open` | `upcoming` | `closed`), `open_date`, `close_date`, `price_band`, `lot_size`, `issue_size`, `listing_date`, `exchange`, `summary`, `details_json`, `display_order` (indexed), `is_published` (indexed), `is_visible` (indexed), `created_at`, `updated_at`.
5. `testimonials`: `id`, `customer_name`, `designation`, `quote`, `avatar_url`, `card_theme`, `display_order` (indexed), `is_published` (indexed), `created_at`, `updated_at`.
6. `customer_leads`: `id`, `phone`, `name`, `email`, `service`, `message`, `source` (`hero_callback` | `contact_form` | `open_account`), `email_notified`, `redirect_url`, `ip_address`, `submitted_at`, `created_at`.
7. `admin_activity_logs`: `id`, `admin_user_id` (nullable FK -> `admin_users.id` ON DELETE SET NULL), `admin_identifier`, `action` (e.g. `LOGIN_SUCCESS`, `LOGIN_FAILED`, `LOGOUT`, `FAQ_CREATE`, `IPO_UPDATE`, `TESTIMONIAL_DELETE`), `entity_type`, `entity_id`, `description`, `ip_address`, `created_at` (indexed).

---

## 3. Phased Delivery Plan

| Phase | Goal | Key Deliverables |
|---|---|---|
| **Phase 1** | Project Analysis & Planning | Branch setup, codebase inspection, `docs/IMPLEMENTATION_PLAN.md`, `PROJECT_PROGRESS.md` |
| **Phase 2** | Multi-DB Architecture | Kysely + `pg` + `mysql2`, schema, `up`/`down` migrations, seed script (initial FAQs & Testimonials), backup/restore docs, `.env.example` |
| **Phase 3** | Admin Auth & Security | `scrypt` password hashing, DB-backed `HttpOnly` sessions, rate-limited login, `/admin/login`, `/admin` shell, Zod validation & sanitization |
| **Phase 4** | Dynamic FAQ Management | Admin FAQ CRUD + publish/unpublish + reorder, `/api/faqs` + `/api/admin/faqs`, SSR/sync on `/`, `/faqs`, `/open-account` |
| **Phase 5** | Dynamic IPO Management | Admin IPO CRUD + publish/unpublish + order/visibility, `/api/admin/ipos`, DB-backed `/api/ipo` (with optional NSE feed fallback/sync), sync on `/` & `/ipo-centre` |
| **Phase 6** | Dynamic Testimonials | Admin Testimonial CRUD + image URL/upload + publish/unpublish + reorder, `/api/testimonials` + `/api/admin/testimonials`, sync on `ClientFeedback` preserving bento layout |
| **Phase 7** | Lead Management & Email | Mobile validation, DB persistence (`customer_leads`), `nodemailer` SMTP alerts, configurable Demat URL redirect, admin Leads viewer |
| **Phase 8** | Admin Activity Logs | Audit logging utility integrated across auth + FAQ/IPO/Testimonial mutations + Admin Activity Log table with filters |
| **Phase 9** | SEO & Secondary Pages | Server metadata wrappers (`canonical`, OG, unique titles/descriptions), JSON-LD schema, `robots.ts` & `sitemap.ts` updates, image alt/headings audit, enriched original content on secondary pages |
| **Phase 10** | Final Testing & Docs | End-to-end verification across PostgreSQL & MySQL (if available), regression tests, final README / DB migration & backup guide |
