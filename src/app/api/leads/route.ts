import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured } from "@/db";
import { createCustomerLead, markLeadEmailNotified } from "@/db/repositories/leads";
import { getLeadRuntimeConfig } from "@/db/repositories/settings";
import { sendLeadEmailNotification } from "@/lib/mailer";
import { validateAndNormalizeMobile } from "@/lib/phone";
import { getClientIp, sanitizeText } from "@/lib/sanitize";

const leadSchema = z.object({
  phone: z.string().trim().min(7, "Please enter a valid mobile number.").max(30),
  source: z.string().trim().max(64).optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid mobile number." },
      { status: 400 }
    );
  }

  const phoneCheck = validateAndNormalizeMobile(parsed.data.phone);
  if (!phoneCheck.valid) {
    return NextResponse.json({ ok: false, error: phoneCheck.error }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Lead storage database is not configured." },
      { status: 503 }
    );
  }

  try {
    const config = await getLeadRuntimeConfig();
    const ipAddress = getClientIp(req);
    const source = parsed.data.source ? sanitizeText(parsed.data.source, 64) : "hero_callback";

    const { id, submittedAt } = await createCustomerLead({
      phone: phoneCheck.normalized,
      source,
      redirectUrl: config.dematAccountUrl,
      ipAddress,
    });

    const emailResult = await sendLeadEmailNotification({
      leadId: id,
      phone: phoneCheck.normalized,
      source,
      submittedAt,
      recipientEmail: config.leadNotificationEmail,
    });

    if (emailResult.sent) {
      await markLeadEmailNotified(id, true);
    }

    return NextResponse.json(
      {
        ok: true,
        leadId: id,
        phone: phoneCheck.normalized,
        submittedAt: submittedAt.toISOString(),
        emailNotified: emailResult.sent,
        redirectUrl: config.dematAccountUrl,
        message:
          "Thank you! Your mobile number has been recorded. Redirecting you to open your Demat account...",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/leads] Error storing lead:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save your request right now. Please try again." },
      { status: 500 }
    );
  }
}
