import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createFaq,
  listAllFaqsAdmin,
  reorderFaqs,
} from "@/db/repositories/faqs";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import {
  getClientIp,
  isSameOriginRequest,
  sanitizeMultilineText,
  sanitizeText,
} from "@/lib/sanitize";

const createFaqSchema = z.object({
  category: z.string().trim().min(2).max(120),
  question: z.string().trim().min(5, "Question must be at least 5 characters.").max(500),
  answer: z.string().trim().min(10, "Answer must be at least 10 characters.").max(4000),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
});

const reorderSchema = z.object({
  orderedIds: z.array(z.number().int().positive()).min(1),
});

function revalidateFaqRoutes() {
  revalidatePath("/");
  revalidatePath("/faqs");
  revalidatePath("/open-account");
}

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const faqs = await listAllFaqsAdmin();
  return NextResponse.json({ ok: true, faqs });
}

export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }
  const { admin, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = createFaqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid FAQ input." },
      { status: 400 }
    );
  }

  const created = await createFaq({
    category: sanitizeText(parsed.data.category, 120),
    question: sanitizeText(parsed.data.question, 500),
    answer: sanitizeMultilineText(parsed.data.answer, 4000),
    displayOrder: parsed.data.displayOrder,
    isPublished: parsed.data.isPublished ?? true,
  });

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "FAQ_CREATE",
    entityType: "faq",
    entityId: created.id,
    description: `Created FAQ #${created.id}: "${created.question.slice(0, 80)}"`,
    ipAddress: getClientIp(req),
  });

  revalidateFaqRoutes();
  return NextResponse.json({ ok: true, faq: created }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }
  const { admin, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid reorder payload." }, { status: 400 });
  }

  await reorderFaqs(parsed.data.orderedIds);

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "FAQ_UPDATE",
    entityType: "faq",
    entityId: null,
    description: `Reordered ${parsed.data.orderedIds.length} FAQs`,
    ipAddress: getClientIp(req),
  });

  revalidateFaqRoutes();
  return NextResponse.json({ ok: true });
}
