"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Leaf, Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("coach@example-wellness-demo.in");
  const [password, setPassword] = useState("ChangeMe!Wellness2026");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || "Invalid login credentials.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[82vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#244D3D]/15 bg-white p-8 shadow-md">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#244D3D] text-[#D8B58A]">
            <Leaf className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-[#244D3D]">Coach & Admin Login</h1>
            <p className="text-xs text-[#202A25]/65">Joivora Technologies Wellness CRM</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-[#A8BFA3]/40 bg-[#F8F5ED] p-3.5 text-xs text-[#202A25]/80">
          <p className="flex items-center gap-1.5 font-semibold text-[#244D3D]">
            <ShieldCheck className="h-4 w-4" />
            Demo Admin Credentials (Prefilled for Review)
          </p>
          <p className="mt-1 font-mono text-[11px]">
            Email: coach@example-wellness-demo.in
            <br />
            Password: ChangeMe!Wellness2026
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm focus:border-[#244D3D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm focus:border-[#244D3D] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a3a2e] disabled:opacity-60"
          >
            <Lock className="h-4 w-4 text-[#D8B58A]" />
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-medium text-[#244D3D] hover:underline">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
