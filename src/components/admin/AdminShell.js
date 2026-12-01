import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

export default function AdminShell({ children, signedIn = true }) {
  return <div className="min-h-screen bg-[#faf7f5] font-sans text-[#232025]">
    <header className="border-b border-[#e3d5db] bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <Link href="/admin/testimonials" className="text-lg font-bold tracking-tight">WAARR <span className="font-medium text-[#780c24]">Admin</span></Link>
        {signedIn && <nav aria-label="Admin" className="flex items-center gap-5 text-sm">
          <Link href="/admin/testimonials" className="font-semibold text-[#40323a] hover:text-[#780c24]">Testimonials</Link>
          <Link href="/" className="text-[#59454e] hover:text-[#780c24]">View site</Link>
          <form action={logoutAction}><button type="submit" className="min-h-10 cursor-pointer rounded-lg border border-[#e3d5db] px-3 text-sm font-semibold text-[#780c24] hover:bg-[#faf3f5]">Sign out</button></form>
        </nav>}
      </div>
    </header>
    <main className="mx-auto max-w-[1240px] px-6 py-8 sm:px-10">{children}</main>
  </div>;
}
