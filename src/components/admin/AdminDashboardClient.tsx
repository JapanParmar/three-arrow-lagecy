"use client";

import {
  Activity,
  FileQuestion,
  Loader2,
  LogOut,
  MessageSquareQuote,
  PhoneCall,
  Rocket,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaqManager } from "./FaqManager";
import { IpoManager } from "./IpoManager";
import { LeadsManager } from "./LeadsManager";
import { SettingsManager } from "./SettingsManager";
import { TestimonialManager } from "./TestimonialManager";

export type AdminTab = "faqs" | "ipos" | "testimonials" | "leads" | "logs" | "settings";

interface AdminInfo {
  id: number;
  email: string;
  name: string;
  role: string;
}

const tabs: Array<{ id: AdminTab; label: string; icon: typeof FileQuestion }> = [
  { id: "faqs", label: "FAQs", icon: FileQuestion },
  { id: "ipos", label: "IPO Listings", icon: Rocket },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "leads", label: "Leads", icon: PhoneCall },
  { id: "logs", label: "Activity Logs", icon: Activity },
  { id: "settings", label: "Settings", icon: Settings },
];

export function AdminDashboardClient({
  admin,
  dbProvider,
}: {
  admin: AdminInfo;
  dbProvider: string;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("faqs");
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="craft-shell space-y-6 py-6">
      {/* Top Bar */}
      <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-xl)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-xs font-semibold text-[#030302]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Admin Control Centre • DB: {dbProvider.toUpperCase()}</span>
          </div>
          <h1 className="mt-2.5 font-serif-display text-2xl sm:text-3xl font-medium text-[#030302]">
            Three Arrows Legacy — Content &amp; Leads
          </h1>
          <p className="mt-1 text-sm text-[#41413f]">
            Signed in as <strong className="text-[#030302]">{admin.name}</strong> ({admin.email})
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-5 py-2.5 text-sm font-semibold text-[#030302] hover:bg-[#efefef] craft-transition cursor-pointer self-start md:self-auto"
        >
          {loggingOut ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{loggingOut ? "Signing Out..." : "Sign Out"}</span>
        </button>
      </div>

      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Admin Management Modules"
        className="flex flex-wrap gap-2 rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-2 shadow-[var(--shadow-md)]"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold craft-transition cursor-pointer ${
                selected
                  ? "bg-[#030302] text-[#ffffff]"
                  : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Module Container */}
      <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 shadow-[var(--shadow-xl)]">
        {activeTab === "faqs" ? (
          <FaqManager />
        ) : activeTab === "ipos" ? (
          <IpoManager />
        ) : activeTab === "testimonials" ? (
          <TestimonialManager />
        ) : activeTab === "leads" ? (
          <LeadsManager />
        ) : activeTab === "settings" ? (
          <SettingsManager />
        ) : (
          <p className="text-sm text-[#41413f]">
            Selected module: <strong className="text-[#030302]">{activeTab}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
