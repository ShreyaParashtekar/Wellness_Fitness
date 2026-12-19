import crypto from "crypto";

const SESSION_COOKIE = "joivora_admin_session";
const SECRET = process.env.AUTH_COOKIE_SECRET || "joivora-wellness-dev-session-secret-change-in-prod";

export interface AdminSessionPayload {
  userId: string;
  email: string;
  fullName: string;
  role: "SuperAdmin" | "Coach" | "Coordinator";
  exp: number;
}

export function signAdminSession(payload: Omit<AdminSessionPayload, "exp">): string {
  const full: AdminSessionPayload = {
    ...payload,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  };
  const data = Buffer.from(JSON.stringify(full)).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifyAdminSession(token?: string | null): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as AdminSessionPayload;
    if (parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function verifyDemoAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = process.env.ADMIN_DEMO_EMAIL || "coach@example-wellness-demo.in";
  const expectedPassword = process.env.ADMIN_DEMO_PASSWORD || "ChangeMe!Wellness2026";
  return email.trim().toLowerCase() === expectedEmail.toLowerCase() && password === expectedPassword;
}

export const ADMIN_SESSION_COOKIE_NAME = SESSION_COOKIE;
