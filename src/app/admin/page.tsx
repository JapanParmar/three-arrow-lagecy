import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getDbProvider, isDatabaseConfigured } from "@/db";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await requireAdminPage();
  const dbProvider = isDatabaseConfigured() ? getDbProvider() : "unconfigured";

  return <AdminDashboardClient admin={admin} dbProvider={dbProvider} />;
}
