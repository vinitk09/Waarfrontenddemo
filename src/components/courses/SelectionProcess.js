import Link from "next/link";
import { selectionProcess, calendarCompiledOn } from "@/data/officer-entries";
import { examOverviews } from "@/data/exam-overviews";

export default function SelectionProcess({ slug }) {
  const process = selectionProcess[slug];
  if (!process) return null;
  return <section aria-labelledby="course-selection" className="mt-6 rounded-2xl border border-[#e9e1e4] bg-white p-6 sm:p-8">
    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#780c24] uppercase">How selection works</p>
    <h2 id="course-selection" className="section-anchor mt-3 text-xl font-semibold text-[#302830]">Selection process</h2>
    <p className="mt-3 w-fit rounded-full bg-[#f5e9ee] px-3 py-1.5 text-[11px] font-semibold text-[#780c24]">{process.route}</p>
    {!examOverviews[slug] && <>
      <h3 className="mt-6 text-sm font-semibold text-[#40323a]">Who can apply</h3>
      <p className="mt-2 text-sm leading-7 text-[#171717]">{process.eligibility}</p>
    </>}
    <ol className="mt-6 space-y-4">{process.stages.map((stage, index) => <li key={stage.name} className="flex gap-4">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f5e9ee] text-xs font-semibold text-[#780c24]">{String(index + 1).padStart(2, "0")}</span>
      <div><h3 className="pt-1.5 text-sm font-semibold text-[#40323a]">{stage.name}</h3><p className="mt-1 text-sm leading-7 text-[#171717]">{stage.detail}</p></div>
    </li>)}</ol>
    {process.note && <p className="mt-6 rounded-lg border border-[#e3d5db] bg-[#fcfaf9] px-4 py-3 text-xs leading-6 font-semibold text-[#59454e]">{process.note}</p>}
    {process.dates.length > 0 && <>
      <h3 className="mt-8 text-sm font-semibold text-[#40323a]">Upcoming cycles</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{process.dates.map(cycle => <dl key={cycle.cycle} className="rounded-xl border border-[#e9e1e4] bg-[#fcfaf9] p-4 text-xs leading-6">
        <dt className="text-sm font-semibold text-[#780c24]">{cycle.cycle}</dt>
        <dd className="mt-2 flex justify-between gap-3"><span className="text-[#70616a]">Notification</span><span className="text-right font-medium text-[#40323a]">{cycle.notification}</span></dd>
        <dd className="flex justify-between gap-3"><span className="text-[#70616a]">Applications close</span><span className="text-right font-medium text-[#40323a]">{cycle.closes}</span></dd>
        <dd className="flex justify-between gap-3"><span className="text-[#70616a]">Written exam</span><span className="text-right font-medium text-[#40323a]">{cycle.exam}</span></dd>
      </dl>)}</div>
    </>}
    <p className="mt-6 text-xs leading-6 text-[#171717]">Compiled {calendarCompiledOn}. Eligibility, dates and vacancies are governed by the official notification for each entry.</p>
    <Link href="/defence/calendar" className="mt-2 inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-[#780c24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#780c24]">View the officer entry calendar <span aria-hidden="true">→</span></Link>
  </section>;
}
