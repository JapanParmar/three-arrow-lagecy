"use client";

import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { TestimonialCardTheme } from "@/data/testimonials";

interface AdminTestimonial {
  id: number;
  customerName: string;
  designation: string;
  quote: string;
  avatarUrl: string | null;
  cardTheme: TestimonialCardTheme;
  displayOrder: number;
  isPublished: boolean;
}

export function TestimonialManager() {
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  // Form state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [designation, setDesignation] = useState("");
  const [quote, setQuote] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [cardTheme, setCardTheme] = useState<TestimonialCardTheme>("dark");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/testimonials", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load testimonials.");
        return;
      }
      setItems(json.testimonials || []);
      if (editingId === null) {
        setDisplayOrder((json.testimonials?.length || 0) + 1);
      }
    } catch {
      setError("Network error loading testimonials.");
    } finally {
      setLoading(false);
    }
  }, [editingId]);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  function resetForm(nextOrder?: number) {
    setEditingId(null);
    setCustomerName("");
    setDesignation("");
    setQuote("");
    setAvatarUrl("");
    setCardTheme("dark");
    setDisplayOrder(nextOrder ?? items.length + 1);
    setIsPublished(true);
  }

  function startEdit(item: AdminTestimonial) {
    setEditingId(item.id);
    setCustomerName(item.customerName);
    setDesignation(item.designation);
    setQuote(item.quote);
    setAvatarUrl(item.avatarUrl || "");
    setCardTheme(item.cardTheme);
    setDisplayOrder(item.displayOrder);
    setIsPublished(item.isPublished);
    setError("");
    setStatusMsg("");
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/uploads", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Image upload failed.");
        return;
      }
      setAvatarUrl(json.url);
      setStatusMsg("Profile image uploaded.");
    } catch {
      setError("Network error uploading image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setStatusMsg("");

    try {
      const url = editingId
        ? `/api/admin/testimonials/${editingId}`
        : "/api/admin/testimonials";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          designation,
          quote,
          avatarUrl: avatarUrl.trim() || null,
          cardTheme,
          displayOrder: Number(displayOrder) || 0,
          isPublished,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to save testimonial.");
        return;
      }

      setStatusMsg(
        editingId
          ? "Testimonial updated and reflected on the homepage."
          : "Testimonial added and reflected on the homepage."
      );
      resetForm(items.length + (editingId ? 1 : 2));
      await loadTestimonials();
    } catch {
      setError("Network error saving testimonial.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(item: AdminTestimonial) {
    const res = await fetch(`/api/admin/testimonials/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    if (res.ok) {
      setStatusMsg(
        `Testimonial for "${item.customerName}" ${!item.isPublished ? "published" : "unpublished"}.`
      );
      await loadTestimonials();
    } else {
      setError("Failed to update testimonial visibility.");
    }
  }

  async function handleDelete(item: AdminTestimonial) {
    if (!window.confirm(`Delete testimonial from "${item.customerName}"?`)) return;
    const res = await fetch(`/api/admin/testimonials/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMsg(`Deleted testimonial from "${item.customerName}".`);
      if (editingId === item.id) resetForm();
      await loadTestimonials();
    } else {
      setError("Failed to delete testimonial.");
    }
  }

  async function moveOrder(index: number, direction: -1 | 1) {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const reordered = [...items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    setItems(reordered);

    const res = await fetch("/api/admin/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: reordered.map((t) => t.id) }),
    });
    if (res.ok) {
      setStatusMsg("Testimonial display order updated.");
      await loadTestimonials();
    } else {
      setError("Failed to persist testimonial order.");
      await loadTestimonials();
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efefef] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#030302]">Testimonials Management</h2>
          <p className="text-sm text-[#41413f]">
            Published testimonials automatically render inside the homepage bento section.
          </p>
        </div>
        <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
          {items.filter((t) => t.isPublished).length} Published / {items.length} Total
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

      {/* Create / Edit Form */}
      <form
        onSubmit={handleSave}
        className="rounded-[20px] border border-[#e1e1e1] bg-[#f7f7f7]/70 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#030302]">
            {editingId ? `Editing Testimonial #${editingId}` : "Add New Testimonial"}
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
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Customer Name *</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Ananya Deshmukh"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">
              Role / Company *
            </label>
            <input
              type="text"
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g. Managing Partner, Horizon Advisory"
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#030302] mb-1">Card Theme</label>
              <select
                value={cardTheme}
                onChange={(e) => setCardTheme(e.target.value as TestimonialCardTheme)}
                className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3 py-2.5 text-sm"
              >
                <option value="mint">Mint / Light</option>
                <option value="blue">Blue Accent</option>
                <option value="dark">Ink Dark</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#030302] mb-1">Order</label>
              <input
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3 py-2.5 text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#030302] mb-1">
            Testimonial Description / Quote *
          </label>
          <textarea
            required
            rows={3}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Share the client's genuine experience..."
            className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-7">
            <label className="block text-xs font-semibold text-[#030302] mb-1">
              Profile Image URL (optional — initials fallback shown if empty)
            </label>
            <input
              type="text"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://... or /uploads/testimonials/..."
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="md:col-span-3">
            <label className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-xs font-semibold text-[#030302] hover:bg-[#efefef] cursor-pointer">
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>
          <div className="md:col-span-2 flex items-center pb-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#030302] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 accent-[#030302]"
              />
              <span>Published</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          <span>{editingId ? "Save Changes" : "Add Testimonial"}</span>
        </button>
      </form>

      {/* List */}
      {loading ? (
        <div className="py-10 text-center text-sm text-[#41413f]">Loading testimonials...</div>
      ) : items.length === 0 ? (
        <div className="rounded-[16px] border border-[#e1e1e1] p-8 text-center text-sm text-[#41413f]">
          No testimonials stored yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-[18px] border border-[#e1e1e1] bg-[#ffffff] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#fde99b]/70 px-2.5 py-0.5 text-[11px] font-semibold">
                    #{item.displayOrder}
                  </span>
                  <span className="rounded-full bg-[#efefef] px-2.5 py-0.5 text-[11px] font-semibold uppercase">
                    {item.cardTheme}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isPublished
                        ? "bg-[#9bd8a9]/55 text-[#030302]"
                        : "bg-[#ff4500]/15 text-[#ff4500]"
                    }`}
                  >
                    {item.isPublished ? "Published" : "Unpublished"}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#030302]">
                  {item.customerName}{" "}
                  <span className="text-xs font-medium text-[#41413f]">• {item.designation}</span>
                </h4>
                <p className="text-sm text-[#41413f] line-clamp-2">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => moveOrder(idx, -1)}
                  disabled={idx <= 0}
                  className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                  title="Move up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveOrder(idx, 1)}
                  disabled={idx >= items.length - 1}
                  className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                  title="Move down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => togglePublish(item)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                >
                  {item.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{item.isPublished ? "Unpublish" : "Publish"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#ff4500]/30 text-[#ff4500] px-3 py-1.5 text-xs font-semibold hover:bg-[#ff4500]/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
