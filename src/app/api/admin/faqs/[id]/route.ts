import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteFaq, updateFaq } from "@/db/repositories/faqs";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import {
  getClientIp,
  isSameOriginRequest,
  sanitizeMultilineText,
  sanitizeText,
} from "@/lib/sanitize";

const updateFaqSchema = z.object({
  category: z.string().trim().min(2).max(120).optional(),
  question: z.string().trim().min(5).max(500).optional(),
  answer: z.string().trim().min(10).max(4000).optional(),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
});

function revalidateFaqRoutes() {
  revalidatePath("/");
  revalidatePath("/faqs");
  revalidatePath("/open-account");
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }
  const { admin, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ ok: false, error: "Invalid FAQ ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateFaqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid FAQ update." },
      { status: 400 }
    );
  }

  const updated = await updateFaq(id, {
    ...(parsed.data.category !== undefined
      ? { category: sanitizeText(parsed.data.category, 120) }
      : {}),
    ...(parsed.data.question !== undefined
      ? { question: sanitizeText(parsed.data.question, 500) }
      : {}),
    ...(parsed.data.answer !== undefined
      ? { answer: sanitizeMultilineText(parsed.data.answer, 4000) }
      : {}),
    ...(parsed.data.displayOrder !== undefined ? { displayOrder: parsed.data.displayOrder } : {}),
    ...(parsed.data.isPublished !== undefined ? { isPublished: parsed.data.isPublished } : {}),
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: "FAQ not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "FAQ_UPDATE",
    entityType: "faq",
    entityId: id,
    description: `Updated FAQ #${id} (${updated.isPublished ? "published" : "unpublished"}): "${updated.question.slice(0, 70)}"`,
    ipAddress: getClientIp(req),
  });

  revalidateFaqRoutes();
  return NextResponse.json({ ok: true, faq: updated });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }
  const { admin, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ ok: false, error: "Invalid FAQ ID." }, { status: 400 });
  }

  const deleted = await deleteFaq(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "FAQ not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "FAQ_DELETE",
    entityType: "faq",
    entityId: id,
    description: `Deleted FAQ #${id}: "${deleted.question.slice(0, 80)}"`,
    ipAddress: getClientIp(req),
  });

  revalidateFaqRoutes();
  return NextResponse.json({ ok: true });
}
