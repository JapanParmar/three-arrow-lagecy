import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteTestimonial,
  updateTestimonial,
} from "@/db/repositories/testimonials";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import {
  getClientIp,
  isSameOriginRequest,
  sanitizeMultilineText,
  sanitizeText,
  sanitizeUrl,
} from "@/lib/sanitize";

const updateTestimonialSchema = z.object({
  customerName: z.string().trim().min(2).max(150).optional(),
  designation: z.string().trim().min(2).max(191).optional(),
  quote: z.string().trim().min(10).max(2000).optional(),
  avatarUrl: z.string().trim().max(500).nullable().optional(),
  cardTheme: z.enum(["mint", "blue", "dark"]).optional(),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
});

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
    return NextResponse.json({ ok: false, error: "Invalid testimonial ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateTestimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid testimonial update." },
      { status: 400 }
    );
  }

  let safeAvatar: string | null | undefined = undefined;
  if (parsed.data.avatarUrl !== undefined) {
    if (!parsed.data.avatarUrl || parsed.data.avatarUrl.trim() === "") {
      safeAvatar = null;
    } else {
      safeAvatar = sanitizeUrl(parsed.data.avatarUrl, 500);
      if (!safeAvatar) {
        return NextResponse.json(
          { ok: false, error: "Profile image URL must start with https://, http://, or /." },
          { status: 400 }
        );
      }
    }
  }

  const updated = await updateTestimonial(id, {
    ...(parsed.data.customerName !== undefined
      ? { customerName: sanitizeText(parsed.data.customerName, 150) }
      : {}),
    ...(parsed.data.designation !== undefined
      ? { designation: sanitizeText(parsed.data.designation, 191) }
      : {}),
    ...(parsed.data.quote !== undefined
      ? { quote: sanitizeMultilineText(parsed.data.quote, 2000) }
      : {}),
    ...(safeAvatar !== undefined ? { avatarUrl: safeAvatar } : {}),
    ...(parsed.data.cardTheme !== undefined ? { cardTheme: parsed.data.cardTheme } : {}),
    ...(parsed.data.displayOrder !== undefined ? { displayOrder: parsed.data.displayOrder } : {}),
    ...(parsed.data.isPublished !== undefined ? { isPublished: parsed.data.isPublished } : {}),
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: "Testimonial not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "TESTIMONIAL_UPDATE",
    entityType: "testimonial",
    entityId: id,
    description: `Updated testimonial #${id} for "${updated.customerName}" (${updated.isPublished ? "published" : "unpublished"})`,
    ipAddress: getClientIp(req),
  });

  revalidatePath("/");
  return NextResponse.json({ ok: true, testimonial: updated });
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
    return NextResponse.json({ ok: false, error: "Invalid testimonial ID." }, { status: 400 });
  }

  const deleted = await deleteTestimonial(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "Testimonial not found." }, { status: 404 });
  }

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "TESTIMONIAL_DELETE",
    entityType: "testimonial",
    entityId: id,
    description: `Deleted testimonial #${id} for "${deleted.customerName}"`,
    ipAddress: getClientIp(req),
  });

  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
