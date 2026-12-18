import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteIpo, updateIpo } from "@/db/repositories/ipos";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import {
  getClientIp,
  isSameOriginRequest,
  sanitizeMultilineText,
  sanitizeText,
} from "@/lib/sanitize";

const updateIpoSchema = z.object({
  companyName: z.string().trim().min(2).max(255).optional(),
  category: z.enum(["Mainboard", "SME"]).optional(),
  status: z.enum(["open", "upcoming", "closed"]).optional(),
  openDate: z.string().trim().min(1).max(80).optional(),
  closeDate: z.string().trim().min(1).max(80).optional(),
  priceBand: z.string().trim().min(1).max(120).optional(),
  lotSize: z.string().trim().min(1).max(120).optional(),
  issueSize: z.string().trim().min(1).max(120).optional(),
  listingDate: z.string().trim().min(1).max(80).optional(),
  exchange: z.string().trim().min(2).max(80).optional(),
  summary: z.string().trim().max(1000).nullable().optional(),
  extraNotes: z.string().trim().max(2000).nullable().optional(),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
  isVisible: z.boolean().optional(),
});

function revalidateIpoRoutes() {
  revalidatePath("/");
  revalidatePath("/ipo-centre");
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
    return NextResponse.json({ ok: false, error: "Invalid IPO ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateIpoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid IPO update." },
      { status: 400 }
    );
  }

  const updated = await updateIpo(id, {
    ...(parsed.data.companyName !== undefined
      ? { companyName: sanitizeText(parsed.data.companyName, 255) }
      : {}),
    ...(parsed.data.category !== undefined ? { category: parsed.data.category } : {}),
    ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
    ...(parsed.data.openDate !== undefined
      ? { openDate: sanitizeText(parsed.data.openDate, 80) }
      : {}),
    ...(parsed.data.closeDate !== undefined
      ? { closeDate: sanitizeText(parsed.data.closeDate, 80) }
      : {}),
    ...(parsed.data.priceBand !== undefined
      ? { priceBand: sanitizeText(parsed.data.priceBand, 120) }
      : {}),
    ...(parsed.data.lotSize !== undefined
      ? { lotSize: sanitizeText(parsed.data.lotSize, 120) }
      : {}),
    ...(parsed.data.issueSize !== undefined
      ? { issueSize: sanitizeText(parsed.data.issueSize, 120) }
      : {}),
    ...(parsed.data.listingDate !== undefined
      ? { listingDate: sanitizeText(parsed.data.listingDate, 80) }
      : {}),
    ...(parsed.data.exchange !== undefined
      ? { exchange: sanitizeText(parsed.data.exchange, 80) }
      : {}),
    ...(parsed.data.summary !== undefined
      ? { summary: parsed.data.summary ? sanitizeText(parsed.data.summary, 1000) : null }
      : {}),
    ...(parsed.data.extraNotes !== undefined
      ? {
          extraNotes: parsed.data.extraNotes
            ? sanitizeMultilineText(parsed.data.extraNotes, 2000)
            : null,
        }
      : {}),
    ...(parsed.data.displayOrder !== undefined ? { displayOrder: parsed.data.displayOrder } : {}),
    ...(parsed.data.isPublished !== undefined ? { isPublished: parsed.data.isPublished } : {}),
    ...(parsed.data.isVisible !== undefined ? { isVisible: parsed.data.isVisible } : {}),
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: "IPO listing not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "IPO_UPDATE",
    entityType: "ipo",
    entityId: id,
    description: `Updated IPO #${id} "${updated.companyName}" (published=${updated.isPublished}, visible=${updated.isVisible})`,
    ipAddress: getClientIp(req),
  });

  revalidateIpoRoutes();
  return NextResponse.json({ ok: true, ipo: updated });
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
    return NextResponse.json({ ok: false, error: "Invalid IPO ID." }, { status: 400 });
  }

  const deleted = await deleteIpo(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "IPO listing not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "IPO_DELETE",
    entityType: "ipo",
    entityId: id,
    description: `Deleted IPO #${id}: "${deleted.companyName}"`,
    ipAddress: getClientIp(req),
  });

  revalidateIpoRoutes();
  return NextResponse.json({ ok: true });
}
