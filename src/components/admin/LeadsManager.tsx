"use client";

import { MailCheck, MailWarning, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface AdminLead {
  id: number;
  phone: string;
  name: string | null;
  email: string | null;
  service: string | null;
  message: string | null;
  source: string;
  emailNotified: boolean;
  redirectUrl: string | null;
  ipAddress: string | null;
  submittedAt: string | null;
}

export function LeadsManager() {
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load leads.");
        return;
      }
      setLeads(json.leads || []);
    } catch {
      setError("Network error loading leads.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efefef] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#030302]">Customer Leads</h2>
          <p className="text-sm text-[#41413f]">
            Mobile callback numbers and contact enquiries captured securely with timestamps and email delivery status.
          </p>
        </div>
        <button
          type="button"
          onClick={loadLeads}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2 text-xs font-semibold hover:bg-[#efefef] cursor-pointer self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh ({leads.length})</span>
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-[14px] border border-[#ff4500]/35 bg-[#ff4500]/10 px-4 py-3 text-sm text-[#030302]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-sm text-[#41413f]">Loading customer leads...</div>
      ) : leads.length === 0 ? (
        <div className="rounded-[16px] border border-[#e1e1e1] p-8 text-center text-sm text-[#41413f]">
          No leads recorded yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#efefef] text-xs uppercase text-[#41413f]">
                <th className="py-3 pr-4">Mobile / Contact</th>
                <th className="py-3 pr-4">Source / Service</th>
                <th className="py-3 pr-4">Email Alert</th>
                <th className="py-3 pr-4">Submitted At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efefef]">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top">
                  <td className="py-3.5 pr-4">
                    <div className="font-bold text-[#030302]">{lead.phone}</div>
                    {lead.name && <div className="text-xs text-[#41413f]">{lead.name}</div>}
                    {lead.email && <div className="text-xs text-[#0087ff]">{lead.email}</div>}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="inline-block rounded-full bg-[#efefef] px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]">
                      {lead.source}
                    </span>
                    {lead.service && (
                      <div className="mt-1 text-xs font-medium text-[#41413f]">{lead.service}</div>
                    )}
                    {lead.message && (
                      <p className="mt-1 text-xs text-[#41413f] max-w-md line-clamp-2">
                        {lead.message}
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 pr-4">
                    {lead.emailNotified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#9bd8a9]/55 px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]">
                        <MailCheck className="w-3.5 h-3.5" />
                        Sent
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#fde99b]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]">
                        <MailWarning className="w-3.5 h-3.5" />
                        Not Sent (Check SMTP)
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-[#41413f] whitespace-nowrap">
                    {lead.submittedAt
                      ? new Date(lead.submittedAt).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
