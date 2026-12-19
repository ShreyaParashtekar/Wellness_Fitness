import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/server/auth";
import { appendAuditLog, readDbAsync, writeDbAsync } from "@/lib/server/store";

export async function PATCH(req: NextRequest) {
  const session = verifyAdminSession(req.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const db = await readDbAsync();

  switch (body.entity) {
    case "brandConfig":
      db.brandConfig = { ...db.brandConfig, ...body.payload };
      appendAuditLog(db, session.email, "BrandConfigUpdated", "WebsiteSetting", "brand_config");
      break;

    case "coachProfile":
      db.coachProfile = { ...db.coachProfile, ...body.payload };
      appendAuditLog(db, session.email, "CoachProfileUpdated", "CoachProfile", db.coachProfile.id);
      break;

    case "availability":
      db.availability = { ...db.availability, ...body.payload };
      appendAuditLog(db, session.email, "AvailabilityUpdated", "AvailabilityConfig");
      break;

    case "consultationStatus": {
      const c = db.consultations.find((x) => x.id === body.payload.id);
      if (c) {
        c.status = body.payload.status;
        c.coachOutcomeNotes = body.payload.coachOutcomeNotes ?? c.coachOutcomeNotes;
        appendAuditLog(db, session.email, "ConsultationUpdated", "Consultation", c.id, c.status);
      }
      break;
    }

    case "program": {
      const idx = db.programs.findIndex((p) => p.id === body.payload.id);
      if (idx >= 0) {
        db.programs[idx] = { ...db.programs[idx], ...body.payload };
      } else {
        db.programs.push({ ...body.payload, id: crypto.randomUUID() });
      }
      appendAuditLog(db, session.email, "ProgramSaved", "WellnessProgram", body.payload.slug);
      break;
    }

    case "testimonial": {
      const item = {
        ...body.payload,
        id: body.payload.id || crypto.randomUUID(),
        isPublished: Boolean(body.payload.hasExplicitConsent && body.payload.isPublished),
      };
      const idx = db.testimonials.findIndex((t) => t.id === item.id);
      if (idx >= 0) db.testimonials[idx] = item;
      else db.testimonials.unshift(item);
      appendAuditLog(db, session.email, "TestimonialSaved", "Testimonial", item.id);
      break;
    }

    case "blog": {
      const item = {
        ...body.payload,
        id: body.payload.id || crypto.randomUUID(),
        publishedAtUtc: body.payload.publishedAtUtc || new Date().toISOString(),
      };
      const idx = db.blogs.findIndex((b) => b.id === item.id);
      if (idx >= 0) db.blogs[idx] = item;
      else db.blogs.unshift(item);
      appendAuditLog(db, session.email, "BlogSaved", "Blog", item.slug);
      break;
    }

    case "gallery": {
      const item = { ...body.payload, id: body.payload.id || crypto.randomUUID() };
      const idx = db.gallery.findIndex((g) => g.id === item.id);
      if (idx >= 0) db.gallery[idx] = item;
      else db.gallery.unshift(item);
      appendAuditLog(db, session.email, "GallerySaved", "MediaItem", item.id);
      break;
    }

    default:
      return NextResponse.json({ success: false, message: "Unknown CMS entity." }, { status: 400 });
  }

  await writeDbAsync(db);
  return NextResponse.json({ success: true, message: "Saved successfully." });
}
