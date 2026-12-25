import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  console.log("TUNE-SETTINGS", JSON.stringify(body));
  return NextResponse.json({ ok: true });
}
