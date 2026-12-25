import { NextRequest, NextResponse } from "next/server";

// Structured exactly like a tenant-config seed — automation can pick this up
// verbatim and generate the pharmacy's preview site.
export async function POST(req: NextRequest) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  const { ownerName, phone, storeName, city, licenceNumber, address } = body;
  if (!ownerName || !phone || !storeName || !city) {
    return NextResponse.json({ error: "missing fields" }, { status: 422 });
  }
  const lead = {
    ownerName, phone, storeName, city,
    licenceNumber: licenceNumber || null,
    address: address || null,
    source: "meds-funnel",
    at: new Date().toISOString(),
  };

  const key = process.env.SENDGRID_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (key && to) {
    try {
      await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: to }] }],
          from: { email: "leads@overdo.ai", name: "meds.overdo.ai funnel" },
          subject: `New pharmacy lead — ${storeName} (${city})`,
          content: [{
            type: "text/plain",
            value: Object.entries(lead).map(([k, v]) => `${k}: ${v}`).join("\n"),
          }],
        }),
      });
    } catch {
      // lead is still accepted — notification failure must not lose it
    }
  }
  console.log("LEAD", JSON.stringify(lead));
  return NextResponse.json({ ok: true });
}
