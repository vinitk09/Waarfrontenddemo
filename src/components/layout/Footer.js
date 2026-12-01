import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/legal";
import { policyList } from "@/lib/policies";

const columns = [
  {
    title: "Defence courses",
    links: [["NDA Preparation", "/courses/nda"], ["CDS Preparation", "/courses/cds"], ["AFCAT Preparation", "/courses/afcat"], ["SSB Preparation", "/courses/ssb"], ["ACC Preparation", "/courses/acc"], ["SSB Mock Assessments", "/courses/ssb-mock-assessments"]],
    more: ["All courses", "/courses"],
  },
  {
    title: "Prepare with us",
    links: [["Defence Preparation", "/defence"], ["Entry Calendar", "/defence/calendar"], ["Upcoming Batches", "/#upcoming-batches"], ["Preparation Guides", "/#preparation-guides"], ["Our Faculty", "/#faculty"], ["Results", "/results"]],
  },
  {
    title: "WAARR",
    links: [["About Us", "/about"], ["Sports & Performance", "/sports"], ["Institutional Solutions", "/solutions"], ["Contact", "/contact"]],
  },
];

const linkClass = "text-sm leading-6 text-[#c8bbc2] transition-colors hover:text-white";

function Arrow() {
  return <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">→</span>;
}

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-[#780c24] bg-[#231b20] font-sans text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#e0a8b9]">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12">

        {/* Call to action */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#e0a8b9] uppercase">Begin your preparation</p>
            <h2 className="mt-3 max-w-[620px] text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl">Preparing for a life of purpose and service.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact?source=footer" className="group inline-flex min-h-12 items-center gap-4 rounded-lg bg-[#780c24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8f1430]">Send an enquiry<Arrow /></Link>
            <Link href="/#upcoming-batches" className="group inline-flex min-h-12 items-center gap-4 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5">Upcoming batches<Arrow /></Link>
          </div>
        </div>

        {/* Brand + link columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="WAARR home" className="inline-flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-xl bg-white"><Image src="/logo1.png" alt="" width={44} height={44} className="object-contain" /></span>
              <span className="text-2xl font-bold tracking-[-0.03em]">WAARR<span className="mt-1 block text-[10px] font-medium tracking-[0.16em] text-[#e0a8b9] uppercase">Defence Academy</span></span>
            </Link>
            <p className="mt-6 max-w-[340px] text-sm leading-7 text-[#c8bbc2]">Preparation for NDA, CDS, AFCAT and SSB with experienced subject faculty, retired SSB assessors and physical readiness training.</p>
            <ul className="mt-6 space-y-3 text-sm text-[#c8bbc2]">
              <li className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[#e0a8b9]"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.7" /></svg>
                Jamshedpur, Jharkhand, India
              </li>
              <li className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[#e0a8b9]"><path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                <Link href="/contact" className={linkClass}>Contact the admissions team</Link>
              </li>
            </ul>
            <Link href="/portal/login" className="group mt-7 inline-flex min-h-11 items-center gap-3 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#e0a8b9] transition-colors hover:border-[#e0a8b9]/50 hover:bg-white/5">Participant login<Arrow /></Link>
          </div>

          {columns.map(column => (
            <nav key={column.title} aria-label={`Footer: ${column.title}`}>
              <h2 className="mb-5 text-xs font-semibold tracking-[0.14em] text-white uppercase">{column.title}</h2>
              <ul className="space-y-2.5">
                {column.links.map(([label, href]) => <li key={label}><Link href={href} className={linkClass}>{label}</Link></li>)}
              </ul>
              {column.more && <Link href={column.more[1]} className="group mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#e0a8b9] transition-colors hover:text-white">{column.more[0]}<Arrow /></Link>}
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs leading-5 text-[#a997a1] lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {company.legalName}. {company.brandName} is a brand of {company.legalName}. All rights reserved.</p>
          <nav aria-label="Policies and site information" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {policyList.map(policy => <Link key={policy.href} href={policy.href} className="inline-flex min-h-8 items-center transition-colors hover:text-white">{policy.title}</Link>)}
            <Link href="/sitemap" className="inline-flex min-h-8 items-center transition-colors hover:text-white">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
