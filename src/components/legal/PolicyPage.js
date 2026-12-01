import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { company, correspondenceAddress, customerCare, grievanceOfficer, policyDates } from "@/data/legal";
import { policyList } from "@/lib/policies";

export function formatDate(iso) {
  if (!iso) return null;
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// Renders a company particular, or a clearly marked placeholder while it is still missing.
export function Fill({ value, label, type }) {
  if (!value) return <mark className="rounded bg-[#fff3c4] px-1 font-medium text-[#5c4300]">[To be provided: {label}]</mark>;
  if (type === "email") return <a href={`mailto:${value}`} className="font-medium text-[#780c24] underline underline-offset-2">{value}</a>;
  if (type === "phone") return <a href={`tel:${value.replace(/[^\d+]/g, "")}`} className="font-medium text-[#780c24] underline underline-offset-2">{value}</a>;
  return value;
}

export function PolicyLink({ policy, children }) {
  return <Link href={policy.href} className="font-medium text-[#780c24] underline underline-offset-2">{children ?? policy.title}</Link>;
}

export function Section({ id, title, children }) {
  return <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 border-t border-[#e9e1e4] pt-8 first:border-t-0 first:pt-0">
    <h2 id={`${id}-heading`} className="text-xl font-semibold tracking-tight text-[#302830]">{title}</h2>
    <div className="mt-4 space-y-4 text-justify hyphens-auto text-[15px] leading-7 text-[#2b2328] [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</div>
  </section>;
}

export function CompanyDetails({ compact = false }) {
  const rows = [
    ["Legal name", company.legalName],
    ["Brand", company.brandName],
    ["CIN", <Fill key="cin" value={company.cin} label="CIN" />],
    ["Registered office", <Fill key="ro" value={company.registeredAddress} label="registered office address" />],
    ["Correspondence address", <Fill key="ca" value={correspondenceAddress()} label="correspondence address" />],
    ["Customer care", <span key="cc" className="block space-y-1"><span className="block">Email: <Fill value={customerCare.email} label="customer-care email" type="email" /></span><span className="block">Phone: <Fill value={customerCare.phone} label="customer-care phone" type="phone" /></span><span className="block">Hours: <Fill value={customerCare.hours} label="working hours" /></span></span>],
    ["Grievance Officer", <span key="go" className="block space-y-1"><span className="block"><Fill value={grievanceOfficer.name} label="Grievance Officer name" />, {grievanceOfficer.designation}</span><span className="block">Email: <Fill value={grievanceOfficer.email} label="Grievance Officer email" type="email" /></span><span className="block">Phone: <Fill value={grievanceOfficer.phone} label="Grievance Officer phone" type="phone" /></span></span>],
  ];
  return <dl className={`grid gap-x-6 gap-y-4 text-sm leading-6 text-[#2b2328] ${compact ? "" : "sm:grid-cols-[180px_1fr]"}`}>
    {rows.map(([term, detail]) => <div key={term} className="contents">
      <dt className="font-semibold text-[#40323a]">{term}</dt>
      <dd className={compact ? "-mt-3" : ""}>{detail}</dd>
    </div>)}
  </dl>;
}

export default function PolicyPage({ title, summary, sections, children, current }) {
  return <>
    <Header />
    <main data-no-reveal className="bg-[#faf7f5] font-sans">
      <div className="mx-auto max-w-[1160px] px-6 pt-8 pb-16 sm:px-10 lg:px-12">
        <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-[#780c24] uppercase">Policies</p>
        <h1 className="text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-[#232025] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-[760px] text-justify hyphens-auto text-[15px] leading-7 text-[#2b2328]">{summary}</p>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#59454e]">
          <span>Effective date: <strong className="font-semibold text-[#302830]"><Fill value={formatDate(policyDates.effective)} label="effective date" /></strong></span>
          <span>Last updated: <strong className="font-semibold text-[#302830]"><Fill value={formatDate(policyDates.lastUpdated)} label="last-updated date" /></strong></span>
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
          <article className="space-y-8 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:p-10">{children}</article>
          <aside className="space-y-5 lg:sticky lg:top-28">
            <nav aria-label="On this page" className="rounded-2xl border border-[#e9e1e4] bg-white p-6">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#780c24] uppercase">On this page</h2>
              <ol className="mt-4 space-y-1.5 text-sm">
                {sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="inline-flex min-h-8 items-center text-[#40323a] underline-offset-4 hover:text-[#780c24] hover:underline">{label}</a></li>)}
              </ol>
            </nav>
            <nav aria-label="Other policies" className="rounded-2xl border border-[#e9e1e4] bg-white p-6">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#780c24] uppercase">All policies</h2>
              <ul className="mt-4 space-y-1.5 text-sm">
                {policyList.map(policy => <li key={policy.href}>{policy.href === current
                  ? <span aria-current="page" className="inline-flex min-h-8 items-center font-semibold text-[#302830]">{policy.title}</span>
                  : <Link href={policy.href} className="inline-flex min-h-8 items-center text-[#780c24] underline-offset-4 hover:underline">{policy.title}</Link>}</li>)}
              </ul>
            </nav>
          </aside>
        </div>

        <section aria-labelledby="company-details-heading" className="mt-8 rounded-2xl border border-[#e3d5db] bg-white p-6 sm:p-10">
          <h2 id="company-details-heading" className="mb-6 text-xl font-semibold tracking-tight text-[#302830]">Company and contact details</h2>
          <CompanyDetails />
        </section>
      </div>
    </main>
    <Footer />
  </>;
}
