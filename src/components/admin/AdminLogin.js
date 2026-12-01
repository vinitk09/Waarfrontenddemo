"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";

const input = "mt-2 min-h-12 w-full rounded-lg border border-[#e3d5db] bg-white px-4 text-sm outline-none focus:border-[#780c24] focus:ring-2 focus:ring-[#780c24]/15";

export default function AdminLogin() {
  const [state, action, pending] = useActionState(loginAction, {});
  return <form action={action} className="space-y-5">
    <div><label htmlFor="admin-username" className="text-sm font-semibold text-[#40323a]">Username</label><input id="admin-username" name="username" autoComplete="username" required maxLength={100} className={input} /></div>
    <div><label htmlFor="admin-password" className="text-sm font-semibold text-[#40323a]">Password</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required maxLength={256} className={input} /></div>
    {state?.error && <p role="alert" className="rounded-lg bg-[#fff0f2] p-3 text-sm text-[#780c24]">{state.error}</p>}
    <button type="submit" disabled={pending} className="min-h-12 w-full cursor-pointer rounded-lg bg-[#780c24] px-5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-60">{pending ? "Signing in…" : "Sign in"}</button>
  </form>;
}
