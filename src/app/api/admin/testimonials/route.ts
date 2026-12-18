import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createTestimonial,
  listAllTestimonialsAdmin,
  reorderTestimonials,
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

const createTestimonialSchema = z.object({
  customerName: z.string().trim().min(2, "Customer name is required.").max(150),
  designation: z.string().trim().min(2, "Designation / role is required.").max(191),
  quote: z.string().trim().min(10, "Testimonial text must be at least 10 characters.").max(2000),
  avatarUrl: z.string().trim().max(500).nullable().optional(),
  cardTheme: z.enum(["mint", "blue", "dark"]).optional(),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
});

const reorderSchema = z.object({
  orderedIds: z.array(z.number().int().positive()).min(1),
});

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const testimonials = await listAllTestimonialsAdmin();
  return NextResponse.json({ ok: true, testimonials });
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

  const parsed = createTestimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid testimonial data." },
      { status: 400 }
    );
  }

  const safeAvatar = parsed.data.avatarUrl ? sanitizeUrl(parsed.data.avatarUrl, 500) : null;
  if (parsed.data.avatarUrl && parsed.data.avatarUrl.trim() !== "" && !safeAvatar) {
    return NextResponse.json(
      { ok: false, error: "Profile image URL must start with https://, http://, or /." },
      { status: 400 }
    );
  }

  const created = await createTestimonial({
    customerName: sanitizeText(parsed.data.customerName, 150),
    designation: sanitizeText(parsed.data.designation, 191),
    quote: sanitizeMultilineText(parsed.data.quote, 2000),
    avatarUrl: safeAvatar,
    cardTheme: parsed.data.cardTheme || "dark",
    displayOrder: parsed.data.displayOrder,
    isPublished: parsed.data.isPublished ?? true,
  });

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "TESTIMONIAL_CREATE",
    entityType: "testimonial",
    entityId: created.id,
    description: `Created testimonial #${created.id} for "${created.customerName}"`,
    ipAddress: getClientIp(req),
  });

  revalidatePath("/");
  return NextResponse.json({ ok: true, testimonial: created }, { status: 201 });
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

  await reorderTestimonials(parsed.data.orderedIds);

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "TESTIMONIAL_UPDATE",
    entityType: "testimonial",
    entityId: null,
    description: `Reordered ${parsed.data.orderedIds.length} testimonials`,
    ipAddress: getClientIp(req),
  });

  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
