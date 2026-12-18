import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createIpo,
  listAllIposAdmin,
  reorderIpos,
} from "@/db/repositories/ipos";
import { logAdminActivity } from "@/lib/activity-log";
import { requireAdminApi } from "@/lib/auth";
import {
  getClientIp,
  isSameOriginRequest,
  sanitizeMultilineText,
  sanitizeText,
} from "@/lib/sanitize";

const createIpoSchema = z.object({
  companyName: z.string().trim().min(2, "Company name is required.").max(255),
  category: z.enum(["Mainboard", "SME"]),
  status: z.enum(["open", "upcoming", "closed"]),
  openDate: z.string().trim().min(1, "Opening date is required.").max(80),
  closeDate: z.string().trim().min(1, "Closing date is required.").max(80),
  priceBand: z.string().trim().min(1, "Price band is required.").max(120),
  lotSize: z.string().trim().min(1, "Lot size is required.").max(120),
  issueSize: z.string().trim().min(1, "Issue size is required.").max(120),
  listingDate: z.string().trim().min(1, "Listing date is required.").max(80),
  exchange: z.string().trim().min(2, "Exchange is required.").max(80),
  summary: z.string().trim().max(1000).optional(),
  extraNotes: z.string().trim().max(2000).optional(),
  displayOrder: z.number().int().min(0).max(10000).optional(),
  isPublished: z.boolean().optional(),
  isVisible: z.boolean().optional(),
});

const reorderSchema = z.object({
  orderedIds: z.array(z.number().int().positive()).min(1),
});

function revalidateIpoRoutes() {
  revalidatePath("/");
  revalidatePath("/ipo-centre");
}

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const ipos = await listAllIposAdmin();
  return NextResponse.json({ ok: true, ipos });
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

  const parsed = createIpoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid IPO listing data." },
      { status: 400 }
    );
  }

  const created = await createIpo({
    companyName: sanitizeText(parsed.data.companyName, 255),
    category: parsed.data.category,
    status: parsed.data.status,
    openDate: sanitizeText(parsed.data.openDate, 80),
    closeDate: sanitizeText(parsed.data.closeDate, 80),
    priceBand: sanitizeText(parsed.data.priceBand, 120),
    lotSize: sanitizeText(parsed.data.lotSize, 120),
    issueSize: sanitizeText(parsed.data.issueSize, 120),
    listingDate: sanitizeText(parsed.data.listingDate, 80),
    exchange: sanitizeText(parsed.data.exchange, 80),
    summary: parsed.data.summary ? sanitizeText(parsed.data.summary, 1000) : undefined,
    extraNotes: parsed.data.extraNotes
      ? sanitizeMultilineText(parsed.data.extraNotes, 2000)
      : undefined,
    displayOrder: parsed.data.displayOrder,
    isPublished: parsed.data.isPublished ?? true,
    isVisible: parsed.data.isVisible ?? true,
  });

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "IPO_CREATE",
    entityType: "ipo",
    entityId: created.numericId,
    description: `Created IPO listing #${created.numericId}: "${created.companyName}" (${created.status})`,
    ipAddress: getClientIp(req),
  });

  revalidateIpoRoutes();
  return NextResponse.json({ ok: true, ipo: created }, { status: 201 });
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

  await reorderIpos(parsed.data.orderedIds);

  await logAdminActivity({
    adminUserId: admin.id,
    adminIdentifier: admin.email,
    action: "IPO_UPDATE",
    entityType: "ipo",
    entityId: null,
    description: `Reordered ${parsed.data.orderedIds.length} IPO listings`,
    ipAddress: getClientIp(req),
  });

  revalidateIpoRoutes();
  return NextResponse.json({ ok: true });
}
