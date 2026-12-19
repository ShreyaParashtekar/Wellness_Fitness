import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/server/auth";
import { appendAuditLog, readDbAsync, writeDbAsync } from "@/lib/server/store";

const esc = (v?: string) => `"${(v || "").replace(/"/g, '""')}"`;

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const db = await readDbAsync();
  const rows = [
    "Id,FullName,MobileNumber,Email,City,WellnessGoal,Language,Status,LeadSource,UtmSource,UtmCampaign,CreatedAtUtc",
    ...db.leads.map((l) =>
      [
        esc(l.id),
        esc(l.fullName),
        esc(l.mobileNumber),
        esc(l.email),
        esc(l.city),
        esc(l.wellnessGoal),
        esc(l.preferredLanguage),
        esc(l.status),
        esc(l.leadSourceCode),
        esc(l.utmSource),
        esc(l.utmCampaign),
        esc(l.createdAtUtc),
      ].join(",")
    ),
  ];

  appendAuditLog(db, session.email, "LeadsExportedCsv", "Lead", undefined, `Exported ${db.leads.length} leads`);
  await writeDbAsync(db);

  return new NextResponse(rows.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="wellness-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
