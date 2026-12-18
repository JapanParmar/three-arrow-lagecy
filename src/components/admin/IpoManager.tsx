"use client";

import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { AdminIpoRecord, IpoStatus } from "@/lib/ipo-types";

export function IpoManager() {
  const [ipos, setIpos] = useState<AdminIpoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | IpoStatus>("all");

  // Form state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [category, setCategory] = useState<"Mainboard" | "SME">("Mainboard");
  const [status, setStatus] = useState<IpoStatus>("open");
  const [openDate, setOpenDate] = useState("");
  const [closeDate, setCloseDate] = useState("");
  const [priceBand, setPriceBand] = useState("");
  const [lotSize, setLotSize] = useState("");
  const [issueSize, setIssueSize] = useState("");
  const [listingDate, setListingDate] = useState("");
  const [exchange, setExchange] = useState("NSE / BSE");
  const [summary, setSummary] = useState("");
  const [extraNotes, setExtraNotes] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadIpos = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/ipos", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load IPO listings.");
        return;
      }
      setIpos(json.ipos || []);
      if (editingId === null) {
        setDisplayOrder((json.ipos?.length || 0) + 1);
      }
    } catch {
      setError("Network error loading IPO listings.");
    } finally {
      setLoading(false);
    }
  }, [editingId]);

  useEffect(() => {
    loadIpos();
  }, [loadIpos]);

  function resetForm(nextOrder?: number) {
    setEditingId(null);
    setCompanyName("");
    setCategory("Mainboard");
    setStatus("open");
    setOpenDate("");
    setCloseDate("");
    setPriceBand("");
    setLotSize("");
    setIssueSize("");
    setListingDate("");
    setExchange("NSE / BSE");
    setSummary("");
    setExtraNotes("");
    setDisplayOrder(nextOrder ?? ipos.length + 1);
    setIsPublished(true);
    setIsVisible(true);
  }

  function startEdit(ipo: AdminIpoRecord) {
    setEditingId(ipo.numericId);
    setCompanyName(ipo.companyName);
    setCategory(ipo.category);
    setStatus(ipo.status);
    setOpenDate(ipo.openDate);
    setCloseDate(ipo.closeDate);
    setPriceBand(ipo.priceBand);
    setLotSize(ipo.lotSize);
    setIssueSize(ipo.issueSize);
    setListingDate(ipo.listingDate);
    setExchange(ipo.exchange);
    setSummary(ipo.summary || "");
    setExtraNotes(ipo.extraNotes || "");
    setDisplayOrder(ipo.displayOrder);
    setIsPublished(ipo.isPublished);
    setIsVisible(ipo.isVisible);
    setError("");
    setStatusMsg("");
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setStatusMsg("");

    try {
      const url = editingId ? `/api/admin/ipos/${editingId}` : "/api/admin/ipos";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          category,
          status,
          openDate,
          closeDate,
          priceBand,
          lotSize,
          issueSize,
          listingDate,
          exchange,
          summary: summary.trim() || (editingId ? null : undefined),
          extraNotes: extraNotes.trim() || (editingId ? null : undefined),
          displayOrder: Number(displayOrder) || 0,
          isPublished,
          isVisible,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to save IPO listing.");
        return;
      }

      setStatusMsg(
        editingId
          ? "IPO listing updated and synchronized with frontend."
          : "IPO listing created and synchronized with frontend."
      );
      resetForm(ipos.length + (editingId ? 1 : 2));
      await loadIpos();
    } catch {
      setError("Network error saving IPO listing.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleField(ipo: AdminIpoRecord, field: "isPublished" | "isVisible") {
    const nextVal = !ipo[field];
    const res = await fetch(`/api/admin/ipos/${ipo.numericId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextVal }),
    });
    if (res.ok) {
      setStatusMsg(`Updated ${ipo.companyName} (${field === "isPublished" ? "publish state" : "visibility"}).`);
      await loadIpos();
    } else {
      setError("Failed to update IPO listing state.");
    }
  }

  async function handleDelete(ipo: AdminIpoRecord) {
    if (!window.confirm(`Delete IPO listing "${ipo.companyName}"?`)) return;
    const res = await fetch(`/api/admin/ipos/${ipo.numericId}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMsg(`Deleted IPO "${ipo.companyName}".`);
      if (editingId === ipo.numericId) resetForm();
      await loadIpos();
    } else {
      setError("Failed to delete IPO listing.");
    }
  }

  async function moveOrder(index: number, direction: -1 | 1) {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= ipos.length) return;
    const reordered = [...ipos];
    const [item] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, item);
    setIpos(reordered);

    const res = await fetch("/api/admin/ipos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: reordered.map((i) => i.numericId) }),
    });
    if (res.ok) {
      setStatusMsg("IPO listing order updated.");
      await loadIpos();
    } else {
      setError("Failed to reorder IPO listings.");
      await loadIpos();
    }
  }

  const visibleIpos =
    filterStatus === "all" ? ipos : ipos.filter((i) => i.status === filterStatus);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efefef] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#030302]">IPO Information &amp; Listings</h2>
          <p className="text-sm text-[#41413f]">
            Manage Open, Upcoming, and Closed IPOs. Published &amp; visible entries synchronize with the homepage and /ipo-centre.
          </p>
        </div>
        <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
          {ipos.filter((i) => i.isPublished && i.isVisible).length} Live / {ipos.length} Total
        </span>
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

      {/* Add / Edit IPO Form */}
      <form
        onSubmit={handleSave}
        className="rounded-[20px] border border-[#e1e1e1] bg-[#f7f7f7]/70 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#030302]">
            {editingId ? `Editing IPO #${editingId}` : "Add New IPO Listing"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => resetForm()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#41413f] hover:text-[#030302] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-xs font-semibold text-[#030302] mb-1">Company Name *</label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Acme Capital Ltd"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as "Mainboard" | "SME")}
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            >
              <option value="Mainboard">Mainboard</option>
              <option value="SME">SME</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Status *</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as IpoStatus)}
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            >
              <option value="open">Open</option>
              <option value="upcoming">Upcoming</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Opening Date *</label>
            <input
              type="text"
              required
              value={openDate}
              onChange={(e) => setOpenDate(e.target.value)}
              placeholder="e.g. 22 Dec 2026"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Closing Date *</label>
            <input
              type="text"
              required
              value={closeDate}
              onChange={(e) => setCloseDate(e.target.value)}
              placeholder="e.g. 24 Dec 2026"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Price Band *</label>
            <input
              type="text"
              required
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value)}
              placeholder="e.g. ₹210 – ₹222"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Lot Size *</label>
            <input
              type="text"
              required
              value={lotSize}
              onChange={(e) => setLotSize(e.target.value)}
              placeholder="e.g. 65 Shares"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Issue Size *</label>
            <input
              type="text"
              required
              value={issueSize}
              onChange={(e) => setIssueSize(e.target.value)}
              placeholder="e.g. ₹850 Cr"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Listing Date *</label>
            <input
              type="text"
              required
              value={listingDate}
              onChange={(e) => setListingDate(e.target.value)}
              placeholder="e.g. 30 Dec 2026"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Exchange *</label>
            <input
              type="text"
              required
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
              placeholder="NSE / BSE"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Display Order</label>
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Short Summary</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g. Book Built Issue • Fresh Issue + OFS"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">
              Additional Prospectus / Notes (shown in Details modal)
            </label>
            <input
              type="text"
              value={extraNotes}
              onChange={(e) => setExtraNotes(e.target.value)}
              placeholder="e.g. Retail quota 35%, UPI cut-off 5:00 PM"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#030302] cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-4 h-4 accent-[#030302]"
            />
            <span>Published</span>
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#030302] cursor-pointer">
            <input
              type="checkbox"
              checked={isVisible}
              onChange={(e) => setIsVisible(e.target.checked)}
              className="w-4 h-4 accent-[#030302]"
            />
            <span>Visible on Website</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          <span>{editingId ? "Save IPO Changes" : "Add IPO Listing"}</span>
        </button>
      </form>

      {/* Filter & List */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "open", "upcoming", "closed"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase cursor-pointer ${
                filterStatus === st
                  ? "bg-[#030302] text-[#ffffff]"
                  : "bg-[#f7f7f7] text-[#41413f] hover:bg-[#efefef]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-[#41413f]">Loading IPO listings...</div>
        ) : visibleIpos.length === 0 ? (
          <div className="rounded-[16px] border border-[#e1e1e1] p-8 text-center text-sm text-[#41413f]">
            No admin-managed IPO listings yet. When empty, the public IPO Centre falls back to the live NSE public feed.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleIpos.map((ipo) => {
              const globalIdx = ipos.findIndex((i) => i.numericId === ipo.numericId);
              return (
                <div
                  key={ipo.numericId}
                  className="rounded-[18px] border border-[#e1e1e1] bg-[#ffffff] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#fde99b]/70 px-2.5 py-0.5 text-[11px] font-semibold">
                        #{ipo.displayOrder}
                      </span>
                      <span className="rounded-full bg-[#efefef] px-2.5 py-0.5 text-[11px] font-semibold uppercase">
                        {ipo.status}
                      </span>
                      <span className="text-xs font-medium text-[#41413f]">
                        {ipo.category} • {ipo.exchange}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          ipo.isPublished ? "bg-[#9bd8a9]/55 text-[#030302]" : "bg-[#ff4500]/15 text-[#ff4500]"
                        }`}
                      >
                        {ipo.isPublished ? "Published" : "Draft"}
                      </span>
                      {!ipo.isVisible && (
                        <span className="rounded-full bg-[#efefef] px-2.5 py-0.5 text-[11px] font-semibold text-[#41413f]">
                          Hidden
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-[#030302]">{ipo.companyName}</h4>
                    <p className="text-xs text-[#41413f]">
                      Dates: {ipo.openDate} – {ipo.closeDate} • Price: {ipo.priceBand} • Lot: {ipo.lotSize} • Size: {ipo.issueSize}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {filterStatus === "all" && (
                      <>
                        <button
                          type="button"
                          onClick={() => moveOrder(globalIdx, -1)}
                          disabled={globalIdx <= 0}
                          className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveOrder(globalIdx, 1)}
                          disabled={globalIdx >= ipos.length - 1}
                          className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleField(ipo, "isPublished")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{ipo.isPublished ? "Unpublish" : "Publish"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleField(ipo, "isVisible")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                    >
                      {ipo.isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{ipo.isVisible ? "Hide" : "Show"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(ipo)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ipo)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#ff4500]/30 text-[#ff4500] px-3 py-1.5 text-xs font-semibold hover:bg-[#ff4500]/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
