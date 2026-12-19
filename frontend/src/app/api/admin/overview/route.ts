import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/server/auth";
import { computeDashboardOverview, readDbAsync } from "@/lib/server/store";

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  const db = await readDbAsync();
  return NextResponse.json({
    success: true,
    data: {
      overview: computeDashboardOverview(db),
      consultations: db.consultations,
      availability: db.availability,
      coachProfile: db.coachProfile,
      programs: db.programs,
      blogs: db.blogs,
      testimonials: db.testimonials,
      gallery: db.gallery,
      brandConfig: db.brandConfig,
      adminUsers: db.adminUsers,
      auditLogs: db.auditLogs.slice(0, 60),
    },
  });
}
