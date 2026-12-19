import { Pool } from "pg";
import type { WellnessDatabase } from "@/types/wellness";

declare global {
  var __joivoraPgPool: Pool | undefined;
  var __joivoraPgSchemaReady: Promise<void> | undefined;
}

export function isPostgresConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return false;
  if (url.includes("YOUR_NEON_PASSWORD") || url.includes("***************")) return false;
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

function getPool(): Pool {
  if (!global.__joivoraPgPool) {
    global.__joivoraPgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: true },
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return global.__joivoraPgPool;
}

async function ensureSchema(pool: Pool): Promise<void> {
  if (!global.__joivoraPgSchemaReady) {
    global.__joivoraPgSchemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS wellness_cms_state (
          key TEXT PRIMARY KEY,
          value_json JSONB NOT NULL,
          updated_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS wellness_leads (
          id TEXT PRIMARY KEY,
          full_name TEXT NOT NULL,
          mobile_number TEXT NOT NULL,
          email TEXT,
          preferred_language TEXT NOT NULL DEFAULT 'en',
          city TEXT NOT NULL,
          wellness_goal TEXT NOT NULL,
          preferred_consultation_time TEXT NOT NULL,
          message TEXT,
          status TEXT NOT NULL DEFAULT 'New',
          lead_source_code TEXT NOT NULL DEFAULT 'website',
          landing_page TEXT,
          referrer TEXT,
          utm_source TEXT,
          utm_medium TEXT,
          utm_campaign TEXT,
          utm_content TEXT,
          utm_term TEXT,
          program_slug TEXT,
          consent_to_contact BOOLEAN NOT NULL DEFAULT TRUE,
          whatsapp_opt_in BOOLEAN NOT NULL DEFAULT FALSE,
          activities_json JSONB NOT NULL DEFAULT '[]'::jsonb,
          follow_ups_json JSONB NOT NULL DEFAULT '[]'::jsonb,
          created_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE INDEX IF NOT EXISTS idx_wellness_leads_status_created
          ON wellness_leads (status, created_at_utc DESC);

        CREATE TABLE IF NOT EXISTS wellness_consultations (
          id TEXT PRIMARY KEY,
          lead_id TEXT NOT NULL,
          client_name TEXT NOT NULL,
          mobile_number TEXT NOT NULL,
          email TEXT,
          consultation_type TEXT NOT NULL,
          scheduled_start_utc TIMESTAMPTZ NOT NULL,
          scheduled_end_utc TIMESTAMPTZ NOT NULL,
          status TEXT NOT NULL DEFAULT 'Confirmed',
          fee_inr NUMERIC(10, 2) NOT NULL DEFAULT 0,
          is_paid BOOLEAN NOT NULL DEFAULT TRUE,
          manage_token TEXT NOT NULL,
          client_notes TEXT,
          coach_outcome_notes TEXT,
          created_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE UNIQUE INDEX IF NOT EXISTS idx_wellness_consultations_active_slot
          ON wellness_consultations (scheduled_start_utc)
          WHERE status IN ('Confirmed', 'Rescheduled');

        CREATE TABLE IF NOT EXISTS wellness_assessments (
          id TEXT PRIMARY KEY,
          lead_id TEXT,
          primary_goal TEXT NOT NULL,
          activity_level TEXT NOT NULL,
          lifestyle_routine TEXT NOT NULL,
          preferred_format TEXT NOT NULL,
          preferred_schedule TEXT NOT NULL,
          preferred_language TEXT NOT NULL DEFAULT 'en',
          summary_recommendation TEXT NOT NULL,
          recommended_program_slug TEXT NOT NULL,
          created_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS wellness_audit_logs (
          id TEXT PRIMARY KEY,
          actor_email TEXT NOT NULL,
          action TEXT NOT NULL,
          entity_type TEXT NOT NULL,
          entity_id TEXT,
          details_summary TEXT,
          created_at_utc TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })();
  }
  await global.__joivoraPgSchemaReady;
}

export async function checkPostgresHealth(): Promise<{ configured: boolean; connected: boolean; error?: string }> {
  if (!isPostgresConfigured()) {
    return { configured: false, connected: false };
  }
  try {
    const pool = getPool();
    await ensureSchema(pool);
    await pool.query("SELECT 1");
    return { configured: true, connected: true };
  } catch (err) {
    return {
      configured: true,
      connected: false,
      error: err instanceof Error ? err.message : "Database connection failed",
    };
  }
}

export async function readDbFromPostgres(createSeed: () => WellnessDatabase): Promise<WellnessDatabase> {
  const pool = getPool();
  await ensureSchema(pool);

  const cmsRes = await pool.query<{ key: string; value_json: unknown }>(
    "SELECT key, value_json FROM wellness_cms_state"
  );

  if (cmsRes.rows.length === 0) {
    const seed = createSeed();
    await writeDbToPostgres(seed);
    return seed;
  }

  const base = createSeed();
  const cmsMap = new Map(cmsRes.rows.map((r) => [r.key, r.value_json]));

  const leadsRes = await pool.query(
    `SELECT * FROM wellness_leads ORDER BY created_at_utc DESC`
  );
  const consultationsRes = await pool.query(
    `SELECT * FROM wellness_consultations ORDER BY created_at_utc DESC`
  );
  const assessmentsRes = await pool.query(
    `SELECT * FROM wellness_assessments ORDER BY created_at_utc DESC`
  );
  const auditRes = await pool.query(
    `SELECT * FROM wellness_audit_logs ORDER BY created_at_utc DESC LIMIT 500`
  );

  return {
    brandConfig: (cmsMap.get("brandConfig") as WellnessDatabase["brandConfig"]) || base.brandConfig,
    coachProfile: (cmsMap.get("coachProfile") as WellnessDatabase["coachProfile"]) || base.coachProfile,
    programs: (cmsMap.get("programs") as WellnessDatabase["programs"]) || base.programs,
    availability: (cmsMap.get("availability") as WellnessDatabase["availability"]) || base.availability,
    testimonials: (cmsMap.get("testimonials") as WellnessDatabase["testimonials"]) || base.testimonials,
    blogs: (cmsMap.get("blogs") as WellnessDatabase["blogs"]) || base.blogs,
    gallery: (cmsMap.get("gallery") as WellnessDatabase["gallery"]) || base.gallery,
    adminUsers: (cmsMap.get("adminUsers") as WellnessDatabase["adminUsers"]) || base.adminUsers,
    leads: leadsRes.rows.map((r) => ({
      id: r.id,
      fullName: r.full_name,
      mobileNumber: r.mobile_number,
      email: r.email ?? undefined,
      preferredLanguage: r.preferred_language,
      city: r.city,
      wellnessGoal: r.wellness_goal,
      preferredConsultationTime: r.preferred_consultation_time,
      message: r.message ?? undefined,
      status: r.status,
      leadSourceCode: r.lead_source_code,
      landingPage: r.landing_page ?? undefined,
      referrer: r.referrer ?? undefined,
      utmSource: r.utm_source ?? undefined,
      utmMedium: r.utm_medium ?? undefined,
      utmCampaign: r.utm_campaign ?? undefined,
      utmContent: r.utm_content ?? undefined,
      utmTerm: r.utm_term ?? undefined,
      programSlug: r.program_slug ?? undefined,
      consentToContact: Boolean(r.consent_to_contact),
      whatsAppOptIn: Boolean(r.whatsapp_opt_in),
      createdAtUtc: new Date(r.created_at_utc).toISOString(),
      updatedAtUtc: new Date(r.updated_at_utc).toISOString(),
      activities: r.activities_json || [],
      followUps: r.follow_ups_json || [],
    })),
    consultations: consultationsRes.rows.map((r) => ({
      id: r.id,
      leadId: r.lead_id,
      clientName: r.client_name,
      mobileNumber: r.mobile_number,
      email: r.email ?? undefined,
      consultationType: r.consultation_type,
      scheduledStartUtc: new Date(r.scheduled_start_utc).toISOString(),
      scheduledEndUtc: new Date(r.scheduled_end_utc).toISOString(),
      status: r.status,
      feeInr: Number(r.fee_inr),
      isPaid: Boolean(r.is_paid),
      manageToken: r.manage_token,
      clientNotes: r.client_notes ?? undefined,
      coachOutcomeNotes: r.coach_outcome_notes ?? undefined,
      createdAtUtc: new Date(r.created_at_utc).toISOString(),
    })),
    assessments: assessmentsRes.rows.map((r) => ({
      id: r.id,
      leadId: r.lead_id ?? undefined,
      primaryGoal: r.primary_goal,
      activityLevel: r.activity_level,
      lifestyleRoutine: r.lifestyle_routine,
      preferredFormat: r.preferred_format,
      preferredSchedule: r.preferred_schedule,
      preferredLanguage: r.preferred_language,
      summaryRecommendation: r.summary_recommendation,
      recommendedProgramSlug: r.recommended_program_slug,
      createdAtUtc: new Date(r.created_at_utc).toISOString(),
    })),
    auditLogs: auditRes.rows.map((r) => ({
      id: r.id,
      actorEmail: r.actor_email,
      action: r.action,
      entityType: r.entity_type,
      entityId: r.entity_id ?? undefined,
      detailsSummary: r.details_summary ?? undefined,
      createdAtUtc: new Date(r.created_at_utc).toISOString(),
    })),
  };
}

export async function writeDbToPostgres(db: WellnessDatabase): Promise<void> {
  const pool = getPool();
  await ensureSchema(pool);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const cmsPairs: [string, unknown][] = [
      ["brandConfig", db.brandConfig],
      ["coachProfile", db.coachProfile],
      ["programs", db.programs],
      ["availability", db.availability],
      ["testimonials", db.testimonials],
      ["blogs", db.blogs],
      ["gallery", db.gallery],
      ["adminUsers", db.adminUsers],
    ];

    for (const [key, val] of cmsPairs) {
      await client.query(
        `INSERT INTO wellness_cms_state (key, value_json, updated_at_utc)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET value_json = EXCLUDED.value_json, updated_at_utc = NOW()`,
        [key, JSON.stringify(val)]
      );
    }

    const leadIds = db.leads.map((l) => l.id);
    if (leadIds.length > 0) {
      await client.query(`DELETE FROM wellness_leads WHERE NOT (id = ANY($1::text[]))`, [leadIds]);
    } else {
      await client.query(`DELETE FROM wellness_leads`);
    }

    for (const l of db.leads) {
      await client.query(
        `INSERT INTO wellness_leads (
           id, full_name, mobile_number, email, preferred_language, city, wellness_goal,
           preferred_consultation_time, message, status, lead_source_code, landing_page,
           referrer, utm_source, utm_medium, utm_campaign, utm_content, utm_term,
           program_slug, consent_to_contact, whatsapp_opt_in, activities_json, follow_ups_json,
           created_at_utc, updated_at_utc
         ) VALUES (
           $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22::jsonb,$23::jsonb,$24,$25
         )
         ON CONFLICT (id) DO UPDATE SET
           status = EXCLUDED.status,
           activities_json = EXCLUDED.activities_json,
           follow_ups_json = EXCLUDED.follow_ups_json,
           updated_at_utc = EXCLUDED.updated_at_utc`,
        [
          l.id,
          l.fullName,
          l.mobileNumber,
          l.email ?? null,
          l.preferredLanguage,
          l.city,
          l.wellnessGoal,
          l.preferredConsultationTime,
          l.message ?? null,
          l.status,
          l.leadSourceCode,
          l.landingPage ?? null,
          l.referrer ?? null,
          l.utmSource ?? null,
          l.utmMedium ?? null,
          l.utmCampaign ?? null,
          l.utmContent ?? null,
          l.utmTerm ?? null,
          l.programSlug ?? null,
          l.consentToContact,
          l.whatsAppOptIn,
          JSON.stringify(l.activities),
          JSON.stringify(l.followUps),
          l.createdAtUtc,
          l.updatedAtUtc,
        ]
      );
    }

    for (const c of db.consultations) {
      await client.query(
        `INSERT INTO wellness_consultations (
           id, lead_id, client_name, mobile_number, email, consultation_type,
           scheduled_start_utc, scheduled_end_utc, status, fee_inr, is_paid,
           manage_token, client_notes, coach_outcome_notes, created_at_utc
         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         ON CONFLICT (id) DO UPDATE SET
           scheduled_start_utc = EXCLUDED.scheduled_start_utc,
           scheduled_end_utc = EXCLUDED.scheduled_end_utc,
           status = EXCLUDED.status,
           coach_outcome_notes = EXCLUDED.coach_outcome_notes`,
        [
          c.id,
          c.leadId,
          c.clientName,
          c.mobileNumber,
          c.email ?? null,
          c.consultationType,
          c.scheduledStartUtc,
          c.scheduledEndUtc,
          c.status,
          c.feeInr,
          c.isPaid,
          c.manageToken,
          c.clientNotes ?? null,
          c.coachOutcomeNotes ?? null,
          c.createdAtUtc,
        ]
      );
    }

    for (const a of db.assessments) {
      await client.query(
        `INSERT INTO wellness_assessments (
           id, lead_id, primary_goal, activity_level, lifestyle_routine,
           preferred_format, preferred_schedule, preferred_language,
           summary_recommendation, recommended_program_slug, created_at_utc
         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         ON CONFLICT (id) DO NOTHING`,
        [
          a.id,
          a.leadId ?? null,
          a.primaryGoal,
          a.activityLevel,
          a.lifestyleRoutine,
          a.preferredFormat,
          a.preferredSchedule,
          a.preferredLanguage,
          a.summaryRecommendation,
          a.recommendedProgramSlug,
          a.createdAtUtc,
        ]
      );
    }

    for (const log of db.auditLogs.slice(0, 100)) {
      await client.query(
        `INSERT INTO wellness_audit_logs (
           id, actor_email, action, entity_type, entity_id, details_summary, created_at_utc
         ) VALUES ($1,$2,$3,$4,$5,$6,$7)
         ON CONFLICT (id) DO NOTHING`,
        [
          log.id,
          log.actorEmail,
          log.action,
          log.entityType,
          log.entityId ?? null,
          log.detailsSummary ?? null,
          log.createdAtUtc,
        ]
      );
    }

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
