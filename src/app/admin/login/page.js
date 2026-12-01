import { Suspense } from "react";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import AdminLogin from "@/components/admin/AdminLogin";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";

async function LoginGate() {
  if (await isAdmin()) redirect("/admin/testimonials");
  if (!adminConfigured()) return <p role="alert" className="rounded-lg bg-[#fff0f2] p-4 text-sm leading-7 text-[#780c24]">Admin access is not configured on this server. Set ADMIN_USERNAME, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET (see docs/testimonials-admin.md).</p>;
  return <AdminLogin />;
}

export default function AdminLoginPage() {
  return <AdminShell signedIn={false}>
    <section aria-labelledby="admin-login-heading" className="mx-auto mt-8 max-w-[420px] rounded-2xl border border-[#e3d5db] bg-white p-6 sm:p-8">
      <h1 id="admin-login-heading" className="mb-6 text-2xl font-semibold">Admin sign in</h1>
      <Suspense fallback={<p role="status" className="text-sm">Loading…</p>}><LoginGate /></Suspense>
    </section>
  </AdminShell>;
}
