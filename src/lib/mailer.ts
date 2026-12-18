import nodemailer from "nodemailer";

export interface LeadNotificationPayload {
  leadId: number;
  phone: string;
  name?: string | null;
  email?: string | null;
  service?: string | null;
  message?: string | null;
  source: string;
  submittedAt: Date;
  recipientEmail: string;
}

export async function sendLeadEmailNotification(
  payload: LeadNotificationPayload
): Promise<{ sent: boolean; reason?: string }> {
  const host = (process.env.SMTP_HOST || "").trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = (process.env.SMTP_SECURE || "").trim().toLowerCase() === "true";
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  const from = (process.env.SMTP_FROM_EMAIL || user || "noreply@threearrowlegacy.com").trim();
  const to = payload.recipientEmail.trim();

  if (!host || !to) {
    return {
      sent: false,
      reason: !to
        ? "Recipient email (LEAD_NOTIFICATION_EMAIL) is not configured."
        : "SMTP_HOST is not configured.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 587,
      secure,
      ...(user && pass ? { auth: { user, pass } } : {}),
    });

    const istTime = payload.submittedAt.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    });

    const lines = [
      `New Lead Received (#${payload.leadId}) — Three Arrows Legacy`,
      `Mobile Number: ${payload.phone}`,
      payload.name ? `Name: ${payload.name}` : null,
      payload.email ? `Email: ${payload.email}` : null,
      payload.service ? `Service: ${payload.service}` : null,
      payload.message ? `Message: ${payload.message}` : null,
      `Source: ${payload.source}`,
      `Submitted At (IST): ${istTime}`,
      `Submitted At (ISO): ${payload.submittedAt.toISOString()}`,
    ].filter(Boolean);

    await transporter.sendMail({
      from,
      to,
      subject: `[Three Arrows Legacy] New Lead: ${payload.phone}`,
      text: lines.join("\n"),
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e1e1e1; border-radius: 16px; background: #fff3e7; color: #030302;">
          <h2 style="margin: 0 0 12px; font-size: 20px;">New Lead Received (#${payload.leadId})</h2>
          <div style="background: #ffffff; border: 1px solid #e1e1e1; border-radius: 12px; padding: 16px;">
            <p style="margin: 6px 0;"><strong>Mobile:</strong> ${escapeHtml(payload.phone)}</p>
            ${payload.name ? `<p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(payload.name)}</p>` : ""}
            ${payload.email ? `<p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(payload.email)}</p>` : ""}
            ${payload.service ? `<p style="margin: 6px 0;"><strong>Service:</strong> ${escapeHtml(payload.service)}</p>` : ""}
            ${payload.message ? `<p style="margin: 6px 0;"><strong>Message:</strong> ${escapeHtml(payload.message)}</p>` : ""}
            <p style="margin: 6px 0;"><strong>Source:</strong> ${escapeHtml(payload.source)}</p>
            <p style="margin: 6px 0;"><strong>Submitted (IST):</strong> ${escapeHtml(istTime)}</p>
          </div>
        </div>
      `,
    });

    return { sent: true };
  } catch (err) {
    console.error("[mailer] Failed to send lead notification email:", err);
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "SMTP delivery error",
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
