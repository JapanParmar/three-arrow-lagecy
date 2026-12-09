import { NextRequest, NextResponse } from "next/server";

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

  const name = (body.name || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();
  const consent = Boolean(body.consent);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!/^[+\d\s()-]{8,18}$/.test(phone)) errors.phone = "Please enter a valid contact phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (!service) errors.service = "Please select the service you are interested in.";
  if (message.length < 10) errors.message = "Please include a brief note (at least 10 characters).";
  if (!consent) errors.consent = "Privacy consent is required before submitting your enquiry.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const referenceId = `TAL-${Date.now().toString(36).toUpperCase()}`;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          name,
          phone,
          email,
          service,
          message,
          consent,
          source: "three-arrow-legacy-web",
        }),
        signal: AbortSignal.timeout(6000),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "Enquiry delivery gateway returned an error. Please try WhatsApp or phone." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        referenceId,
        message: "Thank you. Your enquiry has been received by the Three Arrow Legacy advisory desk.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Unable to reach enquiry gateway. Please try again or reach out directly." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    referenceId,
    message:
      "Enquiry validated (Reference " +
      referenceId +
      "). Configure CONTACT_WEBHOOK_URL in environment settings to forward enquiries to your CRM or email.",
  });
}
