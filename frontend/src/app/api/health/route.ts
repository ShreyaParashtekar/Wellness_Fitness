import { NextResponse } from "next/server";
import { checkPostgresHealth } from "@/lib/server/postgres";

export async function GET() {
  const pg = await checkPostgresHealth();
  return NextResponse.json({
    status: "healthy",
    service: "joivora-wellness-frontend-bff",
    databaseMode: pg.connected ? "neon-postgres" : "local-json",
    postgresConfigured: pg.configured,
    postgresConnected: pg.connected,
    postgresError: pg.error,
    dotnetProxyConfigured: Boolean(process.env.BACKEND_API_URL),
    timestampUtc: new Date().toISOString(),
  });
}
