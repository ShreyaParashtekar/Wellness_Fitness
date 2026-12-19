import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { evaluateAssessment } from "@/lib/wellness-math";
import { createLeadEntity, readDbAsync, writeDbAsync } from "@/lib/server/store";
import type { WellnessGoal } from "@/types/wellness";

const assessmentSchema = z.object({
  primaryGoal: z.enum([
    "WeightLoss",
    "WeightGain",
    "FitnessImprovement",
    "HealthyLifestyle",
    "NutritionGuidance",
    "GeneralWellness",
  ]),
  activityLevel: z.string().min(1),
  lifestyleRoutine: z.string().min(1),
  preferredFormat: z.string().min(1),
  preferredSchedule: z.string().min(1),
  preferredLanguage: z.string().default("en"),
  fullName: z.string().optional(),
  mobileNumber: z.string().optional(),
  email: z.string().optional(),
  city: z.string().optional(),
  consentToContact: z.boolean().optional().default(false),
  whatsAppOptIn: z.boolean().optional().default(false),
  utmSource: z.string().optional(),
  utmCampaign: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = assessmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Please complete all assessment steps." }, { status: 400 });
  }

  const d = parsed.data;
  const evaluation = evaluateAssessment({
    primaryGoal: d.primaryGoal as WellnessGoal,
    activityLevel: d.activityLevel,
    lifestyleRoutine: d.lifestyleRoutine,
    preferredFormat: d.preferredFormat,
    preferredSchedule: d.preferredSchedule,
  });

  const db = await readDbAsync();
  let leadId: string | undefined;
  if (d.fullName?.trim() && d.mobileNumber?.trim() && d.consentToContact) {
    const lead = createLeadEntity({
      fullName: d.fullName,
      mobileNumber: d.mobileNumber,
      email: d.email,
      city: d.city || "Not specified",
      preferredLanguage: d.preferredLanguage,
      wellnessGoal: d.primaryGoal as WellnessGoal,
      preferredConsultationTime: d.preferredSchedule,
      message: `Assessment: ${d.activityLevel} activity · ${d.lifestyleRoutine} · ${d.preferredFormat}`,
      leadSourceCode: "wellness-assessment",
      programSlug: evaluation.recommendedProgramSlug,
      utmSource: d.utmSource,
      utmCampaign: d.utmCampaign,
      consentToContact: true,
      whatsAppOptIn: d.whatsAppOptIn,
    });
    leadId = lead.id;
    db.leads.unshift(lead);
  }

  const record = {
    id: crypto.randomUUID(),
    primaryGoal: d.primaryGoal as WellnessGoal,
    activityLevel: d.activityLevel,
    lifestyleRoutine: d.lifestyleRoutine,
    preferredFormat: d.preferredFormat,
    preferredSchedule: d.preferredSchedule,
    preferredLanguage: d.preferredLanguage,
    summaryRecommendation: evaluation.summaryRecommendation,
    recommendedProgramSlug: evaluation.recommendedProgramSlug,
    leadId,
    createdAtUtc: new Date().toISOString(),
  };

  db.assessments.unshift(record);
  await writeDbAsync(db);

  return NextResponse.json({
    success: true,
    data: {
      assessmentId: record.id,
      leadId,
      ...evaluation,
    },
  });
}
