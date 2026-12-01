import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { boardStageCycles, calendarCompiledOn, calendarGroups, certainty, officialPortals, ssbBoard } from "@/data/officer-entries";

export const metadata = {
  title: "Officer Entry Calendar 2026–28 | WAARR",
  description: "Written exams, SSB and AFSB timelines for Indian Army, Navy and Air Force officer entries, with each date marked as official, reported, typical or estimated.",
};

const container = "mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12";
const heading = "text-3xl leading-[1.15] font-semibold tracking-[-0.035em] text-[#232025] sm:text-4xl";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#780c24]";
const enquiry = interest => `/contact?interest=${encodeURIComponent(interest)}&audience=aspirant&source=entry-calendar`;
const journey = ["Notification", "Application", "Written exam or shortlisting", "SSB / AFSB", "Medical", "Final merit", "Academy"];
const distinctions = [
  ["Written-exam entries", "NDA, CDS and AFCAT have a written exam. Clearing it earns an SSB or AFSB call, not selection."],
  ["Direct-SSB entries", "TGC, TES, SSC Tech, NCC, JAG and Navy SSC have no service written exam. Some still require JEE Main, CLAT PG or GATE."],
  ["Recommendation ≠ selection", "The board announces recommendations on its final day. Medical fitness, merit and vacancies decide who joins."],
];

