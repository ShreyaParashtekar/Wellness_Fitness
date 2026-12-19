import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE_NAME,
  signAdminSession,
  verifyDemoAdminCredentials,
} from "@/lib/server/auth";
import { appendAuditLog, readDbAsync, writeDbAsync } from "@/lib/server/store";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = (await req.json()) as { email?: string; password?: string };
    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required." }, { status: 400 });
    }

    if (!verifyDemoAdminCredentials(email, password)) {
      return NextResponse.json({ success: false, message: "Invalid email or password." }, { status: 401 });
    }

    const db = await readDbAsync();
    const user = db.adminUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) || {
      id: "usr-1",
      email: email.trim(),
      fullName: "Lead Wellness Coach",
      role: "SuperAdmin" as const,
      isActive: true,
    };

    const token = signAdminSession({
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    });

    appendAuditLog(db, user.email, "AdminLogin", "User", user.id, "Successful admin dashboard sign-in");
    await writeDbAsync(db);

    const res = NextResponse.json({
      success: true,
      data: { email: user.email, fullName: user.fullName, role: user.role },
    });
    res.cookies.set(ADMIN_SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ success: false, message: "Login failed." }, { status: 500 });
  }
}
