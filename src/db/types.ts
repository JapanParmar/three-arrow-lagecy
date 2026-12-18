import type { Generated, Insertable, Selectable, Updateable } from "kysely";

export type DatabaseProvider = "postgresql" | "mysql";

export interface AdminUsersTable {
  id: Generated<number>;
  email: string;
  name: string;
  password_hash: string;
  role: string;
  is_active: boolean | number;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface AdminSessionsTable {
  id: Generated<number>;
  admin_user_id: number;
  token_hash: string;
  ip_address: string | null;
  user_agent: string | null;
  expires_at: Date;
  created_at: Date;
}

export interface FaqsTable {
  id: Generated<number>;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  is_published: boolean | number;
  created_at: Date;
  updated_at: Date;
}

export interface IpoListingsTable {
  id: Generated<number>;
  slug: string;
  company_name: string;
  category: string; // "Mainboard" | "SME"
  status: string; // "open" | "upcoming" | "closed"
  open_date: string;
  close_date: string;
  price_band: string;
  lot_size: string;
  issue_size: string;
  listing_date: string;
  exchange: string;
  summary: string | null;
  details_json: string | null;
  display_order: number;
  is_published: boolean | number;
  is_visible: boolean | number;
  created_at: Date;
  updated_at: Date;
}

export interface TestimonialsTable {
  id: Generated<number>;
  customer_name: string;
  designation: string;
  quote: string;
  avatar_url: string | null;
  card_theme: string;
  display_order: number;
  is_published: boolean | number;
  created_at: Date;
  updated_at: Date;
}

export interface CustomerLeadsTable {
  id: Generated<number>;
  phone: string;
  name: string | null;
  email: string | null;
  service: string | null;
  message: string | null;
  source: string;
  email_notified: boolean | number;
  redirect_url: string | null;
  ip_address: string | null;
  submitted_at: Date;
  created_at: Date;
}

export interface AdminActivityLogsTable {
  id: Generated<number>;
  admin_user_id: number | null;
  admin_identifier: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  description: string;
  ip_address: string | null;
  created_at: Date;
}

export interface SiteSettingsTable {
  id: Generated<number>;
  setting_key: string;
  setting_value: string;
  updated_at: Date;
}

export interface Database {
  admin_users: AdminUsersTable;
  admin_sessions: AdminSessionsTable;
  faqs: FaqsTable;
  ipo_listings: IpoListingsTable;
  testimonials: TestimonialsTable;
  customer_leads: CustomerLeadsTable;
  admin_activity_logs: AdminActivityLogsTable;
  site_settings: SiteSettingsTable;
}

export type AdminUserRow = Selectable<AdminUsersTable>;
export type NewAdminUser = Insertable<AdminUsersTable>;
export type AdminUserUpdate = Updateable<AdminUsersTable>;

export type AdminSessionRow = Selectable<AdminSessionsTable>;
export type FaqRow = Selectable<FaqsTable>;
export type IpoListingRow = Selectable<IpoListingsTable>;
export type TestimonialRow = Selectable<TestimonialsTable>;
export type CustomerLeadRow = Selectable<CustomerLeadsTable>;
export type AdminActivityLogRow = Selectable<AdminActivityLogsTable>;
export type SiteSettingRow = Selectable<SiteSettingsTable>;
