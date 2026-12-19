import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/server/auth";
import { readDbAsync } from "@/lib/server/store";

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const db = await readDbAsync();
  const search = (req.nextUrl.searchParams.get("search") || "").trim().toLowerCase();
  const status = req.nextUrl.searchParams.get("status") || "";
  const goal = req.nextUrl.searchParams.get("goal") || "";

  let items = db.leads;
  if (search) {
    items = items.filter(
      (l) =>
        l.fullName.toLowerCase().includes(search) ||
        l.mobileNumber.toLowerCase().includes(search) ||
        l.city.toLowerCase().includes(search) ||
        (l.email && l.email.toLowerCase().includes(search))
    );
  }
  if (status) items = items.filter((l) => l.status === status);
  if (goal) items = items.filter((l) => l.wellnessGoal === goal);

  return NextResponse.json({ success: true, data: items });
}
