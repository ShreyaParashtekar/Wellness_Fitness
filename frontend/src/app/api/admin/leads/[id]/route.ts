import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/server/auth";
import { appendAuditLog, readDbAsync, writeDbAsync } from "@/lib/server/store";
import type { LeadStatus } from "@/types/wellness";

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = verifyAdminSession(req.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await req.json();
  const db = await readDbAsync();
  const lead = db.leads.find((l) => l.id === id);
  if (!lead) {
    return NextResponse.json({ success: false, message: "Lead not found." }, { status: 404 });
  }

  const now = new Date().toISOString();
  if (body.action === "status" && body.status) {
    const prev = lead.status;
    lead.status = body.status as LeadStatus;
    lead.updatedAtUtc = now;
    lead.activities.unshift({
      id: crypto.randomUUID(),
      activityType: "StatusChanged",
      summary: `Status updated from ${prev} to ${lead.status}`,
      internalNote: body.note,
      performedByName: session.email,
      createdAtUtc: now,
    });
    appendAuditLog(db, session.email, "LeadStatusUpdated", "Lead", lead.id, `${prev} -> ${lead.status}`);
  } else if (body.action === "note" && body.note) {
    lead.updatedAtUtc = now;
    lead.activities.unshift({
      id: crypto.randomUUID(),
      activityType: "NoteAdded",
      summary: "Internal note added",
      internalNote: body.note,
      performedByName: session.email,
      createdAtUtc: now,
    });
    appendAuditLog(db, session.email, "LeadNoteAdded", "Lead", lead.id);
  } else if (body.action === "followUp" && body.scheduledAtUtc) {
    lead.updatedAtUtc = now;
    lead.followUps.unshift({
      id: crypto.randomUUID(),
      scheduledAtUtc: body.scheduledAtUtc,
      topic: body.topic || "Follow-up call",
      isCompleted: false,
    });
    lead.activities.unshift({
      id: crypto.randomUUID(),
      activityType: "FollowUpScheduled",
      summary: `Follow-up scheduled for ${new Date(body.scheduledAtUtc).toLocaleString()}`,
      internalNote: body.topic,
      performedByName: session.email,
      createdAtUtc: now,
    });
    appendAuditLog(db, session.email, "FollowUpScheduled", "Lead", lead.id);
  } else if (body.action === "followUpOutcome" && body.followUpId) {
    const fu = lead.followUps.find((f) => f.id === body.followUpId);
    if (fu) {
      fu.isCompleted = true;
      fu.outcome = body.outcome;
      fu.completedAtUtc = now;
      lead.activities.unshift({
        id: crypto.randomUUID(),
        activityType: "FollowUpCompleted",
        summary: "Consultation / Follow-up outcome recorded",
        internalNote: body.outcome,
        performedByName: session.email,
        createdAtUtc: now,
      });
      appendAuditLog(db, session.email, "FollowUpOutcomeRecorded", "Lead", lead.id);
    }
  } else if (body.action === "delete") {
    db.leads = db.leads.filter((l) => l.id !== id);
    appendAuditLog(db, session.email, "LeadDeleted", "Lead", id, "Data deletion request fulfilled");
    await writeDbAsync(db);
    return NextResponse.json({ success: true, message: "Lead deleted." });
  }

  await writeDbAsync(db);
  return NextResponse.json({ success: true, data: lead });
}
