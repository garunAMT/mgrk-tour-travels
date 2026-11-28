import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const ENQUIRY_TO = process.env.ENQUIRY_TO ?? "mgrktravels@gmail.com";

type Payload = {
  name?: unknown;
  phone?: unknown;
  eventType?: unknown;
  city?: unknown;
  checkin?: unknown;
  rooms?: unknown;
  message?: unknown;
};

/** Trim, cap length and strip CR/LF so nothing can be injected into mail headers. */
function clean(value: unknown, maxLength = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const enquiry = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    eventType: clean(body.eventType, 60),
    city: clean(body.city, 120),
    checkin: clean(body.checkin, 20),
    rooms: clean(body.rooms, 10),
    message: clean(body.message, 2000),
  };

  if (!enquiry.name || !enquiry.phone || !enquiry.city || !enquiry.rooms) {
    return NextResponse.json(
      { error: "Please fill in your name, phone, destination and number of rooms." },
      { status: 422 },
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error(
      "Enquiry received but SMTP is not configured — see .env.example. Enquiry:",
      enquiry,
    );
    return NextResponse.json(
      { error: "Email is not configured on the server yet. Please call us instead." },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Event type", enquiry.eventType || "—"],
    ["City / destination", enquiry.city],
    ["Check-in", enquiry.checkin || "—"],
    ["Rooms needed", enquiry.rooms],
    ["Message", enquiry.message || "—"],
  ];

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: Number(SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"MGRK website enquiry" <${SMTP_USER}>`,
      to: ENQUIRY_TO,
      subject: `New enquiry: ${enquiry.eventType || "Event"} in ${enquiry.city} — ${enquiry.rooms} rooms`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2 style="font-family:system-ui,sans-serif">New enquiry from the website</h2>
<table style="font-family:system-ui,sans-serif;border-collapse:collapse">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:4px 12px 4px 0;color:#666">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
  )
  .join("\n")}
</table>`,
    });
  } catch (error) {
    console.error("Failed to send enquiry email:", error);
    return NextResponse.json(
      { error: "We could not send your enquiry just now. Please call or WhatsApp us." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
