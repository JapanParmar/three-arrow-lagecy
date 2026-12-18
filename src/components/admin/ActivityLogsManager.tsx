"use client";

import { RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface AdminActivityLog {
  id: number;
  adminIdentifier: string;
  action: string;
  entityType: string;
  entityId: string | null;
  description: string;
  ipAddress: string | null;
  createdAt: string | null;
}

const entityFilters = [
  { id: "all", label: "All Events" },
  { id: "auth", label: "Auth (Login/Logout)" },
  { id: "faq", label: "FAQs" },
  { id: "ipo", label: "IPOs" },
  { id: "testimonial", label: "Testimonials" },
  { id: "settings", label: "Settings" },
];

function badgeStyle(action: string): string {
  if (action.includes("FAILED") || action.includes("DELETE")) {
    return "bg-[#ff4500]/15 text-[#ff4500]";
  }
  if (action.includes("CREATE") || action.includes("LOGIN_SUCCESS")) {
    return "bg-[#9bd8a9]/55 text-[#030302]";
  }
  if (action.includes("UPDATE")) {
    return "bg-[#fde99b]/70 text-[#030302]";
  }
  return "bg-[#efefef] text-[#41413f]";
}

export function ActivityLogsManager() {
  const [logs, setLogs] = useState<AdminActivityLog[]>([]);
  const [entityType, setEntityType] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/admin/activity-logs?entityType=${encodeURIComponent(entityType)}`,
        { cache: "no-store" }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load activity logs.");
        return;
      }
      setLogs(json.logs || []);
    } catch {
      setError("Network error loading activity logs.");
    } finally {
      setLoading(false);
    }
  }, [entityType]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efefef] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#030302]">Admin Activity Logs</h2>
          <p className="text-sm text-[#41413f]">
            Audit trail of login/logout events, failed login attempts, and all FAQ, IPO, and Testimonial modifications.
          </p>
        </div>
        <button
          type="button"
          onClick={loadLogs}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2 text-xs font-semibold hover:bg-[#efefef] cursor-pointer self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh ({logs.length})</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {entityFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setEntityType(f.id)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
              entityType === f.id
                ? "bg-[#030302] text-[#ffffff]"
                : "bg-[#f7f7f7] text-[#41413f] hover:bg-[#efefef]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <div role="alert" className="rounded-[14px] border border-[#ff4500]/35 bg-[#ff4500]/10 px-4 py-3 text-sm text-[#030302]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-sm text-[#41413f]">Loading activity logs...</div>
      ) : logs.length === 0 ? (
        <div className="rounded-[16px] border border-[#e1e1e1] p-8 text-center text-sm text-[#41413f]">
          No activity records found for this filter.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#efefef] text-xs uppercase text-[#41413f]">
                <th className="py-3 pr-4">Action</th>
                <th className="py-3 pr-4">Admin</th>
                <th className="py-3 pr-4">Description</th>
                <th className="py-3 pr-4">IP</th>
                <th className="py-3 pr-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efefef]">
              {logs.map((log) => (
                <tr key={log.id} className="align-top">
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle(
                        log.action
                      )}`}
                    >
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#030302]">
                    {log.adminIdentifier}
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#41413f] max-w-md">{log.description}</td>
                  <td className="py-3 pr-4 text-xs text-[#41413f] whitespace-nowrap">
                    {log.ipAddress || "—"}
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#41413f] whitespace-nowrap">
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "medium",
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
