"use client";

import { Check, Loader2, Save } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export function SettingsManager() {
  const [dematAccountUrl, setDematAccountUrl] = useState("");
  const [leadNotificationEmail, setLeadNotificationEmail] = useState("");
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/settings", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load settings.");
        return;
      }
      setDematAccountUrl(json.settings?.dematAccountUrl || "");
      setLeadNotificationEmail(json.settings?.leadNotificationEmail || "");
      setSmtpConfigured(Boolean(json.settings?.smtpConfigured));
    } catch {
      setError("Network error loading settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setStatusMsg("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dematAccountUrl, leadNotificationEmail }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to save settings.");
        return;
      }
      setStatusMsg("Lead redirect URL & notification email saved.");
    } catch {
      setError("Network error saving settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-[#efefef] pb-4">
        <h2 className="text-xl font-bold text-[#030302]">Lead Redirect &amp; Email Settings</h2>
        <p className="text-sm text-[#41413f]">
          Override environment defaults (`DEMAT_ACCOUNT_URL`, `LEAD_NOTIFICATION_EMAIL`) safely from the admin panel. SMTP credentials remain secured in server environment variables.
        </p>
      </div>

      {error && (
        <div role="alert" className="rounded-[14px] border border-[#ff4500]/35 bg-[#ff4500]/10 px-4 py-3 text-sm text-[#030302]">
          {error}
        </div>
      )}
      {statusMsg && (
        <div className="rounded-[14px] border border-[#9bd8a9] bg-[#9bd8a9]/25 px-4 py-3 text-sm font-medium text-[#030302] flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{statusMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="py-8 text-sm text-[#41413f]">Loading settings...</div>
      ) : (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-3 text-xs text-[#41413f]">
            SMTP Transport Status:{" "}
            <strong className={smtpConfigured ? "text-[#0b6e27]" : "text-[#ff4500]"}>
              {smtpConfigured ? "Configured via environment (SMTP_HOST)" : "Not configured (set SMTP_HOST, SMTP_USER, SMTP_PASS in .env)"}
            </strong>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">
              Demat Account Opening Redirect URL
            </label>
            <input
              type="text"
              value={dematAccountUrl}
              onChange={(e) => setDematAccountUrl(e.target.value)}
              placeholder="https://www.nuvamawealth.com/ or /open-account"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
            <p className="mt-1 text-xs text-[#41413f]">
              Visitors are automatically redirected to this URL after entering and storing their mobile number.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">
              Lead Notification Recipient Email
            </label>
            <input
              type="email"
              value={leadNotificationEmail}
              onChange={(e) => setLeadNotificationEmail(e.target.value)}
              placeholder="advisory@threearrowlegacy.com"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Settings</span>
          </button>
        </form>
      )}
    </div>
  );
}
