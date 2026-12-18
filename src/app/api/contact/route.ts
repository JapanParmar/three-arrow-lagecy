import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/db";
import { createCustomerLead, markLeadEmailNotified } from "@/db/repositories/leads";
import { getLeadRuntimeConfig } from "@/db/repositories/settings";
import { sendLeadEmailNotification } from "@/lib/mailer";
import { validateAndNormalizeMobile } from "@/lib/phone";
import { getClientIp, sanitizeMultilineText, sanitizeText } from "@/lib/sanitize";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  consent?: boolean;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = sanitizeText(body.name || "", 150);
  const rawPhone = (body.phone || "").trim();
  const email = sanitizeText(body.email || "", 191);
  const service = sanitizeText(body.service || "", 150);
  const message = sanitizeMultilineText(body.message || "", 3000);
  const consent = Boolean(body.consent);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  const phoneCheck = validateAndNormalizeMobile(rawPhone);
  if (!phoneCheck.valid) errors.phone = phoneCheck.error;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (!service) errors.service = "Please select the service you are interested in.";
  if (message.length < 10) errors.message = "Please include a brief note (at least 10 characters).";
  if (!consent) errors.consent = "Privacy consent is required before submitting your enquiry.";

  if (Object.keys(errors).length > 0 || !phoneCheck.valid) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const referenceId = `TAL-${Date.now().toString(36).toUpperCase()}`;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  let leadId: number | null = null;
  let emailDelivered = false;

  if (isDatabaseConfigured()) {
    try {
      const config = await getLeadRuntimeConfig();
      const saved = await createCustomerLead({
        phone: phoneCheck.normalized,
        name,
        email,
        service,
        message,
        source: "contact_form",
        redirectUrl: null,
        ipAddress: getClientIp(req),
      });
      leadId = saved.id;

      const mailRes = await sendLeadEmailNotification({
        leadId: saved.id,
        phone: phoneCheck.normalized,
        name,
        email,
        service,
        message,
        source: "contact_form",
        submittedAt: saved.submittedAt,
        recipientEmail: config.leadNotificationEmail,
      });

      if (mailRes.sent) {
        emailDelivered = true;
        await markLeadEmailNotified(saved.id, true);
      }
    } catch (err) {
      console.error("[api/contact] DB/SMTP lead persistence error:", err);
    }
  }

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          leadId,
          submittedAt: new Date().toISOString(),
          name,
          phone: phoneCheck.normalized,
          email,
          service,
          message,
          consent,
          source: "three-arrow-legacy-web",
        }),
        signal: AbortSignal.timeout(6000),
      });

      if (!upstream.ok && !leadId) {
        return NextResponse.json(
          { ok: false, error: "Enquiry delivery gateway returned an error. Please try WhatsApp or phone." },
          { status: 502 }
        );
      }
    } catch {
      if (!leadId) {
        return NextResponse.json(
          { ok: false, error: "Unable to reach enquiry gateway. Please try again or reach out directly." },
          { status: 502 }
        );
      }
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: Boolean(webhookUrl || emailDelivered || leadId),
    referenceId,
    leadId,
    message: "Thank you. Your enquiry has been received by the Three Arrow Legacy advisory desk.",
  });
}
