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
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { faqCategories } from "@/data/faqs";

interface AdminFaq {
  id: number;
  category: string;
  question: string;
  answer: string;
  displayOrder: number;
  isPublished: boolean;
}

export function FaqManager() {
  const [faqs, setFaqs] = useState<AdminFaq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  // Add/Edit form state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [category, setCategory] = useState<string>(faqCategories[0]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadFaqs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/faqs", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to load FAQs.");
        return;
      }
      setFaqs(json.faqs || []);
      if (editingId === null) {
        setDisplayOrder((json.faqs?.length || 0) + 1);
      }
    } catch {
      setError("Network error loading FAQs.");
    } finally {
      setLoading(false);
    }
  }, [editingId]);

  useEffect(() => {
    loadFaqs();
  }, [loadFaqs]);

  function resetForm(nextOrder?: number) {
    setEditingId(null);
    setCategory(faqCategories[0]);
    setQuestion("");
    setAnswer("");
    setDisplayOrder(nextOrder ?? faqs.length + 1);
    setIsPublished(true);
  }

  function startEdit(faq: AdminFaq) {
    setEditingId(faq.id);
    setCategory(faq.category);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setDisplayOrder(faq.displayOrder);
    setIsPublished(faq.isPublished);
    setStatusMsg("");
    setError("");
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setStatusMsg("");

    try {
      const url = editingId ? `/api/admin/faqs/${editingId}` : "/api/admin/faqs";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          question,
          answer,
          displayOrder: Number(displayOrder) || 0,
          isPublished,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to save FAQ.");
        return;
      }

      setStatusMsg(editingId ? "FAQ updated and synced." : "New FAQ created and synced.");
      resetForm(faqs.length + (editingId ? 1 : 2));
      await loadFaqs();
    } catch {
      setError("Network error saving FAQ.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(faq: AdminFaq) {
    setError("");
    const res = await fetch(`/api/admin/faqs/${faq.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !faq.isPublished }),
    });
    if (res.ok) {
      setStatusMsg(`FAQ #${faq.id} ${!faq.isPublished ? "published" : "unpublished"}.`);
      await loadFaqs();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.error || "Failed to update visibility.");
    }
  }

  async function handleDelete(faq: AdminFaq) {
    if (!window.confirm(`Delete FAQ "${faq.question}"?`)) return;
    setError("");
    const res = await fetch(`/api/admin/faqs/${faq.id}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMsg(`Deleted FAQ #${faq.id}.`);
      if (editingId === faq.id) resetForm();
      await loadFaqs();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.error || "Failed to delete FAQ.");
    }
  }

  async function moveOrder(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;
    const reordered = [...faqs];
    const [item] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, item);
    setFaqs(reordered);

    const res = await fetch("/api/admin/faqs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: reordered.map((f) => f.id) }),
    });
    if (res.ok) {
      setStatusMsg("FAQ display order updated.");
      await loadFaqs();
    } else {
      setError("Failed to persist FAQ order.");
      await loadFaqs();
    }
  }

  const visibleFaqs =
    filterCat === "All" ? faqs : faqs.filter((f) => f.category === filterCat);

  const uniqueCategories = Array.from(new Set([...faqCategories, ...faqs.map((f) => f.category)]));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efefef] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#030302]">FAQ Management</h2>
          <p className="text-sm text-[#41413f]">
            Published FAQs automatically synchronize with the homepage, /faqs, and /open-account.
          </p>
        </div>
        <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
          {faqs.filter((f) => f.isPublished).length} Published / {faqs.length} Total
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
            {editingId ? `Editing FAQ #${editingId}` : "Add New FAQ"}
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
            <label className="block text-xs font-semibold text-[#030302] mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm text-[#030302]"
            >
              {uniqueCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#030302] mb-1">Display Order</label>
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm text-[#030302]"
            />
          </div>
          <div className="flex items-end pb-1">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#030302]">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 accent-[#030302]"
              />
              <span>Published on website</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#030302] mb-1">Question</label>
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter customer question..."
            className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm text-[#030302]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#030302] mb-1">Answer</label>
          <textarea
            required
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Provide a clear, compliant answer..."
            className="w-full rounded-[12px] border border-[#e1e1e1] bg-[#ffffff] px-3.5 py-2.5 text-sm text-[#030302]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          <span>{editingId ? "Save Changes" : "Add FAQ"}</span>
        </button>
      </form>

      {/* Filter & List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["All", ...uniqueCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  filterCat === cat
                    ? "bg-[#030302] text-[#ffffff]"
                    : "bg-[#f7f7f7] text-[#41413f] hover:bg-[#efefef]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-[#41413f]">Loading FAQs...</div>
        ) : visibleFaqs.length === 0 ? (
          <div className="rounded-[16px] border border-[#e1e1e1] p-8 text-center text-sm text-[#41413f]">
            No FAQs found in this view.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleFaqs.map((faq) => {
              const globalIdx = faqs.findIndex((f) => f.id === faq.id);
              return (
                <div
                  key={faq.id}
                  className="rounded-[18px] border border-[#e1e1e1] bg-[#ffffff] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#fde99b]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]">
                        #{faq.displayOrder}
                      </span>
                      <span className="rounded-full bg-[#efefef] px-2.5 py-0.5 text-[11px] font-semibold text-[#41413f]">
                        {faq.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          faq.isPublished
                            ? "bg-[#9bd8a9]/55 text-[#030302]"
                            : "bg-[#ff4500]/15 text-[#ff4500]"
                        }`}
                      >
                        {faq.isPublished ? "Published" : "Unpublished"}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[#030302]">{faq.question}</h4>
                    <p className="text-sm text-[#41413f] line-clamp-2">{faq.answer}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {filterCat === "All" && (
                      <>
                        <button
                          type="button"
                          onClick={() => moveOrder(globalIdx, -1)}
                          disabled={globalIdx <= 0}
                          title="Move up"
                          className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveOrder(globalIdx, 1)}
                          disabled={globalIdx >= faqs.length - 1}
                          title="Move down"
                          className="p-2 rounded-full border border-[#e1e1e1] hover:bg-[#efefef] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => togglePublish(faq)}
                      title={faq.isPublished ? "Unpublish" : "Publish"}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                    >
                      {faq.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{faq.isPublished ? "Unpublish" : "Publish"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(faq)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e1e1e1] px-3 py-1.5 text-xs font-semibold hover:bg-[#efefef] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(faq)}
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
