import { NextRequest, NextResponse } from "next/server";
import { generateSlotsForDate, readDbAsync } from "@/lib/server/store";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date) {
    return NextResponse.json({ success: false, message: "Query parameter 'date' (YYYY-MM-DD) is required." }, { status: 400 });
  }

  if (process.env.BACKEND_API_URL) {
    const upstream = await fetch(`${process.env.BACKEND_API_URL}/api/v1/consultations/slots?date=${encodeURIComponent(date)}`);
    const json = await upstream.json();
    return NextResponse.json(json, { status: upstream.status });
  }

  const db = await readDbAsync();
  const slots = generateSlotsForDate(db, date);
  return NextResponse.json({ success: true, data: slots });
}