function Certainty({ level }) {
  const { label, tone } = certainty[level];
  return <span className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${tone}`}>{label}</span>;
}

export default function EntryCalendarPage() {
  return <>
    <Header />
    <main className="font-sans">
      <section aria-labelledby="calendar-heading" className="bg-[#faf7f5]">
        <div className={`${container} py-12 sm:py-16`}>
          <Link href="/defence" className={`inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#780c24] ${focus}`}><span aria-hidden="true">←</span>Defence</Link>
          <p className="mt-8 mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#780c24] uppercase">Officer entry calendar · 2026–2028</p>
          <h1 id="calendar-heading" className="max-w-[820px] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.05em] text-[#232025]">Written exams, SSB boards and <span className="text-[#780c24]">what comes next.</span></h1>
          <p className="mt-6 max-w-[720px] text-base leading-8 text-[#59454e]">Plan your preparation around the Army, Navy and Air Force officer entries. Every date is marked with how certain it is.</p>
          <p className="mt-4 max-w-[720px] text-xs leading-6 text-[#70616a]">Compiled {calendarCompiledOn}. Only UPSC dates are official calendar dates; other windows follow reported notices or past cycles. Always confirm on the official portal before applying.</p>
          <ul aria-label="Date certainty levels" className="mt-6 flex flex-wrap gap-2">{Object.keys(certainty).map(level => <li key={level}><Certainty level={level} /></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="journey-heading" className="bg-white">
        <div className={`${container} py-14 sm:py-16`}>
          <h2 id="journey-heading" className={heading}>The selection journey</h2>
          <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">{journey.map((stage, index) => <li key={stage} className="border-t-2 border-[#dac7ce] pt-4"><span aria-hidden="true" className="font-mono text-xs text-[#99737f]">{String(index + 1).padStart(2, "0")}</span><p className="mt-2 text-sm leading-6 font-semibold text-[#302830]">{stage}</p></li>)}</ol>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{distinctions.map(([title, text]) => <article key={title} className="rounded-xl border border-[#e9e1e4] bg-[#fcfaf9] p-6"><h3 className="text-base font-semibold text-[#302830]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#59454e]">{text}</p></article>)}</div>
          <div className="mt-10 rounded-2xl border border-[#e3d5db] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-[#302830]">Inside the 5-day SSB</h3>
            <ol className="mt-5 grid gap-5 md:grid-cols-3">{ssbBoard.map(stage => <li key={stage.name}><p className="text-sm font-semibold text-[#780c24]">{stage.name}</p><p className="mt-2 text-sm leading-7 text-[#59454e]">{stage.detail}</p></li>)}</ol>
            <Link href="/courses/ssb" className={`mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#780c24] ${focus}`}>Explore SSB preparation <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="board-stage-heading" className="bg-[#291e24] text-white">
        <div className={`${container} py-14 sm:py-16`}>
          <p className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#e0a8b9] uppercase">Applications closed · boards ahead</p>
          <h2 id="board-stage-heading" className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">Cycles now at the SSB stage</h2>
          <p className="mt-4 max-w-[640px] text-sm leading-7 text-[#d0c3ca]">No new applications are accepted for these cycles. Shortlisted candidates should be preparing for their board now.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">{boardStageCycles.map(cycle => <li key={cycle.entry} className="rounded-xl border border-white/10 bg-white/[0.035] p-6"><h3 className="text-base font-semibold">{cycle.entry}</h3><p className="mt-3 text-sm leading-7 text-[#d0c3ca]">{cycle.status}</p><p className="mt-4 text-sm font-semibold text-[#e0a8b9]">{cycle.board}</p></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="entries-heading" className="bg-white">
        <div className={`${container} py-14 sm:py-16`}>
          <h2 id="entries-heading" className={heading}>Upcoming entries</h2>
          {calendarGroups.map(group => <div key={group.title} className="mt-10">
            <h3 className="text-xl font-semibold text-[#302830]">{group.title}</h3>
            <p className="mt-2 max-w-[760px] text-sm leading-7 text-[#70616a]">{group.description}</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-[#e9e1e4]">
              <table className="w-full min-w-[960px] text-left text-sm">
                <thead className="bg-[#faf7f5] text-[11px] tracking-[0.08em] text-[#70616a] uppercase"><tr>{["Entry", "Who can apply", "Written exam", "Applications", "Exam date", "SSB / AFSB", "Certainty"].map(column => <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>)}</tr></thead>
                <tbody>{group.rows.map(row => <tr key={row.entry} className="border-t border-[#eee7e9] align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-[#302830]">{row.entry}<span className="mt-1 block text-xs font-normal text-[#70616a]">{row.service}</span></th>
                  <td className="px-4 py-4 text-[#59454e]">{row.eligibility}</td>
                  <td className="px-4 py-4 text-[#59454e]">{row.written}</td>
                  <td className="px-4 py-4 text-[#59454e]">{row.applications}</td>
                  <td className="px-4 py-4 font-medium text-[#40323a]">{row.exam}</td>
                  <td className="px-4 py-4 text-[#59454e]">{row.board}</td>
                  <td className="px-4 py-4"><Certainty level={row.certainty} /></td>
                </tr>)}</tbody>
              </table>
            </div>
          </div>)}
        </div>
      </section>

      <section aria-labelledby="portals-heading" className="bg-[#faf7f5]">
        <div className={`${container} grid gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:items-start`}>
          <div>
            <h2 id="portals-heading" className={heading}>Official portals</h2>
            <p className="mt-4 max-w-[520px] text-sm leading-7 text-[#70616a]">Final dates, eligibility, vacancies and selection criteria are always set by the official notification and your candidate login.</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">{officialPortals.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className={`flex min-h-14 items-center justify-between gap-3 border-t border-[#e3d5db] py-3 text-sm font-semibold text-[#59454e] hover:text-[#780c24] ${focus}`}>{label}<span aria-hidden="true">↗</span><span className="sr-only">(opens in a new tab)</span></a></li>)}</ul>
        </div>
        <div className={`${container} pb-14 sm:pb-16`}>
          <div className="flex flex-col gap-6 rounded-2xl bg-[#780c24] px-6 py-10 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Not sure which entry fits you?</h2><p className="mt-3 max-w-[600px] text-sm leading-7 text-white/80">Tell us your qualification and target service. We will help you plan written-exam and SSB preparation around the right cycle.</p></div>
            <Link href={enquiry("Defence Preparation")} className="inline-flex min-h-12 w-fit shrink-0 items-center gap-4 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#780c24] hover:bg-[#f5e9ee] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Talk to our team <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
